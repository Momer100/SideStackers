import { createOgImage } from '@/lib/og';

export const contentType = 'image/png';

export default function Image() {
  return createOgImage({
    kicker: 'Writing Platforms',
    title: 'Best Freelance Writing Platforms',
    subtitle: 'Where writers earn real money.',
  });
}
