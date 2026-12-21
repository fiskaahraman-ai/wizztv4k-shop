import { notFound } from 'next/navigation';
import ContentPage from '@/components/ContentPage';
import { pages } from '@/data/pages';
import { meta } from '@/data/meta';
import { buildMetadata } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) return {};
  return buildMetadata(meta[page.meta]);
}

export default async function Page({ params }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  return <ContentPage page={page} />;
}
