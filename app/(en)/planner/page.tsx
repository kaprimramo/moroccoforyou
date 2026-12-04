import type { Metadata } from 'next';
import { AIPlannerView } from '@/components/views/AIPlannerView';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'AI Morocco Trip Planner 2027 — Free Road Trip Plan in 30 Seconds',
  description:
    'Answer 5 quick questions and get a free day-by-day Morocco road trip from Rabat or Casablanca airport: drive times, local tips, activities and the right rental car.',
  path: '/planner/',
  locale: 'en',
});

export default function PlannerPage() {
  return <AIPlannerView locale="en" />;
}
