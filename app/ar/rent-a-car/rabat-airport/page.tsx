import type { Metadata } from 'next';
import { RabatAirportView, RABAT_AIRPORT_PATH, RBA_GEO } from '@/components/views/RabatAirportView';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: "تأجير السيارات في مطار الرباط-سلا من 250 درهم",
  description:
    "استأجر سيارة في مطار الرباط-سلا (RBA) من 250 درهماً في اليوم. التسليم عند الوصول، كيلومترات غير محدودة، إلغاء مجاني 48 ساعة.",
  path: RABAT_AIRPORT_PATH,
  locale: 'ar',
  geo: { ...RBA_GEO, placename: 'Rabat-Salé' },
});

export default function Page() {
  return <RabatAirportView locale="ar" />;
}
