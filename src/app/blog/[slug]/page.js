import { notFound } from 'next/navigation';
import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { Blocks } from '@/components/Blocks';
import { posts, postBySlug } from '@/data/posts';
import { buildMetadata, organization, website, webpage, breadcrumb, blogPosting, graph } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  const m = buildMetadata({ path: `/blog/${p.slug}/`, title: p.title, description: p.description });
  m.openGraph.type = 'article';
  return m;
}

const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default async function Post({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}/`;
  const crumbs = [{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog/' }, { label: p.h1.split(':')[0], href: path }];
  const data = graph(
    organization(),
    website(),
    webpage({ path, title: p.title, description: p.description, updated: p.updated }, 'WebPage'),
    breadcrumb(crumbs),
    blogPosting(p, path),
  );
  return (
    <>
      <JsonLd data={data} />
      <div className="wz-pagehead">
        <div className="wz-wrap wz-narrow">
          <nav className="wz-crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/blog/">Blog</Link></li>
              <li><span aria-current="page">{p.h1.split(':')[0]}</span></li>
            </ol>
          </nav>
          <h1>{p.h1}</h1>
          <p className="wz-lead">{p.lead}</p>
          <p className="wz-post-meta">
            <span>By the <Link href="/about/">Support team</Link></span>
            <span>Published <time {...{ datetime: p.published }}>{fmtDate(p.published)}</time></span>
            <span>Updated <time {...{ datetime: p.updated }}>{fmtDate(p.updated)}</time></span>
          </p>
        </div>
      </div>
      <Section>
        <div className="wz-post-body wz-prose wz-narrow">
          <Blocks blocks={p.blocks} />
        </div>
      </Section>
      <CtaBand
        title="Test it on your own screen"
        text="Request a trial login on WhatsApp, then repeat these checks from your own seat."
        waText="Hello WizzTV, I would like a free trial to test this on my screen. My device is: "
        waLabel="Test it on my screen"
        href="/blog/"
        hrefLabel="more 4K IPTV guides"
      />
    </>
  );
}
