// Central config for SideStackers products and promoted items.
// All Gumroad links must go through gumroadUrl() so sales are attributable
// in Gumroad analytics (utm_source/medium/campaign) instead of showing "direct".

export const GUMROAD_PRODUCTS = {
  /** "$1K in 30 Days" playbook. List $49; the 30DAYS code takes $10 off → $39. */
  paidPlaybook: {
    name: '$1K in 30 Days Playbook',
    baseUrl: 'https://momer8924.gumroad.com/l/uivyid/30DAYS',
    listPrice: 49,
    price: 39,
    discountLabel: '20% off',
  },
  /** Free "First $500 in 14 Days" guide — delivered after Kit email capture. */
  freeGuide: {
    name: 'First $500 in 14 Days (Free Guide)',
    baseUrl: 'https://momer8924.gumroad.com/l/yzvwn/WELCOME50',
  },
} as const;

export type PromoMedium = 'blog' | 'sidebar' | 'tool' | 'email-redirect';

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
    badge: 'Our Playbook',
    title: 'Make $1,000 in Your First 30 Days',
    description:
      'The day-by-day system to land premium clients: proposal templates, pricing formulas, and word-for-word scripts.',
    cta: 'Get the Playbook',
    href: GUMROAD_PRODUCTS.paidPlaybook.baseUrl,
    kind: 'gumroad',
    highlight: true,
    priceNote: '$49 → $39 · 20% off applied',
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
  // Enabled when the /invoice-generator tool page ships:
  // {
  //   id: 'invoice-generator',
  //   badge: 'Free Tool',
  //   title: 'Invoice Generator',
  //   description: 'Professional invoices in seconds. No signup, no watermark.',
  //   cta: 'Create an invoice',
  //   href: '/invoice-generator',
  //   kind: 'internal',
  // },
];
