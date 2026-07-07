import fs from 'fs';
import path from 'path';
import { rates } from '../src/data/rates';

export const HOST = 'www.sidestackers.com';

const STATIC_PATHS = [
    '/',
    '/blog',
    '/tools',
    '/rates',
    '/freelance-rate-calculator',
    '/income-tracker-calculator',
    '/invoice-generator',
    '/freelance-work-from-home',
    '/privacy-policy',
    '/terms-of-service',
];

// Geo pages under /rates/virtual-assistant/[location]
const VA_GEO_LOCATIONS = ['new-york', 'los-angeles', 'san-francisco'];

/**
 * Every public URL on the site: static routes, programmatic rates pages,
 * VA geo pages, and blog posts (scanned from src/app/blog so it works in CI
 * without a Next.js build). Shared by the IndexNow submitter and the
 * index-status checker so the two never drift.
 */
export function getAllSiteUrls(): string[] {
    const urls = STATIC_PATHS.map((p) => (p === '/' ? `https://${HOST}/` : `https://${HOST}${p}`));

    rates.forEach((rate) => {
        urls.push(`https://${HOST}/rates/${rate.slug}`);
    });

    VA_GEO_LOCATIONS.forEach((loc) => {
        urls.push(`https://${HOST}/rates/virtual-assistant/${loc}`);
    });

    const blogDir = path.join(process.cwd(), 'src/app/blog');
    if (fs.existsSync(blogDir)) {
        fs.readdirSync(blogDir)
            .filter((f) =>
                fs.statSync(path.join(blogDir, f)).isDirectory() &&
                fs.existsSync(path.join(blogDir, f, 'page.tsx'))
            )
            .forEach((slug) => urls.push(`https://${HOST}/blog/${slug}`));
    }

    return [...new Set(urls)];
}
