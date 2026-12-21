import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { meta } from '@/data/meta';
import { posts } from '@/data/posts';
import { site } from '@/config/site';
import { buildMetadata, organization, website, webpage, breadcrumb, graph } from '@/lib/seo';

export const metadata = buildMetadata(meta.blog);

const crumbs = [{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog/' }];
const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const teaser = {
  'iptv-blurry-on-4k-tv': 'Seven checks in the order that finds the fault fastest, from the quality label to the decoder, motion smoothing, frame rate and the HDMI path.',
  '4k-vs-1080p-iptv': 'Screen size against seat distance in one table, plus the line speed each label needs, so you know where 4K is worth watching.',
  '4k-iptv-hdmi-settings': 'Cable grade, the TV input mode, deep colour and receivers in the chain, with the symptom each wrong setting causes.',
};
const link = {
  'iptv-blurry-on-4k-tv': 'Run the seven checks',
  '4k-vs-1080p-iptv': 'Check your seat distance',
  '4k-iptv-hdmi-settings': 'See the HDMI settings',
};

export default function BlogIndex() {
  const data = graph(organization(), website(), webpage({ path: '/blog/', title: meta.blog.title, description: meta.blog.description }, 'CollectionPage'), breadcrumb(crumbs));
  return (
    <>
      <JsonLd data={data} />
      <PageHead
        crumbs={crumbs}
        h1="4K IPTV guides from the WizzTV support team"
        lead="These three 4K IPTV guides answer the picture questions that reach our support team again and again: why a 4K TV looks soft, whether 4K beats 1080p from where you sit, and which HDMI settings pass the full signal. Each guide below comes with a table you can fill in with your own numbers."
      />
      <Section>
        <div className="wz-post-list">
          {posts.map((p) => (
            <article key={p.slug} className="wz-card">
              <h2 className="wz-post-title">{p.h1}</h2>
              <p>{teaser[p.slug]}</p>
              <p className="wz-post-meta">
                <span>By the Support team</span>
                <span>Published <time {...{ datetime: p.published }}>{fmtDate(p.published)}</time></span>
                <span>Updated <time {...{ datetime: p.updated }}>{fmtDate(p.updated)}</time></span>
              </p>
              <Link className="wz-card-link" href={`/blog/${p.slug}/`}>{link[p.slug]}</Link>
            </article>
          ))}
        </div>
      </Section>
      <CtaBand
        title="Need more than these 4K IPTV guides?"
        text="If none of the 4K IPTV guides fits your picture problem, send the device and the channel label on WhatsApp, or open the settings card."
        waText="Hello WizzTV, I have a question about my picture: "
        waLabel="Ask the support team"
        href="/setup/"
        hrefLabel="open the settings card"
      />
    </>
  );
}
