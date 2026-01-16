import { createOgImage } from '@/lib/og';

export const contentType = 'image/png';

export default function Image() {
  return createOgImage({
    kicker: 'Newsletter Platforms',
    title: 'Beehiiv vs Substack',
    subtitle: 'Which is better for freelancers?',
  });
}
