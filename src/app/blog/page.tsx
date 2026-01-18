import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { blogPosts } from '@/lib/blog';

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
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">

      {/* Blog Content */}
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Blog
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Insights on finance, SaaS, and tools for side hustlers and stackers
          </p>
        </div>

        {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, index) => (
              <Card key={index} className="group relative overflow-hidden border border-slate-200/70 bg-white/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge 
                    variant={post.category === 'Finance' ? 'default' : 'secondary'}
                    className={post.category === 'Finance' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}
                  >
                    {post.category}
                  </Badge>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="w-3 h-3 mr-1" />
                    {post.readTime}
                  </div>
                </div>
                <CardTitle className="text-lg leading-tight">
                  {post.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {post.excerpt}
                </p>
                {post.slug === "best-freelance-writing-platforms" && (
                  <div className="text-sm mb-3">
                    <Link href="/blog/freelance-rate-calculator-post" className="text-blue-600 hover:underline">
                      Related: How to calculate your freelance rate →
                    </Link>
                  </div>
                )}
                {post.slug === "upwork-fiverr-freelancer-comparison" && (
                  <div className="text-sm mb-3">
                    <Link href="/blog/best-freelance-writing-platforms" className="text-blue-600 hover:underline">
                      Related: Best freelance writing platforms →
                    </Link>
                  </div>
                )}
                {post.slug === "freelance-rate-calculator-post" && (
                  <div className="text-sm mb-3">
                    <Link href="/freelance-rate-calculator" className="text-blue-600 hover:underline">
                      Use our calculator tool →
                    </Link>
                  </div>
                )}
                {post.slug === "beehiiv-vs-substack" && (
                  <div className="text-sm mb-3">
                    <Link href="/blog/freelance-rate-calculator-post" className="text-blue-600 hover:underline">
                      Related: How to price your freelance work →
                    </Link>
                  </div>
                )}
                {post.slug === "beehiiv-newsletter" && (
                  <div className="text-sm mb-3">
                    <Link href="/blog/beehiiv-vs-substack" className="text-blue-600 hover:underline">
                      Related: Beehiiv vs Substack →
                    </Link>
                  </div>
                )}
                <Link href={`/blog/${post.slug}`}>
                  <Button variant="outline" size="sm" className="w-full">
                    Read Post
                    <ArrowRight className="w-3 h-3 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More Section */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            More posts coming soon! Subscribe to stay updated.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Button className="bg-blue-600 hover:bg-blue-700">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
