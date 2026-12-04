import type { Metadata } from 'next';
import { AIPlannerView } from '@/components/views/AIPlannerView';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Planificateur de voyage Maroc IA 2027 — Road trip gratuit en 30 s',
  description:
    'Répondez à 5 questions et recevez gratuitement un road trip jour par jour au Maroc depuis l’aéroport de Rabat ou Casablanca : temps de route, conseils locaux, activités et la bonne voiture.',
  path: '/planner/',
  locale: 'fr',
});

export default function PlannerPageFr() {
  return <AIPlannerView locale="fr" />;
}
