import { createOgImage } from '@/lib/og';

export const contentType = 'image/png';

export default function Image() {
    return createOgImage({
        kicker: 'SaaS',
        title: 'SaaS Marketing Strategies (2026): Boost Growth with Data-Driven Tactics',
        subtitle: 'SideStackers Blog',
    });
}
