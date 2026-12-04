import type { Metadata } from 'next';
import { RabatAirportView, RABAT_AIRPORT_PATH, RBA_GEO } from '@/components/views/RabatAirportView';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: "Location voiture aéroport Rabat-Salé dès 250 MAD",
  description:
    "Location voiture aéroport Rabat-Salé (RBA) dès 250 MAD/jour. Remise aux arrivées, kilométrage illimité, annulation gratuite 48 h.",
  path: RABAT_AIRPORT_PATH,
  locale: 'fr',
  geo: { ...RBA_GEO, placename: 'Rabat-Salé' },
});

export default function Page() {
  return <RabatAirportView locale="fr" />;
}
