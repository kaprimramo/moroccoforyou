import type { Metadata } from 'next';
import { HomeView } from '@/components/views/HomeView';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'تأجير السيارات في مطار الرباط-سلا ورحلات في المغرب',
  description:
    'تأجير السيارات في مطار الرباط-سلا (RBA) من 250 درهماً في اليوم مع التسليم عند الوصول، ورحلات مخططة بالذكاء الاصطناعي.',
  path: '/',
  locale: 'ar',
});

export default function Page() {
  return <HomeView locale="ar" />;
}
