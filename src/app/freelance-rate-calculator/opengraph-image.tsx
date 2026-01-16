import { createOgImage } from '@/lib/og';

export const contentType = 'image/png';

export default function Image() {
  return createOgImage({
    kicker: 'Free Calculator',
    title: 'Freelance Rate Calculator',
    subtitle: 'Set a rate that hits your income goals.',
  });
}
