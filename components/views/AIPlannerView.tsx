'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { LocaleShell } from '@/components/LocaleShell';
import { JsonLd } from '@/components/JsonLd';
import { TripQuestions } from '@/components/planner/TripQuestions';
import { TripResult, type ChatLine, type TripStatus } from '@/components/planner/TripResult';
import type { Locale } from '@/lib/i18n';
import { addLine, EMPTY_PLAN, type TripAnswers, type TripLine, type TripPlan } from '@/lib/planner/trip';
import { TRIP_COPY } from '@/lib/planner/trip-copy';
import { track } from '@/lib/planner/track';

// AI trip planner: 5 tap questions → a day-by-day plan streamed from
// /api/planner/trip → changes by chat. The last plan is kept in the
// browser so a reload does not lose it.

const API = '/api/planner/trip/';
const STORE_KEY = 'mfy-trip-v1';

type Saved = { answers: TripAnswers; plan: TripPlan; chat: ChatLine[] };

async function streamTrip(
  body: unknown,
  onLine: (line: TripLine) => void,
  signal: AbortSignal,
): Promise<boolean> {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });
  if (!res.body) return false;
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let ok = res.ok;
  let got = 0;
  const handle = (raw: string) => {
    if (!raw.trim()) return;
    try {
      const obj = JSON.parse(raw) as TripLine | { type: 'error' };
      if (obj.type === 'error') {
        ok = false;
        return;
      }
      got += 1;
      onLine(obj as TripLine);
    } catch {
      // Ignore a broken line.
    }
  };
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let nl = buffer.indexOf('\n');
    while (nl !== -1) {
      handle(buffer.slice(0, nl));
      buffer = buffer.slice(nl + 1);
      nl = buffer.indexOf('\n');
    }
  }
  handle(buffer);
  return ok && got > 0;
}

export function AIPlannerView({ locale }: { locale: Locale }) {
  const t = TRIP_COPY[locale];
  const [phase, setPhase] = useState<'questions' | 'plan'>('questions');
  const [answers, setAnswers] = useState<TripAnswers | null>(null);
  const [plan, setPlan] = useState<TripPlan>(EMPTY_PLAN);
  const [status, setStatus] = useState<TripStatus>('streaming');
  const [chat, setChat] = useState<ChatLine[]>([]);
  const abortRef = useRef<AbortController | null>(null);
  const lastRequest = useRef<(() => void) | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  // Bring back the last plan after a reload.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as Saved;
      if (saved?.plan?.meta && saved.plan.days?.length && saved.answers) {
        setAnswers(saved.answers);
        setPlan(saved.plan);
        setChat(saved.chat ?? []);
        setStatus('done');
        setPhase('plan');
      }
    } catch {
      // Storage can be unavailable; start fresh.
    }
  }, []);

  const save = useCallback((data: Saved) => {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(data));
    } catch {
      // Ignore a full or blocked storage.
    }
  }, []);

  const generate = useCallback(
    (a: TripAnswers) => {
      abortRef.current?.abort();
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      setAnswers(a);
      setPlan(EMPTY_PLAN);
      setChat([]);
      setStatus('streaming');
      setPhase('plan');
      topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      track('planner_generate', { arrival: a.arrival, days: a.days, free: Boolean(a.free) });
      lastRequest.current = () => generate(a);
      let current: TripPlan = EMPTY_PLAN;
      streamTrip(
        { answers: a, locale },
        (line) => {
          current = addLine(current, line);
          setPlan(current);
        },
        ctrl.signal,
      )
        .then((ok) => {
          if (ctrl.signal.aborted) return;
          if (ok && current.meta && current.days.length) {
            setStatus('done');
            save({ answers: a, plan: current, chat: [] });
            track('planner_done', { days: current.days.length });
          } else {
            setStatus('error');
          }
        })
        .catch(() => {
          if (!ctrl.signal.aborted) setStatus('error');
        });
    },
    [locale, save],
  );

  const change = useCallback(
    (message: string) => {
      if (!answers) return;
      abortRef.current?.abort();
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      const before = plan;
      const history: ChatLine[] = [...chat, { role: 'user', text: message }];
      setChat(history);
      setStatus('updating');
      lastRequest.current = () => {
        setChat(chat);
        change(message);
      };
      // Days are replaced one by one as they arrive, so the plan never goes blank.
      let current: TripPlan = before;
      const seen = new Set<number>();
      let note = '';
      streamTrip(
        { plan: before, message, locale },
        (line) => {
          if (line.type === 'note') {
            note = line.text;
            setChat([...history, { role: 'assistant', text: note }]);
            return;
          }
          if (line.type === 'day') seen.add(line.day);
          current = addLine(current, line);
          setPlan(current);
        },
        ctrl.signal,
      )
        .then((ok) => {
          if (ctrl.signal.aborted) return;
          if (ok && seen.size) {
            const final: TripPlan = { ...current, days: current.days.filter((d) => seen.has(d.day)) };
            const finalChat: ChatLine[] = note ? [...history, { role: 'assistant', text: note }] : history;
            setPlan(final);
            setChat(finalChat);
            setStatus('done');
            save({ answers, plan: final, chat: finalChat });
          } else {
            setPlan(before);
            setChat(note ? [...history, { role: 'assistant', text: note }] : history);
            setStatus(note && !seen.size ? 'done' : 'error');
          }
        })
        .catch(() => {
          if (ctrl.signal.aborted) return;
          setPlan(before);
          setStatus('error');
        });
    },
    [answers, plan, chat, locale, save],
  );

  function restart() {
    abortRef.current?.abort();
    try {
      window.localStorage.removeItem(STORE_KEY);
    } catch {
      // ignore
    }
    setPlan(EMPTY_PLAN);
    setChat([]);
    setAnswers(null);
    setPhase('questions');
    track('planner_restart', {});
  }

  useEffect(() => () => abortRef.current?.abort(), []);

  return (
    <LocaleShell locale={locale}>
      <JsonLd
        id="ld-planner-service"
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': 'https://www.moroccoforyou.com/planner/#service',
          name: 'MoroccoForYou AI Trip Planner',
          serviceType: 'Morocco road trip itinerary planning',
          description: t.intro,
          isAccessibleForFree: true,
          provider: {
            '@type': 'TravelAgency',
            name: 'MoroccoForYou',
            areaServed: { '@type': 'Country', name: 'Morocco' },
          },
          areaServed: { '@type': 'Country', name: 'Morocco' },
          availableLanguage: ['en', 'fr', 'ar'],
        }}
      />

      <div ref={topRef} className="min-h-[70vh] scroll-mt-4 bg-[#F7F8FA]">
        {phase === 'questions' && (
          <>
            <section className="bg-brand-night px-4 pb-2 pt-8 text-center text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-sand">{t.eyebrow}</p>
              <h1 className="mx-auto mt-3 max-w-xl text-3xl font-extrabold leading-tight sm:text-4xl">{t.h1}</h1>
              <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-white/75">{t.intro}</p>
            </section>
            <TripQuestions locale={locale} onDone={generate} />
          </>
        )}

        {phase === 'plan' && answers && (
          <>
            <h1 className="sr-only">{t.h1}</h1>
            <TripResult
              locale={locale}
              answers={answers}
              plan={plan}
              status={status}
              chat={chat}
              onChange={change}
              onRestart={restart}
              onRetry={() => lastRequest.current?.()}
            />
          </>
        )}
      </div>
    </LocaleShell>
  );
}
