'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { CARS } from '@/lib/cars';
import { whatsappLink } from '@/lib/whatsapp';
import { GYG_PARTNER_ID, gygLocale, gygSearchUrl } from '@/lib/gyg';
import { guideLink, type TripAnswers, type TripDay, type TripPlan } from '@/lib/planner/trip';
import { TRIP_COPY } from '@/lib/planner/trip-copy';
import { track } from '@/lib/planner/track';

export type TripStatus = 'streaming' | 'done' | 'updating' | 'error';
export type ChatLine = { role: 'user' | 'assistant'; text: string };

type Props = {
  locale: Locale;
  answers: TripAnswers;
  plan: TripPlan;
  status: TripStatus;
  chat: ChatLine[];
  onChange: (message: string) => void;
  onRestart: () => void;
  onRetry: () => void;
};

// Darker shades so white text on the day headers stays readable.
const DAY_COLORS = ['#A94A2A', '#2F5E94', '#24694B', '#6A4C8E', '#8E4A2A', '#0F1B2D'];
const GYG_SCRIPT = 'https://widget.getyourguide.com/dist/pa.umd.production.min.js';

function Icon({ d, color = '#0F1B2D', size = 16 }: { d: string; color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">
      <path d={d} />
    </svg>
  );
}

const I = {
  car: 'M5 16V11l2-5h10l2 5v5H5zM7.5 16v2M16.5 16v2',
  mountain: 'M3 20l6-12 4 7 3-4 5 9z',
  bed: 'M3 18h18M5 18v-6h14v6M7 12V8h10v4',
  food: 'M7 3v8a3 3 0 0 0 6 0V3M10 3v18M17 3c-2 2-2 6 0 8v10',
  pin: 'M12 21s-7-4.5-7-11a7 7 0 0 1 14 0c0 6.5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
  check: 'M5 12l5 5L20 7',
  wa: 'M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6z',
  doc: 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h4',
  phone: 'M7 2h10v20H7zM11 18h2',
  cash: 'M3 6h18v12H3zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
  call: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  arrow: 'M9 6l6 6-6 6',
  send: 'M4 12l16-8-6 16-2-7z',
};

function planAsText(plan: TripPlan, t: (typeof TRIP_COPY)['en']): string {
  const lines: string[] = [];
  if (plan.meta) lines.push(plan.meta.title, plan.meta.route.join(' → '), '');
  for (const d of plan.days) {
    lines.push(`${t.day} ${d.day}: ${d.title}`);
    for (const s of d.steps) lines.push(`  ${s.time} ${s.title}`);
  }
  return lines.join('\n');
}

export function TripResult({ locale, answers, plan, status, chat, onChange, onRestart, onRetry }: Props) {
  const t = TRIP_COPY[locale];
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const done = status === 'done';
  const meta = plan.meta;
  const car = CARS.find((c) => c.id === meta?.carId) ?? CARS.find((c) => c.id === 'dacia-duster')!;
  const airport = t.airport[answers.arrival];

  // Load the GetYourGuide widgets once the plan is complete (and again after a change).
  useEffect(() => {
    if (!done || plan.days.length === 0) return;
    const timer = window.setTimeout(() => {
      const s = document.createElement('script');
      s.src = GYG_SCRIPT;
      s.async = true;
      s.setAttribute('data-gyg-partner-id', GYG_PARTNER_ID);
      document.head.appendChild(s);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [done, plan]);

  const stops = meta ? Array.from(new Set(meta.route)).length : 0;
  const km = Math.round(plan.days.reduce((n, d) => n + (d.driveKm ?? 0), 0));
  const tips = plan.days.reduce((n, d) => n + d.tips.length, 0);

  const carHref = whatsappLink(t.waCar(car.name, meta?.title ?? '', plan.days.length || answers.days, airport));
  const expertHref = whatsappLink(`${t.waExpert}\n\n${planAsText(plan, t)}`.slice(0, 1800));

  function send(text: string) {
    const m = text.trim();
    if (!m || status === 'updating' || status === 'streaming') return;
    setMessage('');
    track('planner_change', {});
    onChange(m);
  }

  async function copyPlan() {
    try {
      await navigator.clipboard.writeText(planAsText(plan, t));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; nothing else to do.
    }
  }

  return (
    <div className={`mx-auto max-w-2xl pb-12 transition-opacity ${status === 'updating' ? 'opacity-70' : ''}`}>
      {/* Hero */}
      <section className="bg-brand-night px-4 pb-6 pt-5 text-white sm:rounded-b-3xl print:bg-white print:text-brand-night">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-sand print:text-brand-terracotta">
          {done ? t.ready : t.writing}
        </p>
        {meta ? (
          <>
            <h2 className="mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">{meta.title}</h2>
            {meta.summary && <p className="mt-2 text-sm leading-relaxed text-white/75 print:text-brand-night/70">{meta.summary}</p>}
            {meta.route.length > 0 && (
              <ol className="mt-4 flex flex-wrap items-center gap-1.5" aria-label="Route">
                {meta.route.map((city, i) => (
                  <li key={`${city}-${i}`} className="flex items-center gap-1.5">
                    <span className={`rounded-full px-3 py-1.5 text-sm font-bold ${i === 0 || i === meta.route.length - 1 ? 'bg-[#25A162] text-white' : 'bg-white/10 print:bg-brand-night/5'}`}>{city}</span>
                    {i < meta.route.length - 1 && (
                      <span className="rtl:rotate-180">
                        <Icon d={I.arrow} color="#E9D5A1" size={14} />
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            )}
            <div className="mt-4 grid grid-cols-4 gap-1.5 text-center">
              {[
                [plan.days.length, t.stats.days],
                [stops, t.stats.cities],
                [km ? `~${km}` : '—', t.stats.km],
                [tips, t.stats.activities],
              ].map(([v, l]) => (
                <div key={String(l)} className="rounded-xl bg-white/[.08] px-1 py-2 print:bg-brand-night/5">
                  <div className="text-lg font-extrabold" dir="ltr">{v}</div>
                  <div className="text-[11px] text-white/70 print:text-brand-night/60">{l}</div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="mt-3 space-y-2" aria-hidden="true">
            <div className="h-7 w-4/5 animate-pulse rounded bg-white/15" />
            <div className="h-4 w-3/5 animate-pulse rounded bg-white/10" />
          </div>
        )}
      </section>

      {/* Day tabs */}
      {plan.days.length > 1 && (
        <nav aria-label={t.day} className="flex gap-2 overflow-x-auto border-b border-brand-night/10 bg-white px-4 py-3 [scrollbar-width:none] print:hidden">
          {plan.days.map((d) => (
            <a key={d.day} href={`#day-${d.day}`} className="flex h-11 flex-none items-center rounded-full border border-brand-night/20 px-4 text-sm font-bold text-brand-night hover:bg-brand-night hover:text-white">
              {t.day} {d.day}
            </a>
          ))}
        </nav>
      )}

      <div className="flex flex-col gap-4 px-4 pt-4">
        {/* Peace of mind */}
        {meta && (
          <section className="rounded-2xl border border-brand-night/10 bg-white p-4">
            <h3 className="text-[17px] font-extrabold text-brand-night">{t.peace.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-brand-night/70">{t.peace.intro}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {t.peace.items.map((it, i) => (
                <div key={it.title} className="rounded-xl bg-[#F7F8FA] p-3">
                  <Icon d={[I.doc, I.phone, I.cash, I.call][i]} color="#C65D3A" size={20} />
                  <div className="mt-1 text-sm font-extrabold text-brand-night">{it.title}</div>
                  <div className="text-xs leading-snug text-brand-night/70">{it.text}</div>
                </div>
              ))}
            </div>
            <p className="mt-3 flex items-start gap-2 rounded-xl bg-[#E8F6EE] px-3 py-2.5 text-sm leading-snug text-[#14472D]">
              <Icon d={I.wa} color="#1E7F4E" size={20} />
              {t.peace.book}
            </p>
          </section>
        )}

        {plan.days.map((d, i) => (
          <DayCard key={d.day} day={d} color={DAY_COLORS[i % DAY_COLORS.length]} locale={locale} done={done} />
        ))}

        {status === 'streaming' && (
          <div className="flex items-center gap-3 rounded-2xl border border-dashed border-brand-night/20 bg-white p-4 text-sm text-brand-night/70" role="status">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-brand-night/20 border-t-brand-terracotta" />
            {plan.days.length ? t.dayReady(plan.days.length) : t.writing}
          </div>
        )}

        {status === 'error' && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900" role="alert">
            {t.error}
            <button type="button" onClick={onRetry} className="ms-2 min-h-[44px] font-bold underline">
              {t.retry}
            </button>
          </div>
        )}

        {/* Budget */}
        {plan.end?.budget && (
          <section className="rounded-2xl border border-brand-night/10 bg-white p-4">
            <h3 className="font-extrabold text-brand-night">{t.budgetTitle}</h3>
            <p className="mt-1 text-sm leading-relaxed text-brand-night/75">{plan.end.budget}</p>
          </section>
        )}

        {/* Car + WhatsApp */}
        {meta && (
          <section className="rounded-2xl border-2 border-[#25A162] bg-white p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#1E7F4E]">{t.car.label}</p>
            <div className="mt-2 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={car.image} alt={car.name} width={96} height={64} className="h-16 w-24 flex-none rounded-xl bg-[#F1F3F7] object-contain" />
              <div>
                <p className="text-base font-extrabold text-brand-night">{car.name}</p>
                {meta.carWhy && <p className="text-sm text-brand-night/70">{meta.carWhy}</p>}
              </div>
            </div>
            <a
              href={carHref}
              target="_blank"
              rel="noopener"
              onClick={() => track('planner_book_car', { car: car.id })}
              className="mt-3 flex h-14 items-center justify-center gap-2 rounded-xl bg-[#25A162] text-base font-extrabold text-white print:hidden"
            >
              <Icon d={I.wa} color="#fff" size={20} />
              {t.car.book}
            </a>
            <p className="mt-2 text-center text-xs text-brand-night/60 print:hidden">{t.car.note}</p>
          </section>
        )}

        {meta && (
          <div className="flex flex-col gap-2 print:hidden">
            <a
              href={expertHref}
              target="_blank"
              rel="noopener"
              onClick={() => track('planner_expert', {})}
              className="flex h-13 min-h-[52px] items-center justify-center rounded-xl border border-brand-night bg-white text-[15px] font-extrabold text-brand-night"
            >
              {t.expert}
            </a>
            <div className="grid grid-cols-3 gap-2">
              <button type="button" onClick={() => window.print()} className="min-h-[46px] rounded-xl border border-brand-night/10 bg-white text-sm font-bold text-brand-night">
                {t.pdf}
              </button>
              <button type="button" onClick={copyPlan} className="min-h-[46px] rounded-xl border border-brand-night/10 bg-white text-sm font-bold text-brand-night">
                {copied ? t.copied : t.copy}
              </button>
              <button type="button" onClick={onRestart} className="min-h-[46px] rounded-xl border border-brand-night/10 bg-white text-sm font-bold text-brand-night">
                {t.restart}
              </button>
            </div>
          </div>
        )}

        {/* Change the plan */}
        {meta && (
          <section className="rounded-2xl border border-brand-night/10 bg-white p-4 print:hidden" aria-labelledby="trip-chat">
            <h3 id="trip-chat" className="font-extrabold text-brand-night">{t.chat.title}</h3>
            {chat.length > 0 && (
              <ul className="mt-3 flex flex-col gap-2" aria-live="polite">
                {chat.map((c, i) => (
                  <li
                    key={i}
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[15px] leading-snug ${c.role === 'user' ? 'self-end bg-brand-night text-white' : 'self-start border border-brand-night/10 bg-[#F7F8FA] text-brand-night'}`}
                  >
                    {c.text}
                  </li>
                ))}
              </ul>
            )}
            {status === 'updating' && (
              <p className="mt-3 flex items-center gap-2 text-sm text-brand-night/70" role="status">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-brand-night/20 border-t-brand-terracotta" />
                {t.chat.updating}
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              {t.chat.chips.map((c) => (
                <button key={c} type="button" disabled={!done} onClick={() => send(c)} className="min-h-[44px] rounded-full border border-brand-night/20 px-4 text-sm font-semibold text-brand-night disabled:opacity-50">
                  {c}
                </button>
              ))}
            </div>
            <form
              className="mt-3 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                send(message);
              }}
            >
              <label htmlFor="trip-msg" className="sr-only">
                {t.chat.placeholder}
              </label>
              <input
                id="trip-msg"
                value={message}
                maxLength={600}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.chat.placeholder}
                className="h-12 min-w-0 flex-1 rounded-xl border border-brand-night/20 bg-white px-3 text-base text-brand-night placeholder:text-brand-night/40 focus:border-brand-terracotta focus:outline-none"
              />
              <button type="submit" disabled={!done || !message.trim()} aria-label={t.chat.send} className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-brand-night disabled:opacity-50">
                <span className="rtl:-scale-x-100">
                  <Icon d={I.send} color="#fff" size={20} />
                </span>
              </button>
            </form>
          </section>
        )}

        <p className="text-center text-xs text-brand-night/55">{t.disclaimer}</p>
      </div>
    </div>
  );
}

function DayCard({ day, color, locale, done }: { day: TripDay; color: string; locale: Locale; done: boolean }) {
  const t = TRIP_COPY[locale];
  const link = guideLink(day.link, locale);
  const drive = day.driveKm || day.driveHours ? t.drive(day.driveKm, day.driveHours) : t.noDrive;
  return (
    <article id={`day-${day.day}`} className="scroll-mt-20 overflow-hidden rounded-2xl border border-brand-night/10 bg-white break-inside-avoid">
      <header className="flex items-center gap-3 px-4 py-3.5 text-white" style={{ background: color }}>
        <span className="text-4xl font-black leading-none tracking-tight">{String(day.day).padStart(2, '0')}</span>
        <div>
          {day.kind && <p className="text-xs font-bold uppercase tracking-wider text-white/90">{day.kind}</p>}
          <h3 className="text-[19px] font-extrabold leading-tight">{day.title}</h3>
        </div>
      </header>

      <div className="flex flex-wrap gap-1.5 px-4 pt-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F3F7] px-2.5 py-1.5 text-[13px] font-semibold text-brand-night">
          <Icon d={I.car} size={14} />
          {drive}
        </span>
        {day.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-[#F1F3F7] px-2.5 py-1.5 text-[13px] font-semibold text-brand-night">
            {tag}
          </span>
        ))}
      </div>

      {day.steps.length > 0 && (
        <ol className="mt-3 flex flex-col px-4">
          {day.steps.map((s, i) => (
            <li key={i} className="grid grid-cols-[52px_14px_1fr] gap-2 pb-3.5">
              <span className="text-[13px] font-extrabold text-brand-night/65" dir="ltr">{s.time}</span>
              <span className={`mt-1 h-2.5 w-2.5 rounded-full ${i === 0 ? 'bg-[#25A162]' : 'bg-[#CBD2DD]'}`} />
              <span>
                <strong className="block text-[15px] text-brand-night">{s.title}</strong>
                {s.detail && <span className="text-[13px] text-brand-night/65">{s.detail}</span>}
              </span>
            </li>
          ))}
        </ol>
      )}

      {/* Activities for the day (GetYourGuide) */}
      {day.gyg && (
        <div className="border-t border-[#F3E3CC] bg-[#FFF7EC] px-4 py-3.5 print:hidden">
          <div className="flex items-center justify-between">
            <h4 className="text-[15px] font-extrabold text-brand-night">{t.bookToday}</h4>
            <span className="text-[11px] text-[#6B5B45]">{t.via}</span>
          </div>
          {done ? (
            <div
              key={`${day.day}-${day.gyg}`}
              className="mt-2 min-h-[220px]"
              data-gyg-widget="activities"
              data-gyg-href="https://widget.getyourguide.com/default/activities.frame"
              data-gyg-partner-id={GYG_PARTNER_ID}
              data-gyg-locale-code={gygLocale(locale)}
              data-gyg-number-of-items="2"
              data-gyg-cmp={`planner-day-${locale}`}
              data-gyg-q={day.gyg}
            />
          ) : (
            <p className="mt-2 text-sm text-[#6B5B45]">{t.activitiesLater}</p>
          )}
          <a href={gygSearchUrl(day.gyg)} target="_blank" rel="sponsored noopener" className="mt-1 inline-block min-h-[44px] py-2 text-sm font-bold text-brand-terracotta">
            {t.moreActivities} →
          </a>
        </div>
      )}

      <div className="grid gap-3 px-4 py-4">
        {day.sleep && (
          <p className="flex items-start gap-2.5 text-sm text-brand-night">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-[#F1F3F7]"><Icon d={I.bed} size={18} /></span>
            <span><strong>{t.sleep}:</strong> {day.sleep}</span>
          </p>
        )}
        {day.eat && (
          <p className="flex items-start gap-2.5 text-sm text-brand-night">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-[#F1F3F7]"><Icon d={I.food} size={18} /></span>
            <span><strong>{t.eat}:</strong> {day.eat}</span>
          </p>
        )}

        {day.tips.length > 0 && (
          <div className="rounded-2xl bg-[#E8F6EE] p-3.5">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25A162]"><Icon d={I.pin} color="#fff" size={16} /></span>
              <h4 className="text-[15px] font-extrabold text-[#14472D]">{t.tipsTitle}</h4>
            </div>
            <ul className="mt-2.5 grid gap-2.5 text-[13px] leading-relaxed text-[#1E3A2B]">
              {day.tips.map((tip, i) => (
                <li key={i} className="grid grid-cols-[20px_1fr] gap-1.5">
                  <span className="mt-0.5"><Icon d={I.check} color="#1E7F4E" size={16} /></span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {link && (
          <a href={link.href} className="text-[13px] font-bold text-brand-terracotta">
            {t.read}: {link.label} →
          </a>
        )}
      </div>
    </article>
  );
}
