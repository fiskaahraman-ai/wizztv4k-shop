import Link from '@/components/Link';
import { waLink, wa } from '@/config/site';

// Tiny inline markup used by every data file:
//   [label](/path/)   internal link        [label](wa:trial)  WhatsApp link with a prefilled message
//   **bold**
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

export function rich(text) {
  if (text == null) return null;
  const out = [];
  let last = 0;
  let i = 0;
  for (const m of String(text).matchAll(TOKEN)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[3]) out.push(<strong key={i++}>{m[3]}</strong>);
    else if (m[2].startsWith('wa:')) {
      out.push(
        <a key={i++} href={waLink(wa[m[2].slice(3)] || wa.general)} target="_blank" rel="noopener noreferrer">
          {m[1]}
        </a>,
      );
    } else out.push(<Link key={i++} href={m[2]}>{m[1]}</Link>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

// Plain text version (for JSON-LD and meta use): links and bold removed.
export const plain = (text) => String(text).replace(TOKEN, (_, a, _b, c) => a || c);
