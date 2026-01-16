import { createOgImage } from '@/lib/og';

export const contentType = 'image/png';

export default function Image() {
  return createOgImage({
    kicker: 'Freelancers & Side Hustlers',
    title: 'SideStackers',
    subtitle: 'Free tools and guides to build multiple income streams.',
  });
}
