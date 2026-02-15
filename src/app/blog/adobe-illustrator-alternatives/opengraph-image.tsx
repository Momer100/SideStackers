import { createOgImage } from '@/lib/og';

export const contentType = 'image/png';

export default function Image() {
    return createOgImage({
        kicker: 'Design',
        title: 'Adobe Illustrator Alternative: 7 Best Tools in 2026 (Free & Paid)',
        subtitle: 'SideStackers Blog',
    });
}
