import type { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, User, ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'SideStackers Blog: Freelance Pricing & Platform Guides',
  description: 'Discover how to calculate freelance rates, compare platforms, and build multiple income streams. Real strategies for freelancers and side hustlers.',
  keywords: ['freelance work', 'side hustles', 'multiple income streams', 'freelance rate', 'platform comparison', 'earn money online'],
  openGraph: {
    title: 'SideStackers Blog: Freelance Pricing & Platform Guides',
    description: 'Discover how to calculate freelance rates, compare platforms, and build multiple income streams.',
    url: 'https://sidestackers.com/blog',
    siteName: 'SideStackers',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SideStackers Blog: Freelance Pricing & Platform Guides',
    description: 'Discover how to calculate freelance rates, compare platforms, and build multiple income streams.',
  },
};

// Blog post metadata structure
interface BlogPostMetadata {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  slug: string;
}

// Server-side data fetching
async function getBlogPosts() {
  // In a real implementation, this would fetch from a database or CMS
  // For now, we'll return hardcoded posts
  const posts: BlogPostMetadata[] = [
    {
      title: "Best Freelance Writing Platforms 2025: Where Writers Actually Earn Money",
      excerpt: "Find the best freelance writing platforms in 2025. Compare Upwork, Fiverr, Medium, Contently, and 10+ others. Real rates, earnings potential, and how to get started.",
      category: "Finance",
      readTime: "16 min read",
      date: "Nov 17, 2025",
      author: "Momer",
      slug: "best-freelance-writing-platforms"
    },
    {
      title: "Upwork vs Fiverr vs Freelancer: Which Platform Pays the Most in 2025?",
      excerpt: "Compare Upwork, Fiverr, and Freelancer for freelancers: platform fees, payment speed, pros & cons, real earning potential. Read before you choose where to work.",
      category: "Finance",
      readTime: "14 min read",
      date: "Nov 17, 2025",
      author: "Momer",
      slug: "upwork-fiverr-freelancer-comparison"
    },
    {
      title: "Freelance Rate Calculator: What Should You REALLY Charge Clients in 2025?",
      excerpt: "Stop underpricing yourself. Use our free freelance rate calculator to determine what you should charge based on your income goals, expenses, and time. Includes real examples and pricing psychology.",
      category: "Finance",
      readTime: "12 min read",
      date: "Nov 17, 2025",
      author: "Momer",
      slug: "freelance-rate-calculator-post"
    }
  ];
  
  return posts;
}

// Blog post metadata structure
interface BlogPostMetadata {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  slug: string;
}

export default async function BlogPage() {
  const blogPosts = await getBlogPosts();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-gray-600">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-gray-900">SideStackers Blog</span>
              </div>
            </div>
          </div>
        </div>
      </header>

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
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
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
                <CardDescription className="text-sm text-gray-500">
                  {post.date}
                </CardDescription>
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