// Central config for SideStackers products and promoted items.
// All Gumroad links must go through gumroadUrl() so sales are attributable
// in Gumroad analytics (utm_source/medium/campaign) instead of showing "direct".

export const GUMROAD_PRODUCTS = {
  /**
   * "$1K in 30 Days" playbook. Sells at $29, shown as a discount off the $49 `listPrice`.
   * Keep Gumroad's auto-applied 30DAYS offer set to $29 so checkout matches the site.
   */
  paidPlaybook: {
    name: '$1K in 30 Days Playbook',
    baseUrl: 'https://momer8924.gumroad.com/l/uivyid/30DAYS',
    /** Regular price, shown struck-through next to the current sale price. */
    listPrice: 49,
    /** Current sale price. Keep Gumroad's auto-applied 30DAYS offer set to this. */
    price: 29,
    discountLabel: 'Sale price',
  },
  /** Free "First $500 in 14 Days" guide — delivered after Kit email capture. */
  freeGuide: {
    name: 'First $500 in 14 Days (Free Guide)',
    baseUrl: 'https://momer8924.gumroad.com/l/yzvwn/WELCOME50',
  },
} as const;

/**
 * Dormant launch machinery. The limited-time launch has ended and no countdown is rendered anymore,
 * but this fixed timestamp + helper (and the LaunchOffer component) are kept so a future relaunch is
 * a one-line change: set a future date here, re-add the LaunchOffer bar/banners, and set Gumroad's
 * 30DAYS offer to expire on it.
 */
export const LAUNCH_ENDS_AT = new Date('2026-07-27T23:59:00-04:00').getTime();

/** True while a launch price is live (unused while no launch is running). */
export const isLaunchActive = (): boolean => Date.now() < LAUNCH_ENDS_AT;

export type PromoMedium = 'blog' | 'sidebar' | 'tool' | 'product' | 'email-redirect';

/** Turn a pathname like "/blog/web-developer-rates" into "blog-web-developer-rates". */
const toCampaign = (pathname: string): string =>
  pathname.replace(/^\/+|\/+$/g, '').replace(/\//g, '-') || 'home';

export function gumroadUrl(
  baseUrl: string,
  opts: { medium: PromoMedium; campaign?: string }
): string {
  const url = new URL(baseUrl);
  url.searchParams.set('utm_source', 'sidestackers');
  url.searchParams.set('utm_medium', opts.medium);
  if (opts.campaign) {
    url.searchParams.set('utm_campaign', toCampaign(opts.campaign));
  }
  return url.toString();
}

export interface PromotedItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  cta: string;
  /** Internal path, anchor, or Gumroad base URL (UTMs appended at render for kind: 'gumroad'). */
  href: string;
  kind: 'gumroad' | 'internal' | 'anchor';
  /** Highlighted (dark) card in the sidebar. */
  highlight?: boolean;
  priceNote?: string;
}

/**
 * Items shown in the blog post sidebar (PostSidebar). Add future products,
 * tools, or external businesses here — the sidebar renders this list as-is.
 */
export const promotedItems: PromotedItem[] = [
  {
    id: '1k-playbook',
    badge: 'Flagship',
    title: 'Make $1,000 in Your First 30 Days',
    description:
      'The day-by-day system to land premium clients: proposal templates, pricing formulas, and word-for-word scripts.',
    cta: 'Get the Playbook',
    href: '/1k-playbook',
    kind: 'internal',
    highlight: true,
    priceNote: 'Now $29 · was $49',
  },
  {
    id: 'free-guide',
    badge: 'Free Guide',
    title: 'Your First $500 in 14 Days',
    description: 'The free 3-step playbook to land your first paying client.',
    cta: 'Get it free',
    href: '#free-guide',
    kind: 'anchor',
  },
  {
    id: 'rate-calculator',
    badge: 'Free Tool',
    title: 'Freelance Rate Calculator',
    description: 'Find your sustainable hourly rate with taxes and expenses baked in.',
    cta: 'Calculate my rate',
    href: '/freelance-rate-calculator',
    kind: 'internal',
  },
  {
    id: 'invoice-generator',
    badge: 'Free Tool',
    title: 'Invoice Generator',
    description: 'Professional invoices in seconds. No signup, no watermark.',
    cta: 'Create an invoice',
    href: '/invoice-generator',
    kind: 'internal',
  },
];
