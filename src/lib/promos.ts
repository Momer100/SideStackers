// Central config for SideStackers products and promoted items.
// All Gumroad links must go through gumroadUrl() so sales are attributable
// in Gumroad analytics (utm_source/medium/campaign) instead of showing "direct".

export const GUMROAD_PRODUCTS = {
  /**
   * "$1K in 30 Days" playbook. Limited-time launch price $19 until LAUNCH_ENDS_AT, then it
   * returns to the $49 `listPrice`. Set Gumroad's auto-applied 30DAYS offer to $19 and set it to
   * EXPIRE on LAUNCH_ENDS_AT (Gumroad offer codes support an end date) so checkout auto-reverts to
   * $49 exactly when the site does.
   */
  paidPlaybook: {
    name: '$1K in 30 Days Playbook',
    baseUrl: 'https://momer8924.gumroad.com/l/uivyid/30DAYS',
    /** Post-launch price, shown struck-through while the launch offer is live. */
    listPrice: 49,
    /** Current launch price. Keep Gumroad's auto-applied 30DAYS offer set to this. */
    price: 19,
    discountLabel: 'Launch price',
  },
  /** Free "First $500 in 14 Days" guide — delivered after Kit email capture. */
  freeGuide: {
    name: 'First $500 in 14 Days (Free Guide)',
    baseUrl: 'https://momer8924.gumroad.com/l/yzvwn/WELCOME50',
  },
} as const;

/**
 * When the $19 launch price ends and the playbook returns to $49. ONE fixed timestamp drives every
 * countdown across the site. Change this date AND set Gumroad's 30DAYS offer to expire on it so
 * checkout matches the page automatically.
 */
export const LAUNCH_ENDS_AT = new Date('2026-07-27T23:59:00-04:00').getTime();

/** True while the launch price is still live. */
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
  /** Render with the urgent LaunchOffer treatment (red badge + live countdown) instead of a plain card. */
  urgent?: boolean;
}

/**
 * Items shown in the blog post sidebar (PostSidebar). Add future products,
 * tools, or external businesses here — the sidebar renders this list as-is.
 */
export const promotedItems: PromotedItem[] = [
  {
    id: '1k-playbook',
    badge: 'Limited-time launch',
    title: 'Make $1,000 in Your First 30 Days',
    description:
      'The day-by-day system to land premium clients: proposal templates, pricing formulas, and word-for-word scripts.',
    cta: 'Get the Playbook',
    href: '/1k-playbook',
    kind: 'internal',
    highlight: true,
    urgent: true,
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
