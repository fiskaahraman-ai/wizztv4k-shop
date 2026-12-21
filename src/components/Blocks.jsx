import Link from '@/components/Link';
import { rich } from '@/lib/rich';
import SettingsCard from './SettingsCard';
import { IconArrow, IconBall, IconFilm, IconTv, IconKids, IconNews, IconGlobe } from './Icons';

const icons = { ball: IconBall, film: IconFilm, tv: IconTv, kids: IconKids, news: IconNews, globe: IconGlobe };

export function Faq({ items, open = false }) {
  return (
    <div className="wz-faq">
      {items.map((it) => (
        <details key={it.q} className="wz-faq-item" open={open || undefined}>
          <summary><span>{it.q}</span></summary>
          <p>{rich(it.a)}</p>
        </details>
      ))}
    </div>
  );
}

// Steps with a progress line that fills as the reader scrolls (CSS scroll-driven animation, progressive).
export function Steps({ items }) {
  return (
    <ol className="wz-steps">
      {items.map((s, i) => (
        <li key={s.title} className="wz-step">
          <span className="wz-step-n" aria-hidden="true">{i + 1}</span>
          <h3>{s.title}</h3>
          <p>{rich(s.body)}</p>
        </li>
      ))}
    </ol>
  );
}

export function Table({ head, rows, caption }) {
  return (
    <div className="wz-table-wrap" tabIndex={0} role="region" aria-label={caption || 'Table'}>
      <table className="wz-table">
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (j === 0 ? <th key={j} scope="row">{rich(c)}</th> : <td key={j}>{rich(c)}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Cards({ items, cols = 3 }) {
  return (
    <div className={`wz-cards wz-cards--${cols}`}>
      {items.map((c) => {
        const Icon = icons[c.icon];
        return (
          <article key={c.title} className="wz-card">
            {Icon && <span className="wz-card-icon"><Icon /></span>}
            <h3>{c.title}</h3>
            <p>{rich(c.body)}</p>
            {c.href && (
              <Link className="wz-card-link" href={c.href}>{c.linkText} <IconArrow width={16} height={16} /></Link>
            )}
          </article>
        );
      })}
    </div>
  );
}

export function Blocks({ blocks }) {
  return blocks.map((b, i) => {
    switch (b.t) {
      case 'h2': return <h2 key={i}>{rich(b.x)}</h2>;
      case 'h3': return <h3 key={i}>{rich(b.x)}</h3>;
      case 'p': return <p key={i}>{rich(b.x)}</p>;
      case 'ul': return <ul key={i} className="wz-list">{b.items.map((t, j) => <li key={j}>{rich(t)}</li>)}</ul>;
      case 'ol': return <ol key={i} className="wz-list wz-list--num">{b.items.map((t, j) => <li key={j}>{rich(t)}</li>)}</ol>;
      case 'note': return <aside key={i} className="wz-note">{rich(b.x)}</aside>;
      case 'table': return <Table key={i} head={b.head} rows={b.rows} caption={b.caption} />;
      case 'cards': return <Cards key={i} items={b.items} cols={b.cols} />;
      case 'steps': return <Steps key={i} items={b.items} />;
      case 'settings': return <SettingsCard key={i} />;
      case 'faq': return <Faq key={i} items={b.items} open />;
      default: return null;
    }
  });
}
