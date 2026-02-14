import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: [
                '/api/',
                '/_next/',
                '/static/',
                '/private/',
                '/admin/',
                '/auth/',
            ],
        },
        sitemap: 'https://www.sidestackers.com/sitemap.xml',
    };
}
