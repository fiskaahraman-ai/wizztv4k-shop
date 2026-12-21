// Image registry. Sources live in assets/source (a real Pexels photo, free for commercial use, graded and re-encoded).
// scripts/images.mjs writes public/img/<name>-<width>.webp and src/data/image-manifest.json from this list.
export const images = [
  // Hero. Desktop: wide crop, padded on the left with the page colour so the TV sits on the right of the copy. Phone: separate 3:2 crop around the TV.
  {
    name: 'glowroom', source: 'dimroom.jpg', hero: true, avifQuality: 55, quality: 90,
    desktop: { cut: { left: 0, top: 700, width: 3024, height: 2131 }, padLeft: 1100, widths: [1080, 1280, 1600, 1920, 2400] },
    phone: { cut: { left: 500, top: 1300, width: 2400, height: 1600 }, widths: [480, 640, 828, 1080] },
  },
  { name: 'rack', source: 'rack.jpg', widths: [480, 720, 1080], ratio: [3, 2], position: 'centre' },
];

export const imageAlt = {
  glowroom: 'A dark living room with a large flat TV glowing orange, the kind of screen a 4K IPTV subscription is meant for',
  rack: 'Close view of an AV receiver, a disc player and a centre speaker on a low media unit',
};
