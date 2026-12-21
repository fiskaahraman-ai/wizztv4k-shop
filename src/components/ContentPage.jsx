import { PageHead, Section, CtaBand } from './Shell';
import { Blocks } from './Blocks';
import JsonLd from './JsonLd';
import { meta } from '@/data/meta';
import { organization, website, webpage, breadcrumb, faqPage, graph } from '@/lib/seo';
import { plain } from '@/lib/rich';

// Renders one entry of src/data/pages.js.
export default function ContentPage({ page }) {
  const m = meta[page.meta];
  const faqItems = page.faq
    ? page.sections.flatMap((s) => s.blocks).filter((b) => b.t === 'faq').flatMap((b) => b.items.map((i) => ({ q: i.q, a: plain(i.a) })))
    : null;
  const data = graph(
    organization(),
    website(),
    webpage({ path: m.path, title: m.title, description: m.description, updated: m.updated }),
    breadcrumb(page.crumbs),
    faqItems && faqPage(faqItems),
  );
  return (
    <>
      <JsonLd data={data} />
      <PageHead crumbs={page.crumbs} h1={page.h1} lead={page.lead} />
      {page.sections.map((s, i) => (
        <Section key={i} alt={s.alt} narrow={s.narrow}>
          <Blocks blocks={s.blocks} />
        </Section>
      ))}
      {page.cta && <CtaBand {...page.cta} />}
    </>
  );
}
