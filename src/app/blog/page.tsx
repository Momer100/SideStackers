import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { getPublishedPosts } from '@/lib/blog';

const ogImage = 'https://www.sidestackers.com/blog/opengraph-image';

export const metadata: Metadata = {
  title: 'SideStackers Blog: Freelance Pricing & Platform Guides',
  description: 'Discover how to calculate freelance rates, compare platforms, and build multiple income streams. Real strategies for freelancers and side hustlers.',
  keywords: ['freelance work', 'side hustles', 'multiple income streams', 'freelance rate', 'platform comparison', 'earn money online'],
  alternates: {
    canonical: 'https://www.sidestackers.com/blog',
  },
  openGraph: {
    title: 'SideStackers Blog: Freelance Pricing & Platform Guides',
    description: 'Discover how to calculate freelance rates, compare platforms, and build multiple income streams.',
    url: 'https://www.sidestackers.com/blog',
    siteName: 'SideStackers',
    type: 'website',
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'SideStackers Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SideStackers Blog: Freelance Pricing & Platform Guides',
    description: 'Discover how to calculate freelance rates, compare platforms, and build multiple income streams.',
    images: [ogImage],
  },
};

export default function BlogPage() {
  const sortedPosts = [...getPublishedPosts()].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  const [featured] = sortedPosts;
  const categories = Array.from(new Set(sortedPosts.map((post) => post.category)));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <section className="relative px-4 pt-16 pb-10">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[520px] -translate-x-1/2 rounded-full bg-emerald-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-8 h-64 w-64 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 shadow-sm">
                SideStackers Blog
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6">
                Pricing, platforms, and income strategy
              </h1>
              <p className="text-lg text-gray-600 mt-4 max-w-2xl">
                Short, tactical guides to help you price confidently, pick the right platform, and build income streams.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <span
                    key={category}
                    className="rounded-full border border-emerald-200/70 bg-white/80 px-3 py-1 text-xs font-semibold text-emerald-700"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/70 bg-white/85 p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Start here</p>
              <p className="mt-3 text-sm text-slate-600">
                New to freelancing? Start with the rate calculator, then use the platform comparison guide.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <Link href="/freelance-rate-calculator">
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                    Open the rate calculator
                  </Button>
                </Link>
                <Link href="/blog/upwork-fiverr-freelancer-comparison">
                  <Button variant="outline" className="w-full border-emerald-200 text-emerald-700 hover:border-emerald-300">
                    Compare platforms
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {featured && (
        <section className="px-4 pb-16">
          <div className="container mx-auto max-w-6xl">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              <Card className="group relative overflow-hidden border border-slate-200/70 bg-gradient-to-br from-white via-emerald-50/40 to-sky-50/40 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="pointer-events-none absolute -top-20 right-6 h-40 w-40 rounded-full bg-white/60 blur-3xl" />
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-500">
                    <Badge className="bg-white/80 text-emerald-700 border border-emerald-200/70">
                      Featured
                    </Badge>
                    <span>{featured.readTime}</span>
                  </div>
                  <CardTitle className="text-2xl md:text-3xl leading-tight">
                    <Link href={`/blog/${featured.slug}`} className="transition-colors hover:text-emerald-600">
                      {featured.title}
                    </Link>
                  </CardTitle>
                  <CardDescription className="text-base text-slate-600">
                    {featured.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full bg-emerald-100/80 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {featured.category}
                  </span>
                  <Link href={`/blog/${featured.slug}`} className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">
                    Read featured guide →
                  </Link>
                </CardContent>
              </Card>

              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-200/70 bg-white/90 p-6 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Toolkit</p>
                  <h3 className="text-lg font-semibold text-slate-900 mt-3">
                    Price, pitch, and pick the right platform
                  </h3>
                  <p className="text-sm text-slate-600 mt-2">
                    Follow the guides in order to avoid underpricing and platform mismatch.
                  </p>
                  <Link href="/tools" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 mt-4 inline-block">
                    Explore the tool stack →
                  </Link>
                </div>
                <div className="rounded-2xl border border-slate-200/70 bg-white/90 p-6 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Newsletter</p>
                  <p className="text-sm text-slate-600 mt-2">
                    Get the weekly playbook: pricing tactics, platform moves, and income systems.
                  </p>
                  <Link href="/#newsletter" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 mt-4 inline-block">
                    Join weekly updates →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="px-4 pb-20">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">All guides</h2>
            <Link href="/tools" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">
              Visit the tool stack →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedPosts.map((post) => (
              <Card key={post.slug} className="group relative overflow-hidden border border-slate-200/70 bg-white/90 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge
                      variant={post.category === 'Finance' ? 'default' : 'secondary'}
                      className={post.category === 'Finance' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'}
                    >
                      {post.category}
                    </Badge>
                    <div className="flex items-center text-xs text-gray-500">
                      <Clock className="w-3 h-3 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  <CardTitle className="text-lg leading-tight">
                    <Link href={`/blog/${post.slug}`} className="hover:text-emerald-600">
                      {post.title}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                  {post.slug === "best-freelance-writing-platforms" && (
                    <Link href="/blog/freelance-rate-calculator-post" className="text-sm text-emerald-700 hover:text-emerald-800">
                      Related: How to calculate your freelance rate →
                    </Link>
                  )}
                  {post.slug === "upwork-fiverr-freelancer-comparison" && (
                    <Link href="/blog/best-freelance-writing-platforms" className="text-sm text-emerald-700 hover:text-emerald-800">
                      Related: Best freelance writing platforms →
                    </Link>
                  )}
                  {post.slug === "freelance-rate-calculator-post" && (
                    <Link href="/freelance-rate-calculator" className="text-sm text-emerald-700 hover:text-emerald-800">
                      Use our calculator tool →
                    </Link>
                  )}
                  {post.slug === "beehiiv-vs-substack" && (
                    <Link href="/blog/freelance-rate-calculator-post" className="text-sm text-emerald-700 hover:text-emerald-800">
                      Related: How to price your freelance work →
                    </Link>
                  )}
                  {post.slug === "beehiiv-newsletter" && (
                    <Link href="/blog/beehiiv-vs-substack" className="text-sm text-emerald-700 hover:text-emerald-800">
                      Related: Beehiiv vs Substack →
                    </Link>
                  )}
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="outline" size="sm" className="w-full border-emerald-200 text-emerald-700 hover:border-emerald-300">
                      Read guide
                      <ArrowRight className="w-3 h-3 ml-2" />
                    </Button>
                  </Link>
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
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Stay updated</div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-3">
                  Get the weekly freelancer playbook
                </h2>
                <p className="text-slate-600 mt-3">
                  Pricing tactics, platform insights, and repeatable growth systems delivered weekly.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/#newsletter" className="flex-1">
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                    Join the newsletter
                  </Button>
                </Link>
                <Link href="/tools" className="flex-1">
                  <Button variant="outline" className="w-full border-emerald-200 text-emerald-700 hover:border-emerald-300">
                    Browse tools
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
