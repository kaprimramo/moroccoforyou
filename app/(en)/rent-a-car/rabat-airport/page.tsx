import type { Metadata } from 'next';
import { RabatAirportView, RABAT_AIRPORT_PATH, RBA_GEO } from '@/components/views/RabatAirportView';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: "Car Rental Rabat Airport (RBA) from MAD 250/day — MoroccoForYou Cars",
  description:
    "Rent a car at Rabat-Salé Airport (RBA) from MAD 250/day (about €23). Handover at arrivals, unlimited mileage, free cancellation 48h. Rabat airport car hire, book on WhatsApp.",
  path: RABAT_AIRPORT_PATH,
  locale: 'en',
  geo: { ...RBA_GEO, placename: 'Rabat-Salé' },
});

export default function Page() {
  return <RabatAirportView locale="en" />;
}
