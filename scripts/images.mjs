// Build-time image pipeline: responsive WebP widths (static export does not optimise images) and one 1200x630 OG image per page.
// Run by `npm run build` before `next build`. Output: public/img, public/og, src/data/image-manifest.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { images } from '../src/data/images.js';
import { meta, guideMeta } from '../src/data/meta.js';
import { posts } from '../src/data/posts.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'assets', 'source');
const imgDir = path.join(root, 'public', 'img');
const ogDir = path.join(root, 'public', 'og');
fs.mkdirSync(imgDir, { recursive: true });
fs.mkdirSync(ogDir, { recursive: true });

const manifest = {};
// Hero images: AVIF + WebP, desktop canvas (cut + mirrored left extension) and a separate phone crop.
async function heroSet(im) {
  const input = path.join(srcDir, im.source);
  const entry = { hero: true };
  const encode = async (buf, base, w, h) => {
    const r = sharp(buf).resize({ width: w, height: h, kernel: 'lanczos3' }).sharpen({ sigma: 0.5 });
    await r.clone().avif({ quality: im.avifQuality || 52, effort: 6 }).toFile(path.join(imgDir, `${base}-${w}.avif`));
    await r.clone().webp({ quality: im.quality || 72 }).toFile(path.join(imgDir, `${base}-${w}.webp`));
  };
  const d = im.desktop;
  let desk = await sharp(input).extract(d.cut).toBuffer();
  if (d.extendLeft) {
    const left = await sharp(input).extract({ left: d.cut.left, top: d.cut.top, width: d.extendLeft, height: d.cut.height }).flop().toBuffer();
    desk = await sharp({ create: { width: d.cut.width + d.extendLeft, height: d.cut.height, channels: 3, background: '#0D0F12' } })
      .composite([{ input: left, left: 0, top: 0 }, { input: desk, left: d.extendLeft, top: 0 }]).png().toBuffer();
  }
  if (d.padLeft) desk = await sharp(desk).extend({ left: d.padLeft, background: '#0D0F12' }).png().toBuffer();
  const dm = await sharp(desk).metadata();
  entry.widths = d.widths.filter((w) => w <= dm.width);
  for (const w of entry.widths) await encode(desk, im.name, w, Math.round((w * dm.height) / dm.width));
  entry.width = Math.max(...entry.widths);
  entry.height = Math.round((entry.width * dm.height) / dm.width);
  const p = im.phone;
  const ph = await sharp(input).extract(p.cut).toBuffer();
  const pm = await sharp(ph).metadata();
  entry.phone = { widths: p.widths.filter((w) => w <= pm.width) };
  for (const w of entry.phone.widths) await encode(ph, `${im.name}-m`, w, Math.round((w * pm.height) / pm.width));
  entry.phone.width = Math.max(...entry.phone.widths);
  entry.phone.height = Math.round((entry.phone.width * pm.height) / pm.width);
  return entry;
}
for (const im of images) {
  if (im.hero) { manifest[im.name] = await heroSet(im); continue; }
  const input = path.join(srcDir, im.source);
  const meta0 = await sharp(input).metadata();
  const [rw, rh] = im.ratio;
  // crop box with the requested ratio from the largest possible area
  let cw = meta0.width, ch = Math.round((cw * rh) / rw);
  if (ch > meta0.height) { ch = meta0.height; cw = Math.round((ch * rw) / rh); }
  const entry = { widths: [], ratio: im.ratio };
  for (const w of im.widths) {
    if (w > cw) continue;
    const h = Math.round((w * rh) / rw);
    const out = path.join(imgDir, `${im.name}-${w}.webp`);
    await sharp(input)
      .resize({ width: cw, height: ch, fit: 'cover', position: im.position === 'centre' ? 'centre' : sharp.strategy.attention })
      .resize({ width: w, height: h, kernel: 'lanczos3' })
      .sharpen({ sigma: 0.6 })
      .webp({ quality: im.quality || 90 })
      .toFile(out);
    entry.widths.push(w);
  }
  entry.width = Math.max(...entry.widths);
  entry.height = Math.round((entry.width * rh) / rw);
  manifest[im.name] = entry;
}
fs.writeFileSync(path.join(root, 'src', 'data', 'image-manifest.json'), JSON.stringify(manifest, null, 1));

// ---------- OG images ----------
const pages = [
  ...Object.values(meta),
  ...Object.entries(guideMeta).map(([k, v]) => ({ path: `/setup/iptv-${k}/`, ...v })),
  ...posts.map((p) => ({ path: `/blog/${p.slug}/`, title: p.title })),
];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wrap = (text, max) => {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > max) { lines.push(line.trim()); line = w; } else line += ' ' + w;
  }
  if (line.trim()) lines.push(line.trim());
  return lines.slice(0, 4);
};
const hero = path.join(srcDir, 'dimroom.jpg');
let n = 0;
for (const p of pages) {
  const slug = p.path === '/' ? 'home' : p.path.replace(/^\/|\/$/g, '').replace(/\//g, '-');
  const title = p.title.replace(/^WizzTV[:,]?\s*/, '') || p.title;
  const lines = wrap(title, 24);
  const offset = (n++ * 211) % 2000;
  const bg = await sharp(hero)
    .extract({ left: 0, top: 900 + (offset % 400), width: 3024, height: 1587 })
    .resize(1200, 630)
    .modulate({ brightness: 0.55, saturation: 0.8 })
    .toBuffer();
  const tspans = lines.map((l, i) => `<tspan x="70" dy="${i === 0 ? 0 : 78}">${esc(l)}</tspan>`).join('');
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#0D0F12" stop-opacity="0.92"/><stop offset="0.75" stop-color="#0D0F12" stop-opacity="0.35"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<rect x="70" y="70" width="64" height="8" fill="#B8E62E"/>
<text x="70" y="130" font-family="Arial, sans-serif" font-weight="bold" font-size="36" fill="#B8E62E">WizzTV</text>
<text x="70" y="270" font-family="Arial, sans-serif" font-size="64" font-weight="bold" fill="#FFFFFF">${tspans}</text>
<text x="70" y="574" font-family="Arial, sans-serif" font-size="28" fill="#AEB6C2">wizztv4k.shop  |  4K IPTV with honest quality labels</text>
</svg>`;
  await sharp(bg).composite([{ input: Buffer.from(svg) }]).png({ compressionLevel: 9, palette: true }).toFile(path.join(ogDir, `wz-${slug}.png`));
}
// apple touch icon from the logo mark
const icon = `<svg width="180" height="180" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="180" rx="36" fill="#111317"/><path d="M38 54l24 66 28-50 28 50 24-66" fill="none" stroke="#B8E62E" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
await sharp(Buffer.from(icon)).png().toFile(path.join(root, 'src', 'app', 'apple-icon.png'));
console.log(`images: ${images.length} sources, og: ${pages.length}`);
