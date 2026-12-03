import type { Metadata } from 'next';
import { HomeView } from '@/components/views/HomeView';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Location Voiture Aéroport Rabat-Salé (RBA) & Voyages au Maroc — MoroccoForYou',
  description:
    'Location voiture aéroport Rabat-Salé (RBA) dès 250 MAD/jour, remise aux arrivées. Et des voyages au Maroc planifiés avec l’IA : Fès, Chefchaouen, Tanger, le Sahara. Réservation WhatsApp.',
  path: '/',
  locale: 'fr',
});

export default function Page() {
  return <HomeView locale="fr" />;
}
