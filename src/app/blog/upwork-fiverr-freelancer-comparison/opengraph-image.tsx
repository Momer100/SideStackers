import { createOgImage } from '@/lib/og';

export const contentType = 'image/png';

export default function Image() {
  return createOgImage({
    kicker: 'Platform Comparison',
    title: 'Upwork vs Fiverr vs Freelancer',
    subtitle: 'Fees, payout speed, and earning potential side-by-side.',
  });
}
