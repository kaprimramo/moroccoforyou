import type { NextRequest } from 'next/server';
import { getOpenAI } from '@/lib/planner/openai';
import { cleanLine, MAX_DAYS, type TripAnswers, type TripPlan } from '@/lib/planner/trip';
import { describeAnswers, tripSystemPrompt } from '@/lib/planner/trip-prompt';
import type { Locale } from '@/lib/i18n';

// Streams the trip plan as JSON Lines (one object per line) so the page can
// show each day as soon as it is written.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

// Set OPENAI_MODEL in Vercel to try another model without a code change.
const MODEL = process.env.OPENAI_MODEL || 'gpt-4o';

const LOCALES = new Set<Locale>(['en', 'fr', 'ar']);
const ARRIVALS = new Set(['rba', 'cmn', 'other', 'unsure']);
const GROUPS = new Set(['solo', 'couple', 'family', 'friends']);
const INTERESTS = new Set(['medina', 'desert', 'beach', 'mountains', 'food', 'shopping']);
const BUDGETS = new Set(['budget', 'mid', 'luxury']);

function bad(error: string, status = 400) {
  return new Response(JSON.stringify({ type: 'error', error }) + '\n', {
    status,
    headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8' },
  });
}

function readAnswers(raw: unknown): TripAnswers | null {
  if (!raw || typeof raw !== 'object') return null;
  const a = raw as Record<string, unknown>;
  const days = typeof a.days === 'number' ? Math.round(a.days) : 7;
  return {
    arrival: ARRIVALS.has(a.arrival as string) ? (a.arrival as TripAnswers['arrival']) : 'unsure',
    days: Math.min(MAX_DAYS, Math.max(2, days)),
    group: GROUPS.has(a.group as string) ? (a.group as TripAnswers['group']) : 'couple',
    interests: Array.isArray(a.interests)
      ? (a.interests.filter((i) => INTERESTS.has(i as string)) as TripAnswers['interests'])
      : [],
    budget: BUDGETS.has(a.budget as string) ? (a.budget as TripAnswers['budget']) : 'mid',
    extra: typeof a.extra === 'string' ? a.extra.trim().slice(0, 800) : '',
    free: a.free === true,
  };
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return bad('Body must be valid JSON.');
  }

  const locale: Locale = LOCALES.has(body.locale as Locale) ? (body.locale as Locale) : 'en';

  let userContent: string;
  if (body.plan) {
    // A change to an existing plan.
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    if (!message) return bad('`message` is required.');
    if (message.length > 600) return bad('`message` is too long.');
    const plan = body.plan as TripPlan;
    if (!plan || !Array.isArray(plan.days) || plan.days.length > MAX_DAYS) return bad('Invalid plan.');
    const current = JSON.stringify({ meta: plan.meta, days: plan.days, end: plan.end });
    if (current.length > 40000) return bad('Plan is too large.');
    userContent = `Current plan:\n${current}\n\nChange request: """${message}"""`;
  } else {
    const answers = readAnswers(body.answers);
    if (!answers) return bad('`answers` is required.');
    userContent = `Plan this trip.\n${describeAnswers(answers)}`;
  }

  const encoder = new TextEncoder();
  const controller = new AbortController();
  req.signal.addEventListener('abort', () => controller.abort());

  const stream = new ReadableStream<Uint8Array>({
    async start(out) {
      const send = (obj: unknown) => out.enqueue(encoder.encode(JSON.stringify(obj) + '\n'));
      let buffer = '';
      let sent = 0;
      const flushLine = (line: string) => {
        const text = line.trim().replace(/^```(json)?|```$/g, '').trim();
        if (!text.startsWith('{')) return;
        try {
          const clean = cleanLine(JSON.parse(text));
          if (clean) {
            send(clean);
            sent += 1;
          }
        } catch {
          // A broken line is skipped; the rest of the plan still shows.
        }
      };
      try {
        const completion = await getOpenAI().chat.completions.create(
          {
            model: MODEL,
            temperature: 0.5,
            max_tokens: 7000,
            stream: true,
            messages: [
              { role: 'system', content: tripSystemPrompt(locale) },
              { role: 'user', content: userContent },
            ],
          },
          { signal: controller.signal },
        );
        for await (const chunk of completion) {
          buffer += chunk.choices[0]?.delta?.content ?? '';
          let nl = buffer.indexOf('\n');
          while (nl !== -1) {
            flushLine(buffer.slice(0, nl));
            buffer = buffer.slice(nl + 1);
            nl = buffer.indexOf('\n');
          }
        }
        flushLine(buffer);
        if (sent === 0) send({ type: 'error', error: 'empty' });
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('[api/planner/trip]', err instanceof Error ? err.message : err);
        send({ type: 'error', error: 'unavailable' });
      } finally {
        out.close();
      }
    },
    cancel() {
      controller.abort();
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Accel-Buffering': 'no',
    },
  });
}
