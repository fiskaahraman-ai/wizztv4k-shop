import Link from '@/components/Link';
import Logo from './Logo';
import { nav, site } from '@/config/site';

export default function Footer() {
  return (
    <footer className="wz-footer">
      <div className="wz-wrap wz-footer-grid">
        <div className="wz-footer-brand">
          <Link href="/" className="wz-logo-link" aria-label="WizzTV home"><Logo /></Link>
          <p>{site.tagline}. Plans for one, two or three screens, and a person on WhatsApp at any hour.</p>
        </div>
        <nav aria-label="Explore" className="wz-footer-col">
          <p className="wz-footer-title">Watch</p>
          {nav.main.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <nav aria-label="Company" className="wz-footer-col">
          <p className="wz-footer-title">Help</p>
          {nav.more.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <nav aria-label="Policies" className="wz-footer-col">
          <p className="wz-footer-title">Policies</p>
          {nav.policies.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
      </div>
      <div className="wz-wrap wz-footer-base">
        <p>&copy; {new Date().getFullYear()} WizzTV. All rights reserved. Last reviewed December 2026.</p>
      </div>
    </footer>
  );
}
