import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Calculator,
  TrendingUp,
  Briefcase,
  FileText,
  Check,
  ArrowRight,
  Flame,
  Gift,
} from 'lucide-react';
import { tools } from '@/lib/tools';
import { GUMROAD_PRODUCTS, gumroadUrl } from '@/lib/promos';
import { CountdownText } from '@/components/LaunchOffer';

const { paidPlaybook, freeGuide } = GUMROAD_PRODUCTS;
const freeGuideUrl = gumroadUrl(freeGuide.baseUrl, {
  medium: 'product',
  campaign: 'products-free-guide',
});

const ogImage = 'https://www.sidestackers.com/opengraph-image';

export const metadata: Metadata = {
  title: 'Products & Tools for Freelancers',
  description:
    'Everything SideStackers makes for freelancers in one place: the $1K Playbook, free calculators, the invoice generator, and the free starter guide.',
  alternates: {
    canonical: 'https://www.sidestackers.com/products',
  },
  openGraph: {
    title: 'SideStackers Products & Tools for Freelancers',
    description:
      'The $1K Playbook, free freelance calculators, an invoice generator, and a free starter guide — all in one place.',
    url: 'https://www.sidestackers.com/products',
    siteName: 'SideStackers',
    type: 'website',
    images: [{ url: ogImage, width: 1200, height: 630, alt: 'SideStackers Products' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SideStackers Products & Tools for Freelancers',
    description:
      'The $1K Playbook, free freelance calculators, an invoice generator, and a free starter guide.',
    images: [ogImage],
  },
};

const toolIconMap = {
  calculator: <Calculator className="h-5 w-5" />,
  'trending-up': <TrendingUp className="h-5 w-5" />,
  briefcase: <Briefcase className="h-5 w-5" />,
  'file-text': <FileText className="h-5 w-5" />,
} as const;

export default function ProductsPage() {
  const freeTools = tools.filter((tool) => tool.showOnToolsPage !== false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* HERO */}
      <section className="relative px-4 pt-16 pb-10">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[520px] -translate-x-1/2 rounded-full bg-emerald-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-8 h-64 w-64 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="container relative z-10 mx-auto max-w-6xl">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 shadow-sm">
                Products
              </div>
              <h1 className="mt-6 text-4xl font-bold text-gray-900 md:text-5xl">
                Products &amp; tools for freelancers
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-gray-600">
                Everything SideStackers makes to help you price, pitch, and get paid &mdash; our
                flagship playbook plus free calculators and templates you can use today.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full border border-emerald-200/70 bg-white/80 px-3 py-1 text-xs font-semibold text-emerald-700">
                  1 paid playbook
                </span>
                <span className="rounded-full border border-emerald-200/70 bg-white/80 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {freeTools.length} free tools
                </span>
                <span className="rounded-full border border-emerald-200/70 bg-white/80 px-3 py-1 text-xs font-semibold text-emerald-700">
                  1 free guide
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/70 bg-white/85 p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Start here</p>
              <p className="mt-3 text-sm text-slate-600">
                New and need your first client? The $1K Playbook is the day-by-day system to land one in
                30 days.
              </p>
              <div className="mt-5">
                <Link href="/1k-playbook">
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                    See the $1K Playbook
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED: PAID PLAYBOOK + FREE GUIDE */}
      <section className="px-4 pb-16">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <Card className="group relative overflow-hidden border border-emerald-200/70 bg-gradient-to-br from-white via-emerald-50/50 to-sky-50/40 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="pointer-events-none absolute -top-20 right-6 h-40 w-40 rounded-full bg-white/60 blur-3xl" />
              <CardHeader className="space-y-4">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-500">
                  <Badge className="border border-emerald-200/70 bg-white/80 text-emerald-700">
                    Flagship product
                  </Badge>
                  <span>{paidPlaybook.discountLabel}</span>
                </div>
                <CardTitle className="text-2xl leading-tight md:text-3xl">
                  <Link href="/1k-playbook" className="transition-colors hover:text-emerald-600">
                    The $1K Playbook &mdash; Land Your First Client in 30 Days
                  </Link>
                </CardTitle>
                <CardDescription className="text-base text-slate-600">
                  The day-by-day system to land premium clients: word-for-word outreach scripts,
                  fill-in-the-blank proposal templates, and pricing formulas &mdash; done for you.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                  <span className="inline-flex items-center gap-1.5 motion-safe:animate-pulse">
                    <Flame className="h-4 w-4 shrink-0" /> Limited-time launch
                  </span>
                  <span>
                    &middot; ${paidPlaybook.price} now, then ${paidPlaybook.listPrice} &middot; ends in{' '}
                    <CountdownText />
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-medium text-slate-400 line-through">
                    ${paidPlaybook.listPrice}
                  </span>
                  <span className="text-3xl font-bold text-slate-900">${paidPlaybook.price}</span>
                </div>
                <Link href="/1k-playbook">
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    See the playbook
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="group relative flex flex-col overflow-hidden border border-slate-200/70 bg-white/90 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <CardHeader className="space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 shadow-sm">
                  <Gift className="h-6 w-6" />
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="border border-amber-200/70 bg-amber-50 text-amber-700">Free guide</Badge>
                </div>
                <CardTitle className="text-xl leading-tight">Your First $500 in 14 Days</CardTitle>
                <CardDescription className="text-sm leading-relaxed text-slate-600">
                  A free 3-step starter playbook to land your first paying client &mdash; no cost, instant
                  access.
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <a href={freeGuideUrl} target="_blank" rel="noopener noreferrer" className="block">
                  <Button
                    variant="outline"
                    className="w-full border-emerald-200 text-emerald-700 hover:border-emerald-300 hover:text-emerald-800"
                  >
                    Get it free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FREE TOOLS */}
      <section className="px-4 pb-20">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Free tools</h2>
            <Link href="/tools" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">
              Visit the tool stack →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {freeTools.map((tool) => (
              <Card
                key={tool.id}
                className="group relative flex flex-col overflow-hidden border border-slate-200/70 bg-white/90 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm ${tool.iconBg}`}
                    >
                      {toolIconMap[tool.icon]}
                    </div>
                    <Badge className="border border-slate-200/80 bg-white/80 text-slate-600">
                      {tool.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg leading-tight">
                    <Link href={tool.href} className="transition-colors hover:text-emerald-600">
                      {tool.title}
                    </Link>
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-slate-600">
                    {tool.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto space-y-4">
                  <ul className="space-y-2 text-sm text-slate-600">
                    {tool.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-emerald-600" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={tool.href} className="block">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full border-emerald-200 text-emerald-700 hover:border-emerald-300 hover:text-emerald-800"
                    >
                      {tool.ctaTools}
                      <ArrowRight className="ml-2 h-3 w-3" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
