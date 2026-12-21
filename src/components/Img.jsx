import { preload } from 'react-dom';
import manifest from '@/data/image-manifest.json';

// Breakpoint where the hero switches from the phone crop (stacked) to the desktop crop. Keep equal to the CSS breakpoint.
export const HERO_BREAKPOINT = 1180;
const phoneMedia = `(max-width: ${HERO_BREAKPOINT}px)`;
const set = (base, widths, ext) => widths.map((w) => `/img/${base}-${w}.${ext} ${w}w`).join(', ');

// Responsive image for a static export: srcset + sizes from the build-time widths, explicit width/height (no CLS).
// Hero entries (manifest.hero) render <picture> with AVIF + WebP and a separate phone crop.
export default function Img({ name, alt, sizes = '100vw', priority = false, className, style }) {
  const m = manifest[name];
  if (!m) throw new Error(`Unknown image ${name}`);
  if (m.hero) {
    const p = m.phone;
    return (
      <picture>
        <source media={phoneMedia} type="image/avif" srcSet={set(`${name}-m`, p.widths, 'avif')} sizes="100vw" />
        <source media={phoneMedia} type="image/webp" srcSet={set(`${name}-m`, p.widths, 'webp')} sizes="100vw" />
        <source type="image/avif" srcSet={set(name, m.widths, 'avif')} sizes={sizes} />
        <source type="image/webp" srcSet={set(name, m.widths, 'webp')} sizes={sizes} />
        <img
          src={`/img/${name}-${m.widths[1] || m.widths[0]}.webp`}
          width={m.width}
          height={m.height}
          alt={alt}
          className={className}
          style={style}
          loading="eager"
          fetchPriority="high"
        />
      </picture>
    );
  }
  const srcSet = m.widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ');
  const fallback = m.widths[Math.min(1, m.widths.length - 1)];
  return (
    <img
      src={`/img/${name}-${fallback}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={m.width}
      height={m.height}
      alt={alt}
      className={className}
      style={style}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? 'sync' : 'async'}
    />
  );
}

// Call from the page that shows the hero (server component): emits <link rel="preload" as="image"> in the head,
// one per crop, matching the <picture> sources (AVIF only; browsers without AVIF simply ignore the preload and use the WebP).
export function preloadHero(name, sizes = '100vw') {
  const m = manifest[name];
  if (!m?.hero) return;
  preload(`/img/${name}-m-${m.phone.widths[1] || m.phone.widths[0]}.avif`, {
    as: 'image', type: 'image/avif', media: phoneMedia, imageSrcSet: set(`${name}-m`, m.phone.widths, 'avif'), imageSizes: '100vw', fetchPriority: 'high',
  });
  preload(`/img/${name}-${m.widths[1] || m.widths[0]}.avif`, {
    as: 'image', type: 'image/avif', media: `(min-width: ${HERO_BREAKPOINT + 1}px)`, imageSrcSet: set(name, m.widths, 'avif'), imageSizes: sizes, fetchPriority: 'high',
  });
}
