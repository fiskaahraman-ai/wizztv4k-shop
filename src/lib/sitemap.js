// Sitemaps are generated on every build from the project's real content data (owner, Dec 20 2026):
// a page, guide or post added to the data appears by itself; one removed or marked noindex leaves by itself.
// lastmod = the entry's own `updated` field; if it has none, the last git commit date of its source file.
// It changes only when that content changes. `node scripts/sitemap-check.mjs <folder>` (pipeline) compares
// these sitemaps with the indexable pages of the build.
import { execFileSync } from 'node:child_process';
import { site } from '@/config/site';
import { meta } from '@/data/meta';
import { guides } from '@/data/guides';
import { posts } from '@/data/posts';

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const gitCache = new Map();
function gitDate(file) {
  if (!gitCache.has(file)) {
    let d = null;
    try {
      d = execFileSync('git', ['log', '-1', '--format=%cs', '--', file], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() || null;
    } catch { d = null; }
    gitCache.set(file, d);
  }
  return gitCache.get(file);
}
const dateOf = (entry, file) => (entry?.updated && DAY.test(entry.updated) ? entry.updated : gitDate(file));

// The three groups. Each entry: { path, lastmod }.
export function sitemapGroups() {
  const pages = Object.values(meta)
    .filter((m) => m.path && !m.noindex)
    .map((m) => ({ path: m.path, lastmod: dateOf(m, 'src/data/meta.js') }));
  const setup = guides
    .filter((g) => !g.noindex)
    .map((g) => ({ path: `/setup/iptv-${g.key}/`, lastmod: dateOf(g, 'src/data/guides.js') }));
  const blog = posts
    .filter((p) => !p.noindex)
    .map((p) => ({ path: `/blog/${p.slug}/`, lastmod: dateOf(p, 'src/data/posts.js') }));
  return { pages, guides: setup, posts: blog };
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const xml = (body) => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
const newest = (list) => list.map((e) => e.lastmod).filter(Boolean).sort().pop() || null;

export function urlsetResponse(group) {
  const list = sitemapGroups()[group];
  const rows = list.map((e) => `  <url><loc>${esc(site.url + e.path)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`);
  return xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>`);
}

export function indexResponse() {
  const g = sitemapGroups();
  const rows = Object.entries(g)
    .filter(([, list]) => list.length)
    .map(([name, list]) => `  <sitemap><loc>${esc(`${site.url}/sitemap-${name}.xml`)}</loc>${newest(list) ? `<lastmod>${newest(list)}</lastmod>` : ''}</sitemap>`);
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</sitemapindex>`);
}
