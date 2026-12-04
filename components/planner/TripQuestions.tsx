'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';
import type { TripAnswers } from '@/lib/planner/trip';
import { TRIP_COPY } from '@/lib/planner/trip-copy';
import { track } from '@/lib/planner/track';

export const DEFAULT_ANSWERS: TripAnswers = {
  arrival: 'unsure',
  days: 7,
  group: 'couple',
  interests: [],
  budget: 'mid',
  extra: '',
};

const QUESTIONS = ['arrival', 'days', 'group', 'interests', 'budget'] as const;
const TOTAL = QUESTIONS.length;

type Props = {
  locale: Locale;
  onDone: (answers: TripAnswers) => void;
};

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3DDC84" strokeWidth="2.5" aria-hidden="true">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

export function TripQuestions({ locale, onDone }: Props) {
  const t = TRIP_COPY[locale];
  // 0..4 = the five questions, 5 = "anything else", -1 = free text only.
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<TripAnswers>(DEFAULT_ANSWERS);
  const [answered, setAnswered] = useState<Partial<Record<(typeof QUESTIONS)[number], boolean>>>({});
  const [text, setText] = useState('');

  function go(next: number) {
    setStep(next);
    track('planner_step', { step: next });
  }

  function pick<K extends (typeof QUESTIONS)[number]>(key: K, value: TripAnswers[K]) {
    setAnswers((a) => ({ ...a, [key]: value }));
    setAnswered((s) => ({ ...s, [key]: true }));
    // A short pause so the tap is seen before the next question.
    window.setTimeout(() => go(step + 1), 220);
  }

  function toggleInterest(v: TripAnswers['interests'][number]) {
    setAnswers((a) => ({
      ...a,
      interests: a.interests.includes(v) ? a.interests.filter((x) => x !== v) : [...a.interests, v],
    }));
  }

  function finish() {
    if (step === -1) {
      if (!text.trim()) return;
      onDone({ ...DEFAULT_ANSWERS, extra: text.trim(), free: true });
    } else {
      onDone({ ...answers, extra: text.trim() });
    }
  }

  const progress = step === -1 || step >= TOTAL ? 1 : step / TOTAL;
  const labelOf = (key: (typeof QUESTIONS)[number]): string | null => {
    if (!answered[key]) return null;
    if (key === 'interests') {
      const n = answers.interests.length;
      if (!n) return null;
      return t.q.interests.options.filter((o) => answers.interests.includes(o.value)).map((o) => o.label).slice(0, 2).join(', ') + (n > 2 ? ` +${n - 2}` : '');
    }
    const q = t.q[key] as { options: { value: unknown; label: string }[] };
    return q.options.find((o) => o.value === answers[key])?.label ?? null;
  };
  const pills = QUESTIONS.map(labelOf).filter(Boolean) as string[];

  const choice =
    'flex w-full items-center gap-3 rounded-2xl border bg-white p-4 text-start transition active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-terracotta';

  return (
    <div className="mx-auto max-w-xl">
      {/* Progress */}
      <div className="bg-brand-night px-4 pb-5 pt-2 text-white sm:rounded-b-3xl">
        <div className="flex justify-between text-sm text-white/70">
          <span>{step >= 0 && step < TOTAL ? t.questionOf(step + 1, TOTAL) : ' '}</span>
          <span>{t.timeLeft}</span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-white/15">
          <div className="h-1.5 rounded-full bg-[#25A162] transition-all duration-300" style={{ width: `${Math.max(6, progress * 100)}%` }} />
        </div>
        {pills.length > 0 && step !== -1 && (
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Your answers">
            {pills.map((p) => (
              <li key={p} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs">
                <Check />
                {p}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="px-4 py-6" aria-live="polite">
        {step >= 0 && step < TOTAL && (
          <Question
            key={step}
            title={t.q[QUESTIONS[step]].title}
            sub={t.q[QUESTIONS[step]].sub}
          >
            {QUESTIONS[step] === 'arrival' &&
              t.q.arrival.options.map((o) => (
                <button key={o.value} type="button" onClick={() => pick('arrival', o.value)} className={`${choice} ${answered.arrival && answers.arrival === o.value ? 'border-2 border-[#25A162]' : 'border-brand-night/10'}`}>
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#E8F6EE]">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1E7F4E" strokeWidth="2" aria-hidden="true"><path d="M2 16l20-6-2-3-7 2-5-6-2 1 3 7-5 1-2-2-1 1z" /></svg>
                  </span>
                  <span className="flex-1 font-bold text-brand-night">{o.label}</span>
                </button>
              ))}

            {QUESTIONS[step] === 'days' && (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {t.q.days.options.map((o) => (
                  <button key={o.value} type="button" onClick={() => pick('days', o.value)} className={`h-16 rounded-2xl border bg-white text-base font-bold text-brand-night transition active:scale-95 ${answered.days && answers.days === o.value ? 'border-2 border-[#25A162]' : 'border-brand-night/10'}`}>
                    {o.label}
                  </button>
                ))}
              </div>
            )}

            {QUESTIONS[step] === 'group' && (
              <div className="grid grid-cols-2 gap-2">
                {t.q.group.options.map((o) => (
                  <button key={o.value} type="button" onClick={() => pick('group', o.value)} className={`min-h-[64px] rounded-2xl border bg-white px-3 text-base font-bold text-brand-night transition active:scale-95 ${answered.group && answers.group === o.value ? 'border-2 border-[#25A162]' : 'border-brand-night/10'}`}>
                    {o.label}
                  </button>
                ))}
              </div>
            )}

            {QUESTIONS[step] === 'interests' && (
              <>
                <div className="grid grid-cols-2 gap-2">
                  {t.q.interests.options.map((o) => {
                    const on = answers.interests.includes(o.value);
                    return (
                      <button key={o.value} type="button" aria-pressed={on} onClick={() => toggleInterest(o.value)} className={`relative min-h-[64px] rounded-2xl px-3 text-start text-[15px] font-bold text-brand-night transition active:scale-95 ${on ? 'border-2 border-[#25A162] bg-[#EAF7EF]' : 'border border-brand-night/10 bg-white'}`}>
                        {o.label}
                        {on && (
                          <span className="absolute end-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#25A162]">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAnswered((s) => ({ ...s, interests: true }));
                    go(step + 1);
                  }}
                  className="mt-4 h-14 w-full rounded-xl bg-brand-night text-base font-bold text-white"
                >
                  {t.next}
                </button>
              </>
            )}

            {QUESTIONS[step] === 'budget' &&
              t.q.budget.options.map((o) => (
                <button key={o.value} type="button" onClick={() => pick('budget', o.value)} className={`${choice} ${answered.budget && answers.budget === o.value ? 'border-2 border-[#25A162]' : 'border-brand-night/10'}`}>
                  <span className="flex-1">
                    <span className="block font-bold text-brand-night">{o.label}</span>
                    {o.sub && <span className="mt-0.5 block text-sm text-brand-night/65">{o.sub}</span>}
                  </span>
                </button>
              ))}
          </Question>
        )}

        {(step === TOTAL || step === -1) && (
          <Question title={step === -1 ? t.freeTitle : t.extraTitle} sub={step === -1 ? t.freeSub : answers.arrival === 'other' ? t.otherSub : t.extraSub}>
            <label htmlFor="trip-extra" className="sr-only">
              {step === -1 ? t.freeTitle : t.extraTitle}
            </label>
            <textarea
              id="trip-extra"
              rows={step === -1 ? 5 : 3}
              maxLength={800}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={step === -1 ? t.freePlaceholder : answers.arrival === 'other' ? t.otherPlaceholder : t.extraPlaceholder}
              className="w-full rounded-2xl border border-brand-night/15 bg-white p-4 text-base text-brand-night placeholder:text-brand-night/40 focus:border-brand-terracotta focus:outline-none"
            />
            <button
              type="button"
              onClick={finish}
              disabled={step === -1 && !text.trim()}
              className="mt-3 h-14 w-full rounded-xl bg-[#25A162] text-base font-bold text-white disabled:opacity-50"
            >
              {t.create}
            </button>
          </Question>
        )}

        {/* Back / skip / type instead */}
        <div className="mt-5 flex items-center justify-between text-sm">
          {step !== 0 ? (
            <button type="button" onClick={() => go(step === -1 ? 0 : step - 1)} className="min-h-[44px] px-2 font-semibold text-brand-night/70">
              {t.back}
            </button>
          ) : (
            <span />
          )}
          {step >= 0 && step < TOTAL && (
            <button
              type="button"
              onClick={() => {
                track('planner_skip', { step });
                go(step + 1);
              }}
              className="min-h-[44px] px-2 font-semibold text-brand-night/70"
            >
              {t.skip}
            </button>
          )}
          {step === TOTAL && (
            <button type="button" onClick={finish} className="min-h-[44px] px-2 font-semibold text-brand-night/70">
              {t.skip}
            </button>
          )}
        </div>
        {step >= 0 && step < TOTAL && (
          <p className="mt-2 text-center">
            <button type="button" onClick={() => go(-1)} className="min-h-[44px] text-sm font-semibold text-brand-terracotta underline-offset-2 hover:underline">
              {t.typeInstead}
            </button>
          </p>
        )}
      </div>
    </div>
  );
}

function Question({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="animate-[tripIn_.25s_ease-out]">
      <h2 className="text-2xl font-extrabold leading-tight text-brand-night">{title}</h2>
      <p className="mt-1 text-sm text-brand-night/65">{sub}</p>
      <div className="mt-4 flex flex-col gap-2.5">{children}</div>
    </div>
  );
}
