import NextLink from 'next/link';

// Same as next/link, but without viewport prefetching: the static pages are small, and prefetching every linked
// page on arrival competes with the hero image on slow phones (mobile LCP limit).
export default function Link(props) {
  return <NextLink prefetch={false} {...props} />;
}
