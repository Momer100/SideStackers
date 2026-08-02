export interface ToolDefinition {
  id: string;
  title: string;
  description: string;
  href: string;
  category: string;
  badge: string;
  bullets: string[];
  ctaHome: string;
  ctaTools: string;
  accent: string;
  icon: 'calculator' | 'trending-up' | 'briefcase' | 'file-text';
  iconBg: string;
  meta?: string;
  size?: 'large' | 'small';
  primary?: boolean;
  showOnToolsPage?: boolean;
  helper?: {
    label: string;
    href: string;
  };
}

export const tools: ToolDefinition[] = [
  {
    id: 'freelance-rate-calculator',
    title: 'Freelance Rate Calculator',
    description: 'Set a sustainable rate using your income goal, expenses, taxes, and billable hours.',
    href: '/freelance-rate-calculator',
    category: 'Calculator',
    badge: 'Flagship tool',
    bullets: [
      'Rate floor in minutes',
      'Taxes + expenses included',
      'Billable-hours reality check',
    ],
    ctaHome: 'Calculate my rate',
    ctaTools: 'Open calculator',
    meta: 'Free calculator',
    accent: 'from-emerald-50 via-white to-teal-50',
    icon: 'calculator',
    iconBg: 'bg-emerald-100 text-emerald-600',
    size: 'large',
    primary: true,
    showOnToolsPage: true,
  },
  {
    id: 'income-tracker-calculator',
    title: 'Income Tracker',
    description: 'Keep every income stream in one view with monthly + annual rollups.',
    href: '/income-tracker-calculator',
    category: 'Tracker',
    badge: 'Template',
    bullets: [
      'Multi-stream totals',
      'Clear monthly trends',
      'Simple spreadsheet flow',
    ],
    ctaHome: 'Track my income',
    ctaTools: 'Track income',
    meta: 'Spreadsheet-ready',
    accent: 'from-sky-50 via-white to-blue-50',
    icon: 'trending-up',
    iconBg: 'bg-sky-100 text-sky-600',
    size: 'small',
    showOnToolsPage: true,
  },
  {
    id: 'invoice-generator',
    title: 'Invoice Generator',
    description: 'Create a professional PDF invoice in 60 seconds. No signup, no watermark.',
    href: '/invoice-generator',
    category: 'Generator',
    badge: 'Free tool',
    bullets: [
      'Instant PDF download',
      'Live invoice preview',
      'Tax, discounts, 6 currencies',
    ],
    ctaHome: 'Create an invoice',
    ctaTools: 'Open generator',
    meta: 'No signup',
    accent: 'from-violet-50 via-white to-purple-50',
    icon: 'file-text',
    iconBg: 'bg-violet-100 text-violet-600',
    size: 'small',
    showOnToolsPage: true,
  },
];
