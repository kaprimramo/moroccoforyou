import type { Metadata } from 'next';
import { HomeView } from '@/components/views/HomeView';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'تأجير السيارات في مطار الرباط-سلا (RBA) ورحلات في المغرب — MoroccoForYou',
  description:
    'تأجير السيارات في مطار الرباط-سلا (RBA) ابتداءً من 250 درهم في اليوم، مع التسليم عند الوصول. ورحلات في المغرب مخططة بالذكاء الاصطناعي: فاس وشفشاون وطنجة والصحراء. الحجز عبر واتساب.',
  path: '/',
  locale: 'ar',
});

export default function Page() {
  return <HomeView locale="ar" />;
}
