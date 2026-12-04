import type { Metadata } from 'next';
import { AIPlannerView } from '@/components/views/AIPlannerView';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Planificateur de voyage Maroc IA 2027 — Road trip gratuit en 30 s',
  description:
    'Répondez à 5 questions et recevez un road trip gratuit jour par jour depuis l’aéroport de Rabat ou Casablanca, avec la bonne voiture.',
  path: '/planner/',
  locale: 'fr',
});

export default function PlannerPageFr() {
  return <AIPlannerView locale="fr" />;
}
