import Link from '@/components/Link';
import Breadcrumbs from './Breadcrumbs';
import { IconChat, IconArrow } from './Icons';
import { waLink } from '@/config/site';
import { rich } from '@/lib/rich';

// Header block of every inner page: breadcrumbs, one H1, a lead paragraph.
export function PageHead({ crumbs, h1, lead, updated }) {
  return (
    <div className="wz-pagehead">
      <div className="wz-wrap wz-narrow">
        <Breadcrumbs crumbs={crumbs} />
        <h1>{h1}</h1>
        {lead && <p className="wz-lead">{rich(lead)}</p>}
        {updated && <p className="wz-updated">Updated <time {...{ datetime: updated.iso }}>{updated.label}</time></p>}
      </div>
    </div>
  );
}

export function Section({ alt = false, narrow = false, children, className = '', id }) {
  return (
    <section id={id} className={`wz-sec${alt ? ' wz-sec--alt' : ''} ${className}`}>
      <div className={`wz-wrap${narrow ? ' wz-narrow wz-prose' : ''}`}>{children}</div>
    </section>
  );
}

export function SectionHead({ title, intro }) {
  return (
    <div className="wz-sechead">
      <h2>{rich(title)}</h2>
      {intro && <p>{rich(intro)}</p>}
    </div>
  );
}

// Closing band: one heading, one line, two buttons (the secondary one is an internal link, text set per page).
export function CtaBand({ title, text, waText, waLabel = 'Ask on WhatsApp', href, hrefLabel }) {
  return (
    <section className="wz-sec wz-cta">
      <div className="wz-wrap wz-cta-row">
        <div>
          <h2>{title}</h2>
          <p>{rich(text)}</p>
        </div>
        <div className="wz-cta-actions">
          <a className="wz-btn wz-btn--wa" href={waLink(waText)} target="_blank" rel="noopener noreferrer">
            <IconChat width={20} height={20} /> {waLabel}
          </a>
          {href && <Link className="wz-btn wz-btn--ghost" href={href}>{hrefLabel} <IconArrow width={18} height={18} /></Link>}
        </div>
      </div>
    </section>
  );
}
