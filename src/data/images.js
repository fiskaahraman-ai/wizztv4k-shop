// Image registry. Sources live in assets/source (a real Pexels photo, free for commercial use, graded and re-encoded).
// scripts/images.mjs writes public/img/<name>-<width>.webp and src/data/image-manifest.json from this list.
export const images = [
  // Hero. Desktop: wide crop of the home-cinema wall. Phone: separate 3:2 crop centred on the screen.
  {
    name: 'cinema', source: 'cinema.jpg', hero: true, avifQuality: 50, quality: 72,
    desktop: { cut: { left: 0, top: 120, width: 6000, height: 3100 }, widths: [1080, 1280, 1600, 1920, 2400] },
    phone: { cut: { left: 600, top: 140, width: 4800, height: 3200 }, widths: [480, 640, 828, 1080] },
  },
  { name: 'rack', source: 'rack.jpg', widths: [480, 720, 1080], ratio: [3, 2], position: 'centre' },
];

export const imageAlt = {
  cinema: 'A large projection screen on a wooden wall between two tower speakers and an AV rack',
  rack: 'Close view of an AV receiver, a disc player and a centre speaker on a low media unit',
};
