import type { Metadata } from 'next';
import { BlogIndexView } from '@/components/views/BlogIndexView';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Blog voyage Maroc — Guides, itinéraires et conseils locaux',
  description:
    'Le blog voyage Maroc de MoroccoForYou : itinéraires, riads de Marrakech, désert de Merzouga, Fès, Chefchaouen et location de voiture.',
  path: '/blog/',
  locale: 'fr',
});

export default function Page() {
  return <BlogIndexView locale="fr" />;
}
