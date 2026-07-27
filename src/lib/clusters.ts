// Central topical-cluster map — the single source of truth for the site's
// internal-linking "web". Each published blog post belongs to at most ONE
// cluster (tight SEO silos). The cluster block, breadcrumb trail, "Keep
// Reading" de-duplication, and footer topic links are all derived from here.
//
// To wire a FUTURE post into the whole internal-linking network, add its slug
// to the relevant cluster's `slugs` array below — nothing else is required.
// Everything renders through PostShell automatically. Posts not listed in any
// cluster (singletons) still get a fallback breadcrumb + Keep Reading.

import { DollarSign, Server, Mail, Briefcase, Palette, PenLine, FileSignature, TrendingUp, KanbanSquare, type LucideIcon } from 'lucide-react';
import { getPublishedPosts, blogPosts, type BlogPost } from '@/lib/blog';

export interface Cluster {
  /** Stable id. */
  id: string;
  /** Short human label — used in breadcrumbs, the cluster heading, and the footer. */
  label: string;
  /** Icon for the cluster block heading. */
  icon: LucideIcon;
  /** Hub/pillar page for the silo. `href` may be a post (/blog/...) or a hub route (/rates, /1k-playbook). */
  pillar: { href: string; title: string };
  /** Member post slugs, in reading order (drives the "Next:" chain). */
  slugs: string[];
}

export const CLUSTERS: Cluster[] = [
  {
    id: 'rates-pricing',
    label: 'Freelance Rates',
    icon: DollarSign,
    pillar: { href: '/rates', title: 'All Freelance Rate Guides & Calculators' },
    slugs: [
      'freelance-rate-calculator-post',
      'web-developer-rates',
      'graphic-design-rates',
      'ux-designer-rates',
      'copywriter-rates',
      'seo-specialist-rates',
      'social-media-manager-rates',
      'virtual-assistant-rates',
      'photographer-rates',
      'video-editing-rates',
    ],
  },
  {
    id: 'web-hosting',
    label: 'Web Hosting',
    icon: Server,
    pillar: { href: '/blog/hostinger-review', title: 'Hostinger Review 2026: Is It Good?' },
    slugs: [
      'best-web-hosting-for-beginners',
      'hostinger-review',
      'hostinger-vs-namecheap',
      'hostinger-vs-siteground',
      'hostinger-vs-hostgator',
      'hostinger-vs-bluehost',
      'hostinger-vs-godaddy',
      'hostinger-coupon',
    ],
  },
  {
    id: 'email-newsletters',
    label: 'Email & Newsletters',
    icon: Mail,
    pillar: { href: '/blog/beehiiv-review', title: 'Beehiiv Review 2026 (Real Creator Data)' },
    slugs: [
      'beehiiv-review',
      'beehiiv-newsletter',
      'beehiiv-vs-substack',
      'substack-alternatives',
      'beehiiv-alternatives',
      'convertkit-alternatives',
      'mailchimp-alternatives',
      'best-email-marketing-examples',
    ],
  },
  {
    id: 'freelance-platforms',
    label: 'Freelance Platforms',
    icon: Briefcase,
    pillar: { href: '/blog/upwork-fiverr-freelancer-comparison', title: 'Upwork vs Fiverr vs Freelancer' },
    slugs: [
      'upwork-fiverr-freelancer-comparison',
      'best-freelance-writing-platforms',
    ],
  },
  {
    id: 'design-tools',
    label: 'Design Tools',
    icon: Palette,
    pillar: { href: '/blog/canva-vs-adobe', title: 'Canva vs Adobe for Freelancers' },
    slugs: [
      'canva-vs-adobe',
      'free-canva-alternatives',
      'adobe-illustrator-alternatives',
      'graphic-design-portfolio-examples',
    ],
  },
  {
    id: 'copywriting',
    label: 'Copywriting',
    icon: PenLine,
    pillar: { href: '/blog/website-copywriting-examples', title: 'Website Copywriting Examples' },
    slugs: [
      'website-copywriting-examples',
      'copywriting-portfolio-examples',
    ],
  },
  {
    id: 'client-ops',
    label: 'Landing Clients',
    icon: FileSignature,
    pillar: { href: '/1k-playbook', title: 'The $1K in 30 Days Playbook' },
    // Ordered as the client-acquisition workflow (drives the "Next:" chain).
    slugs: [
      'how-to-start-freelancing-with-no-experience',
      'cold-email-templates',
      'cold-email-subject-lines',
      'freelance-proposal-template',
      'freelance-contract-template',
      'client-onboarding-checklist',
    ],
  },
  {
    id: 'make-money',
    label: 'Make Money Online',
    icon: TrendingUp,
    pillar: { href: '/blog/how-to-make-money-fast', title: 'How to Make Money Fast in 2026' },
    slugs: [
      'how-to-make-money-fast',
      'how-to-make-money-with-a-website',
      'business-directory-website-make-money',
      'remote-side-hustles',
      'secret-websites-to-make-money',
      'how-to-become-a-freelance-writer',
      'side-hustles-for-women',
      'how-to-make-money-as-a-college-student',
    ],
  },
  {
    id: 'project-management',
    label: 'Project Management',
    icon: KanbanSquare,
    pillar: { href: '/blog/jira-alternatives', title: 'Best Jira Alternatives 2026' },
    slugs: [
      'jira-alternatives',
      'basecamp-alternatives',
    ],
  },
];

const SITE_URL = 'https://www.sidestackers.com';

/** The cluster a post belongs to, or undefined for singleton posts. */
export function getClusterForSlug(slug?: string): Cluster | undefined {
  if (!slug) return undefined;
  return CLUSTERS.find((c) => c.slugs.includes(slug));
}

/**
 * Published sibling posts in a post's cluster (current excluded), in cluster
 * reading order. Empty for singletons or unknown slugs. Drafts / slugs missing
 * from the registry are filtered out automatically.
 */
export function getClusterMembers(slug?: string): BlogPost[] {
  const cluster = getClusterForSlug(slug);
  if (!cluster) return [];
  const published = getPublishedPosts();
  return cluster.slugs
    .filter((s) => s !== slug)
    .map((s) => published.find((p) => p.slug === s))
    .filter((p): p is BlogPost => Boolean(p));
}

/** The next published post after `slug` in its cluster order — the "chain" step. */
export function getNextInCluster(slug?: string): BlogPost | undefined {
  const cluster = getClusterForSlug(slug);
  if (!cluster || !slug) return undefined;
  const published = getPublishedPosts();
  const orderedPublished = cluster.slugs
    .map((s) => published.find((p) => p.slug === s))
    .filter((p): p is BlogPost => Boolean(p));
  const idx = orderedPublished.findIndex((p) => p.slug === slug);
  if (idx === -1) return undefined;
  return orderedPublished[(idx + 1) % orderedPublished.length];
}

export interface Crumb {
  name: string;
  /** Relative href for the <a>. */
  href: string;
  /** Absolute URL for BreadcrumbList schema. */
  url: string;
}

/**
 * Breadcrumb trail for a post: Home › {Cluster label → pillar} › Post.
 * Singleton posts fall back to Home › Blog › Post.
 */
export function getBreadcrumb(slug?: string, title?: string): Crumb[] {
  const post = slug ? blogPosts.find((p) => p.slug === slug) : undefined;
  const postTitle = title ?? post?.title ?? 'Article';
  const postHref = slug ? `/blog/${slug}` : '/blog';
  const cluster = getClusterForSlug(slug);

  // When the post IS its cluster's pillar, don't link the middle crumb to
  // itself (self-link + duplicate crumb) — fall back to the generic Blog crumb.
  const isPillarSelf = cluster?.pillar.href === postHref;
  const middle: Crumb = cluster && !isPillarSelf
    ? { name: cluster.label, href: cluster.pillar.href, url: `${SITE_URL}${cluster.pillar.href}` }
    : { name: 'Blog', href: '/blog', url: `${SITE_URL}/blog` };

  return [
    { name: 'Home', href: '/', url: SITE_URL },
    middle,
    { name: postTitle, href: postHref, url: `${SITE_URL}${postHref}` },
  ];
}

/** Cluster hub links for the footer (label → pillar). Kept fresh as clusters grow. */
export function clusterTopics(): { label: string; href: string }[] {
  return CLUSTERS.map((c) => ({ label: c.label, href: c.pillar.href }));
}
