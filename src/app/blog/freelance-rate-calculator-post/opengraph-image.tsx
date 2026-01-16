import { createOgImage } from '@/lib/og';

export const contentType = 'image/png';

export default function Image() {
  return createOgImage({
    kicker: 'Pricing Guide',
    title: 'Freelance Rate Calculator',
    subtitle: 'How to set rates you can live on.',
  });
}
