import { createOgImage } from '@/lib/og';

export const contentType = 'image/png';

export default function Image() {
  return createOgImage({
    kicker: 'Free Tools',
    title: 'SideStackers Tools',
    subtitle: 'Calculate rates, track income, and plan your growth.',
  });
}
