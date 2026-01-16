import { createOgImage } from '@/lib/og';

export const contentType = 'image/png';

export default function Image() {
  return createOgImage({
    kicker: 'SideStackers Blog',
    title: 'Freelance Pricing & Platform Guides',
    subtitle: 'Practical strategies for freelancers and side hustlers.',
  });
}
