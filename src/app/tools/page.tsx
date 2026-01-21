import type { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calculator, TrendingUp, Check } from 'lucide-react';
import Link from 'next/link';

const ogImage = 'https://www.sidestackers.com/tools/opengraph-image';

export const metadata: Metadata = {
  title: 'SideStackers Tools: Free Freelance Calculators',
  description: 'Explore free calculators to set your freelance rate and track multiple income streams. Built for freelancers and side hustlers.',
  alternates: {
    canonical: 'https://www.sidestackers.com/tools',
  },
  openGraph: {
    title: 'SideStackers Tools: Free Freelance Calculators',
    description: 'Explore free calculators to set your freelance rate and track multiple income streams.',
    url: 'https://www.sidestackers.com/tools',
    siteName: 'SideStackers',
    type: 'website',
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'SideStackers Tools',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SideStackers Tools: Free Freelance Calculators',
    description: 'Explore free calculators to set your freelance rate and track multiple income streams.',
    images: [ogImage],
  },
};

interface Tool {
  title: string;
  description: string;
  category: string;
  badge: string;
  bullets: string[];
  icon: React.ReactNode;
  href: string;
  cta: string;
  accent: string;
  iconBg: string;
  primary: boolean;
  helper?: {
    label: string;
    href: string;
  };
}

export default function ToolsPage() {
  const tools: Tool[] = [
    {
      title: "Freelance Rate Calculator",
      description: "Calculate your optimal hourly rate using income goals, expenses, taxes, and billable hours.",
      category: "Calculator",
      badge: "Flagship",
      bullets: [
        "Rate floor in minutes",
        "Taxes + expenses included",
        "Billable-hours reality check"
      ],
      icon: <Calculator className="w-6 h-6" />,
      href: "/freelance-rate-calculator",
      cta: "Open calculator",
      accent: "from-emerald-50 via-white to-teal-50",
      iconBg: "bg-emerald-100 text-emerald-700",
      primary: true,
      helper: {
        label: "Read the rate calculator guide →",
        href: "/blog/freelance-rate-calculator-post"
      }
    },
    {
      title: "Income Tracker Calculator",
      description: "Track multiple income streams, view totals, and stay on top of monthly momentum.",
      category: "Tracker",
      badge: "Template",
      bullets: [
        "Monthly + annual totals",
        "Multi-stream visibility",
        "Simple spreadsheet flow"
      ],
      icon: <TrendingUp className="w-6 h-6" />,
      href: "/income-tracker-calculator",
      cta: "Track income",
      accent: "from-sky-50 via-white to-blue-50",
      iconBg: "bg-sky-100 text-sky-700",
      primary: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden">
      <section className="relative px-4 pt-16 pb-12">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[520px] -translate-x-1/2 rounded-full bg-emerald-300/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-8 h-64 w-64 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 shadow-sm">
                Freelancer Toolkit
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6">
                Free tools to price, track, and grow
              </h1>
              <p className="text-lg text-gray-600 mt-4 max-w-2xl">
                Use our calculators to set your rate, track income streams, and get clarity before pitching clients.
                <Link href="/blog" className="text-emerald-600 hover:underline ml-2">
                  Read the guides →
                </Link>
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link href="/freelance-rate-calculator">
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    Start with the rate calculator
                  </Button>
                </Link>
                <Link href="/income-tracker-calculator">
                  <Button variant="outline" className="border-emerald-200 text-emerald-700 hover:border-emerald-300">
                    Open income tracker
                  </Button>
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/70 bg-white/80 p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Tool Snapshot</p>
              <div className="mt-4 space-y-4 text-sm text-slate-600">
                <div className="flex items-center justify-between">
                  <span>Free calculators</span>
                  <span className="font-semibold text-emerald-700">2</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Updated for 2026</span>
                  <span className="font-semibold text-emerald-700">Yes</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Built for freelancers</span>
                  <span className="font-semibold text-emerald-700">Always</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-2">
            {tools.map((tool) => (
              <Card key={tool.title} className={`group relative overflow-hidden border border-slate-200/70 bg-gradient-to-br ${tool.accent} shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}>
                <div className="pointer-events-none absolute -top-20 right-6 h-32 w-32 rounded-full bg-white/60 blur-3xl" />
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-500">
                    <Badge className="bg-white/80 text-emerald-700 border border-emerald-200/70">
                      {tool.badge}
                    </Badge>
                    <span>{tool.category}</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm ${tool.iconBg}`}>
                      {tool.icon}
                    </div>
                    <div>
                      <CardTitle className="text-2xl mb-2">{tool.title}</CardTitle>
                      <CardDescription className="text-slate-600">{tool.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ul className="space-y-2 text-sm text-slate-600">
                    {tool.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-emerald-600" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link href={tool.href} className="flex-1">
                      <Button
                        variant={tool.primary ? "default" : "outline"}
                        className={`w-full ${tool.primary ? "bg-emerald-600 hover:bg-emerald-700" : "border-emerald-200 text-emerald-700 hover:border-emerald-300"}`}
                      >
                        {tool.cta}
                      </Button>
                    </Link>
                    <Link href="/blog" className="flex-1">
                      <Button variant="ghost" className="w-full text-emerald-700 hover:text-emerald-800">
                        Explore guides
                      </Button>
                    </Link>
                  </div>
                  {tool.helper && (
                    <Link href={tool.helper.href} className="text-sm text-emerald-700 hover:text-emerald-800">
                      {tool.helper.label}
                    </Link>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto max-w-5xl">
          <div className="rounded-3xl border border-slate-200/70 bg-white/90 p-8 shadow-sm">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Keep learning</div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-3">
                  Need the full income playbook?
                </h2>
                <p className="text-slate-600 mt-3">
                  Pair the tools with step-by-step guides and weekly insights to stay consistent.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/blog" className="flex-1">
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                    Explore the blog
                  </Button>
                </Link>
                <Link href="/#newsletter" className="flex-1">
                  <Button variant="outline" className="w-full border-emerald-200 text-emerald-700 hover:border-emerald-300">
                    Get weekly tips
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
