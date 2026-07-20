import { rates } from '../src/data/rates';
import { getPublishedPosts } from '../src/lib/blog';
import { vaGeoLocations } from '../src/data/va-geo';

export const HOST = 'www.sidestackers.com';

const STATIC_PATHS = [
    '/',
    '/blog',
    '/tools',
    '/rates',
    '/freelance-rate-calculator',
    '/income-tracker-calculator',
    '/invoice-generator',
    '/privacy-policy',
    '/terms-of-service',
];

// Geo pages under /rates/virtual-assistant/[location] — shared with the route
// and the sitemap via src/data/va-geo.ts so the three never drift.

/**
 * Every public URL on the site: static routes, programmatic rates pages,
 * VA geo pages, and published blog posts (from the blog.ts registry, so
 * status:'draft' posts are never submitted to search engines).
 * Shared by the IndexNow submitter, Google submitter, and the
 * index-status checker so the three never drift.
 */
export function getAllSiteUrls(): string[] {
    const urls = STATIC_PATHS.map((p) => (p === '/' ? `https://${HOST}/` : `https://${HOST}${p}`));

    rates.forEach((rate) => {
        urls.push(`https://${HOST}/rates/${rate.slug}`);
    });

    vaGeoLocations.forEach((loc) => {
        urls.push(`https://${HOST}/rates/virtual-assistant/${loc}`);
    });

    getPublishedPosts().forEach((post) => {
        urls.push(`https://${HOST}/blog/${post.slug}`);
    });

    return [...new Set(urls)];
}
