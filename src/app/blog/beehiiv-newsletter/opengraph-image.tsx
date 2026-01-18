import { createOgImage } from '@/lib/og';

export const contentType = 'image/png';

export default function Image() {
  return createOgImage({
    kicker: 'Newsletter Growth',
    title: 'Beehiiv Newsletter',
    subtitle: 'Start, grow, and monetize in 2026',
  });
}
