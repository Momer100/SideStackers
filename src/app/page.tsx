import type { Metadata } from 'next';
import Script from 'next/script';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, Check, Calculator, Briefcase } from 'lucide-react';
import Link from 'next/link';

const ogImage = 'https://www.sidestackers.com/opengraph-image';

export const metadata: Metadata = {
  title: 'SideStackers: Free Tools & Guides for Freelancers & Side Hustles',
  description: 'Free calculators and guides to help you earn $500-$5K/month from freelancing and side hustles. Calculate your rate, find platforms, start earning.',
  alternates: {
    canonical: 'https://www.sidestackers.com',
  },
  openGraph: {
    title: 'SideStackers: Free Freelance Tools & Guides',
    description: 'Calculate your freelance rate, compare platforms, and start building multiple income streams.',
    url: 'https://www.sidestackers.com',
    siteName: 'SideStackers',
    type: 'website',
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'SideStackers',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SideStackers: Free Freelance Tools & Guides',
    description: 'Calculate your freelance rate, compare platforms, and start building multiple income streams.',
    images: [ogImage],
  },
};

export default function SideStackers() {
  const tools = [
    {
      title: "Freelance Rate Calculator",
      description: "Set a sustainable rate using your income goal, expenses, taxes, and billable hours.",
      href: "/freelance-rate-calculator",
      cta: "Calculate my rate",
      badge: "Flagship tool",
      meta: "Free calculator",
      size: "large",
      accent: "from-emerald-50 via-white to-teal-50",
      iconBg: "bg-emerald-100 text-emerald-600",
      bullets: [
        "Rate floor in minutes",
        "Taxes + expenses included",
        "Billable-hours reality check"
      ],
      icon: <Calculator className="w-5 h-5" />
    },
    {
      title: "Income Tracker",
      description: "Keep every income stream in one view with monthly + annual rollups.",
      href: "/income-tracker-calculator",
      cta: "Track my income",
      badge: "Template",
      meta: "Spreadsheet-ready",
      size: "small",
      accent: "from-sky-50 via-white to-blue-50",
      iconBg: "bg-sky-100 text-sky-600",
      bullets: [
        "Multi-stream totals",
        "Clear monthly trends"
      ],
      icon: <TrendingUp className="w-5 h-5" />
    },
    {
      title: "Platform Comparison",
      description: "Find the best platform for your skill, pricing style, and payout speed.",
      href: "/blog/upwork-fiverr-freelancer-comparison",
      cta: "Compare platforms",
      badge: "Decision guide",
      meta: "Fast comparison",
      size: "small",
      accent: "from-amber-50 via-white to-orange-50",
      iconBg: "bg-amber-100 text-amber-700",
      bullets: [
        "Fee clarity",
        "Best-fit recommendations"
      ],
      icon: <Briefcase className="w-5 h-5" />
    }
  ];

  const latestPosts = [
    {
      title: "Beehiiv Newsletter (2026): Start, Grow & Monetize as a Freelancer",
      excerpt: "Start a Beehiiv newsletter in under an hour. A freelancer-friendly setup guide, growth plan, and realistic monetization paths.",
      category: "Finance",
      readTime: "12 min read",
      href: "/blog/beehiiv-newsletter"
    },
    {
      title: "Beehiiv vs Substack (2026): Best for Freelancers?",
      excerpt: "Compare Beehiiv vs Substack for freelancers: pricing, growth tools, monetization, and the best pick for writers, devs, and consultants.",
      category: "Finance",
      readTime: "10 min read",
      href: "/blog/beehiiv-vs-substack"
    },
    {
      title: "Best Freelance Writing Platforms: Where Writers Actually Earn Money",
      excerpt: "Find the best freelance writing platforms. Compare Upwork, Fiverr, Medium, Contently, and 10+ others. Real rates, earnings potential, and how to get started.",
      category: "Finance",
      readTime: "16 min read",
      href: "/blog/best-freelance-writing-platforms"
    },
    {
      title: "Upwork vs Fiverr vs Freelancer: Which Platform Pays the Most?",
      excerpt: "Compare Upwork, Fiverr, and Freelancer for freelancers: platform fees, payment speed, pros & cons, real earning potential. Read before you choose where to work.",
      category: "Finance",
      readTime: "14 min read",
      href: "/blog/upwork-fiverr-freelancer-comparison"
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Set your rate floor",
      description: "Pin down a sustainable hourly rate with expenses, taxes, and billable hours baked in.",
      detail: "5 min setup"
    },
    {
      number: "02",
      title: "Track every stream",
      description: "See monthly and annual totals across clients, products, and side projects.",
      detail: "Live totals"
    },
    {
      number: "03",
      title: "Choose the best platform",
      description: "Compare fees, payouts, and best-fit recommendations before you apply.",
      detail: "2 min scan"
    }
  ];

  const stats = [
    { number: "2", label: "Free calculators", detail: "Rate + income tracking" },
    { number: "4", label: "Deep guides", detail: "Platforms, pricing, growth" },
    { number: "$0", label: "Cost to start", detail: "No paywalls, no upsells" }
  ];
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden">

        {/* HERO SECTION (Above the Fold) */}
        <section className="relative py-20 px-4">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[520px] -translate-x-1/2 rounded-full bg-emerald-300/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-6 h-64 w-64 rounded-full bg-sky-300/20 blur-3xl" />
          <div className="pointer-events-none absolute -top-10 right-10 h-56 w-56 rounded-full bg-amber-200/30 blur-3xl" />
          <div className="container mx-auto max-w-6xl relative z-10">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] items-center">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Freelancer Income Stack
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 mt-6 leading-tight">
                  Build{" "}
                  <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500 bg-clip-text text-transparent">
                    Multiple Income Streams
                  </span>{" "}
                  with Freelance Work & Side Hustles
                </h1>

                <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto lg:mx-0">
                  Free calculators, guides, and strategies to help you earn $500-$5,000/month
                  from freelancing, side hustles, and passive income.
                  <Link href="/tools" className="text-emerald-600 hover:underline ml-2">
                    Use our tools →
                  </Link>
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
                  <Link href="/freelance-rate-calculator">
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-lg px-8 py-3 shadow-lg shadow-emerald-500/20">
                      Calculate Your Freelance Rate (Free)
                    </Button>
                  </Link>
                  <Link href="/blog">
                    <Button variant="outline" className="text-lg px-8 py-3 bg-white/70 border-emerald-200/80 hover:border-emerald-300">
                      Start Your Side Hustle
                    </Button>
                  </Link>
                </div>

                <div className="flex flex-wrap justify-center lg:justify-start gap-3 text-sm text-gray-600">
                  <span className="flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/70 px-4 py-2 shadow-sm">
                    <Check className="w-4 h-4 text-emerald-600" />
                    Freelancers building income streams
                  </span>
                  <span className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-4 py-2 shadow-sm">
                    <Check className="w-4 h-4 text-emerald-600" />
                    Free tools
                  </span>
                  <span className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-4 py-2 shadow-sm">
                    <Check className="w-4 h-4 text-emerald-600" />
                    Zero fluff
                  </span>
                </div>
              </div>

              <Card className="border-slate-200/70 bg-white/80 shadow-lg shadow-emerald-500/10">
                <CardHeader>
                  <CardTitle className="text-xl">Income Snapshot</CardTitle>
                  <CardDescription className="text-gray-600">
                    See your minimum sustainable rate and income mix in minutes.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-xl border border-slate-200/70 bg-slate-50/80 p-4">
                    <p className="text-xs uppercase tracking-wide text-slate-500">Start here</p>
                    <p className="text-base font-semibold text-slate-800">Set your rate floor</p>
                    <p className="text-sm text-slate-500">Income goal + expenses + tax buffer.</p>
                  </div>
                  <div className="rounded-xl border border-slate-200/70 bg-slate-50/80 p-4">
                    <p className="text-xs uppercase tracking-wide text-slate-500">Then track</p>
                    <p className="text-base font-semibold text-slate-800">Multiple income streams</p>
                    <p className="text-sm text-slate-500">See monthly and annual totals.</p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs text-emerald-700">
                    <span className="rounded-full border border-emerald-200/70 bg-white px-3 py-1">Rate calculator</span>
                    <span className="rounded-full border border-emerald-200/70 bg-white px-3 py-1">Income tracker</span>
                    <span className="rounded-full border border-emerald-200/70 bg-white px-3 py-1">Platform guide</span>
                  </div>
                  <Link href="/tools">
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                      Explore Tools
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FEATURED TOOLS SECTION */}
        <section className="relative px-4 pb-20">
          <div className="pointer-events-none absolute -top-16 right-12 h-56 w-56 rounded-full bg-emerald-200/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-8 h-64 w-64 rounded-full bg-sky-200/30 blur-3xl" />
          <div className="container mx-auto max-w-6xl relative z-10">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] items-end">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 shadow-sm">
                  Tool Stack
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  The freelancer money stack
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl">
                  Use three focused tools to price, track, and choose the right platforms without the overwhelm.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/70 bg-white/80 p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Zero fluff</p>
                <p className="mt-2 text-sm text-slate-600">
                  Start with your rate, track your income, then pick the best platform.
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-6">
              {tools.map((tool) => {
                const isLarge = tool.size === "large";

                return (
                  <Card
                    key={tool.title}
                    className={`group relative overflow-hidden border border-slate-200/70 bg-gradient-to-br ${tool.accent} shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 ${isLarge ? "lg:col-span-4 lg:row-span-2" : "lg:col-span-2"}`}
                  >
                    <div className="pointer-events-none absolute -top-24 right-6 h-40 w-40 rounded-full bg-white/40 blur-3xl" />
                    <CardHeader className="relative space-y-4">
                      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
                        <span>{tool.badge}</span>
                        <span className="text-emerald-700">{tool.meta}</span>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm ${tool.iconBg}`}>
                          {tool.icon}
                        </div>
                        <div>
                          <CardTitle className={`${isLarge ? "text-2xl md:text-3xl" : "text-xl"} mb-2`}>
                            {tool.title}
                          </CardTitle>
                          <CardDescription className={`${isLarge ? "text-base" : "text-sm"} text-slate-600`}>
                            {tool.description}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="relative space-y-5">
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
                          size={isLarge ? "lg" : "sm"}
                          variant={isLarge ? "default" : "outline"}
                          className={`w-full ${isLarge ? "bg-emerald-600 hover:bg-emerald-700" : "bg-white text-emerald-700 border-emerald-200 hover:border-emerald-300 hover:text-emerald-800"}`}
                        >
                          {tool.cta}
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* LATEST BLOG POSTS SECTION */}
        <section className="relative px-4 pb-20 bg-white">
          <div className="pointer-events-none absolute -top-24 left-12 h-60 w-60 rounded-full bg-emerald-200/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 right-10 h-64 w-64 rounded-full bg-sky-200/30 blur-3xl" />
          <div className="container mx-auto max-w-6xl relative z-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 shadow-sm">
                  Latest Guides
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4">
                  Practical strategies, no fluff
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mt-3">
                  Editorial-style walkthroughs for pricing, platforms, and growth tactics you can apply today.
                </p>
              </div>
              <Link href="/blog" className="self-start lg:self-auto">
                <Button variant="outline" className="border-emerald-200 text-emerald-700 hover:border-emerald-300">
                  Browse all guides
                </Button>
              </Link>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3 auto-rows-fr">
              {latestPosts.map((post, index) => {
                const isFeatured = index === 0;

                return (
                  <Card
                    key={post.title}
                    className={`group relative overflow-hidden border border-slate-200/70 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                      isFeatured
                        ? "lg:col-span-2 lg:row-span-2 bg-gradient-to-br from-white via-emerald-50/40 to-sky-50/50"
                        : "bg-white/90"
                    }`}
                  >
                    <div className="pointer-events-none absolute -top-16 right-6 h-32 w-32 rounded-full bg-white/60 blur-3xl" />
                    <CardHeader className="space-y-4">
                      <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-500">
                        <span className="rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 font-semibold">
                          {isFeatured ? "Featured" : "Guide"}
                        </span>
                        <span className="text-slate-500">{post.readTime}</span>
                      </div>
                      <CardTitle className={`${isFeatured ? "text-2xl md:text-3xl" : "text-xl"} leading-tight`}>
                        <Link href={post.href} className="transition-colors hover:text-emerald-600">
                          {post.title}
                        </Link>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex h-full flex-col justify-between gap-6">
                      <p className={`${isFeatured ? "text-base" : "text-sm"} text-slate-600 leading-relaxed`}>
                        {post.excerpt}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center rounded-full bg-emerald-100/80 px-3 py-1 text-xs font-semibold text-emerald-700">
                          {post.category}
                        </span>
                        <Link href={post.href} className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">
                          Read guide →
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section id="newsletter" className="px-4 pb-20">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 shadow-sm">
                  The System
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4">
                  Your income stack in three moves
                </h2>
              </div>
              <p className="text-lg text-gray-600 max-w-xl">
                Price confidently, track what you earn, then choose platforms that actually fit your goals.
              </p>
            </div>

            <div className="relative mt-12">
              <div className="pointer-events-none absolute left-10 right-10 top-10 hidden h-px bg-gradient-to-r from-transparent via-emerald-200/70 to-transparent md:block" />
              <div className="grid gap-6 md:grid-cols-3">
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className="relative rounded-2xl border border-slate-200/70 bg-white/85 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-500">
                      <span className="font-semibold text-emerald-600">Step {step.number}</span>
                      <span>{step.detail}</span>
                    </div>
                    <div className="mt-6 flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-lg font-semibold text-white shadow-md">
                        {step.number}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                        <p className="text-sm text-slate-600 mt-2">{step.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SOCIAL PROOF SECTION */}
        <section className="px-4 pb-20 bg-slate-50">
          <div className="container mx-auto max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 shadow-sm">
                  Built for real freelancers
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4">
                  Simple, focused, and honest
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mt-3">
                  No fake earnings. No upsells. Just practical tools and guides you can apply this week.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/70 bg-white/90 p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Promise</p>
                <p className="mt-3 text-sm text-slate-600">
                  We focus on pricing clarity, platform fit, and repeatable income habits.
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-slate-200/70 bg-white/90 p-6 text-left shadow-sm">
                  <div className="text-4xl font-bold text-emerald-600">
                    {stat.number}
                  </div>
                  <div className="mt-2 text-sm font-semibold uppercase tracking-[0.15em] text-slate-600">
                    {stat.label}
                  </div>
                  <p className="mt-3 text-sm text-slate-500">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EMAIL SIGNUP CTA */}
        <section className="px-4 pb-20">
          <div className="container mx-auto max-w-5xl">
            <div className="relative overflow-hidden bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500 rounded-3xl p-8 text-white shadow-xl shadow-emerald-500/20">
              <div className="pointer-events-none absolute -top-16 right-0 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-16 left-0 h-44 w-44 rounded-full bg-white/20 blur-2xl" />
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
                <div className="text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
                    Newsletter
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mt-4">
                    Get weekly income-building tips
                  </h2>
                  <p className="text-emerald-100 mt-4 text-lg">
                    Join freelancers getting strategies to earn $500-$5K/month without the fluff.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm text-emerald-50 lg:justify-start">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1">
                      <Check className="h-4 w-4" />
                      Weekly insights
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1">
                      <Check className="h-4 w-4" />
                      Free tools
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1">
                      <Check className="h-4 w-4" />
                      Unsubscribe anytime
                    </span>
                  </div>
                </div>

                <div className="flex justify-center lg:justify-end">
                  <div className="w-full max-w-[560px] rounded-2xl bg-white/10 border border-white/20 p-3 backdrop-blur-sm">
                    <Script
                      async
                      src="https://subscribe-forms.beehiiv.com/embed.js"
                      strategy="afterInteractive"
                    />
                    <iframe
                      title="SideStackers newsletter signup"
                      src="https://subscribe-forms.beehiiv.com/397a8dd5-8bcf-4a1b-aa9f-d6fb81340e93"
                      className="beehiiv-embed w-full"
                      data-test-id="beehiiv-embed"
                      frameBorder="0"
                      scrolling="no"
                      loading="lazy"
                      style={{
                        height: '291px',
                        margin: 0,
                        borderRadius: 0,
                        backgroundColor: 'transparent',
                        boxShadow: '0 0 #0000',
                        maxWidth: '100%',
                      }}
                    />
                    <Script
                      async
                      src="https://subscribe-forms.beehiiv.com/attribution.js"
                      strategy="afterInteractive"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="relative bg-slate-950 text-white py-14 px-4">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
          <div className="container mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
              <div className="space-y-4">
                <Link href="/" className="flex items-center gap-2 text-xl font-semibold">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20">
                    <img src="/sidestackers.png" alt="SideStackers" className="h-6 w-6" />
                  </span>
                  SideStackers
                </Link>
                <p className="text-sm text-slate-300 max-w-xs">
                  Free tools and honest guides to help freelancers build multiple income streams.
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-emerald-200">
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1">No fluff</span>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1">Free tools</span>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1">Weekly guides</span>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400 mb-4">Tools</h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li><Link href="/freelance-rate-calculator" className="hover:text-white">Freelance Rate Calculator</Link></li>
                  <li><Link href="/income-tracker-calculator" className="hover:text-white">Income Tracker Template</Link></li>
                  <li><Link href="/tools" className="hover:text-white">All Tools</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400 mb-4">Guides</h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li><Link href="/blog/beehiiv-newsletter" className="hover:text-white">Beehiiv Newsletter Guide</Link></li>
                  <li><Link href="/blog/best-freelance-writing-platforms" className="hover:text-white">Best Freelance Platforms</Link></li>
                  <li><Link href="/blog/upwork-fiverr-freelancer-comparison" className="hover:text-white">Platform Comparison</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400 mb-4">Company</h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li><Link href="/blog" className="hover:text-white">About SideStackers</Link></li>
                  <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
                  <li><Link href="/terms-of-service" className="hover:text-white">Terms of Service</Link></li>
                </ul>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 md:flex-row">
              <p>© {currentYear} SideStackers. All rights reserved.</p>
              <p>Built for freelancers who value clarity over hype.</p>
            </div>
          </div>
        </footer>
      </div>
  );
}
