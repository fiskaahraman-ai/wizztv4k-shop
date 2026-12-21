import Link from '@/components/Link';

export const metadata = { title: 'Page not found | WizzTV', robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="wz-sec">
      <div className="wz-wrap wz-narrow">
        <h1>That page is not here</h1>
        <p className="wz-lead">This address does not lead to a page, perhaps because it was mistyped or has moved. Start from one of these.</p>
        <p><Link className="wz-btn" href="/">Back to WizzTV</Link> <Link className="wz-btn wz-btn--ghost" href="/pricing/">See the 4K plans</Link></p>
      </div>
    </section>
  );
}
