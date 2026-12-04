import type { Metadata } from 'next';
import { HomeView } from '@/components/views/HomeView';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Location voiture aéroport Rabat-Salé (RBA) et voyages',
  description:
    'Location voiture aéroport Rabat-Salé (RBA) dès 250 MAD/jour, remise aux arrivées, et voyages au Maroc planifiés avec l’IA. Réservation WhatsApp.',
  path: '/',
  locale: 'fr',
});

export default function Page() {
  return <HomeView locale="fr" />;
}
