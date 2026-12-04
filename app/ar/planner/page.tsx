import type { Metadata } from 'next';
import { AIPlannerView } from '@/components/views/AIPlannerView';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'مخطط رحلات المغرب بالذكاء الاصطناعي 2027 مجاناً',
  description:
    'أجب عن 5 أسئلة واحصل مجاناً على برنامج رحلة بالسيارة يوماً بيوم من مطار الرباط أو الدار البيضاء مع السيارة المناسبة.',
  path: '/planner/',
  locale: 'ar',
});

export default function PlannerPageAr() {
  return <AIPlannerView locale="ar" />;
}
