import { createOgImage } from '@/lib/og';

export const contentType = 'image/png';

export default function Image() {
  return createOgImage({
    kicker: 'Free Calculator',
    title: 'Income Tracker',
    subtitle: 'Track multiple income streams in one place.',
  });
}
