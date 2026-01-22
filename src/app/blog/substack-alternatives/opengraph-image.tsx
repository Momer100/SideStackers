import { createOgImage } from '@/lib/og';

export const contentType = 'image/png';

export default function Image() {
  return createOgImage({
    kicker: 'Newsletter Platforms',
    title: 'Substack Alternatives',
    subtitle: '9 best picks for freelancers',
  });
}
