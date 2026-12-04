import type { Metadata } from 'next';
import { AIPlannerView } from '@/components/views/AIPlannerView';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'مخطط رحلات المغرب بالذكاء الاصطناعي 2027 — برنامج مجاني في 30 ثانية',
  description:
    'أجب عن 5 أسئلة واحصل مجاناً على برنامج رحلة بالسيارة في المغرب يوماً بيوم انطلاقاً من مطار الرباط أو الدار البيضاء: مدة الطريق ونصائح محلية وأنشطة والسيارة المناسبة.',
  path: '/planner/',
  locale: 'ar',
});

export default function PlannerPageAr() {
  return <AIPlannerView locale="ar" />;
}
