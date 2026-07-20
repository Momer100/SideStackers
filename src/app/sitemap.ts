import type { MetadataRoute } from 'next';
import { getPublishedPosts } from '@/lib/blog';
import { rates } from '@/data/rates';
import { vaGeoLocations } from '@/data/va-geo';

const baseUrl = 'https://www.sidestackers.com';

const staticRoutes = [
  { path: '', changeFrequency: 'weekly', priority: 1 },
  { path: '/products', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/1k-playbook', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/tools', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/rates', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/freelance-rate-calculator', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/income-tracker-calculator', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/invoice-generator', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms-of-service', changeFrequency: 'yearly', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticLastModified = new Date();
  const staticEntries = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    changeFrequency: route.changeFrequency as MetadataRoute.Sitemap[number]['changeFrequency'],
    priority: route.priority,
    lastModified: staticLastModified,
  }));


  const rateEntries = rates.map((rate) => ({
    url: `${baseUrl}/rates/${rate.slug}`,
    lastModified: staticLastModified,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  // VA geo pages under /rates/virtual-assistant/[location] — sourced from the
  // same list the route and submission scripts use (src/data/va-geo.ts).
  const vaGeoEntries = vaGeoLocations.map((location) => ({
    url: `${baseUrl}/rates/virtual-assistant/${location}`,
    lastModified: staticLastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const blogEntries = getPublishedPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt || staticLastModified),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...rateEntries, ...vaGeoEntries, ...blogEntries];
}
