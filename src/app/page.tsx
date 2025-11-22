'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, DollarSign, Users, Check, Calculator, BarChart3, Briefcase } from 'lucide-react';
import Link from 'next/link';
import Head from 'next/head';

export default function SideStackers() {
  const tools = [
    {
      title: "Freelance Rate Calculator",
      description: "Discover what you should REALLY charge clients based on your goals, expenses, and time",
      href: "/freelance-rate-calculator",
      icon: <Calculator className="w-5 h-5" />
    },
    {
      title: "Income Tracker",
      description: "Track multiple income streams in one place (free spreadsheet template)",
      href: "/income-tracker-calculator",
      icon: <TrendingUp className="w-5 h-5" />
    },
    {
      title: "Platform Comparison",
      description: "Find the best freelance platforms for your skills (Upwork, Fiverr, Toptal compared)",
      href: "/blog/find-freelance-work-from-home",
      icon: <Briefcase className="w-5 h-5" />
    }
  ];

  const latestPosts = [
    {
      title: "Best Freelance Writing Platforms 2025: Where Writers Actually Earn Money",
      excerpt: "Find the best freelance writing platforms in 2025. Compare Upwork, Fiverr, Medium, Contently, and 10+ others. Real rates, earnings potential, and how to get started.",
      category: "Finance",
      readTime: "16 min read",
      date: "Nov 17, 2025",
      href: "/blog/best-freelance-writing-platforms"
    },
    {
      title: "Upwork vs Fiverr vs Freelancer: Which Platform Pays the Most in 2025?",
      excerpt: "Compare Upwork, Fiverr, and Freelancer for freelancers: platform fees, payment speed, pros & cons, real earning potential. Read before you choose where to work.",
      category: "Finance",
      readTime: "14 min read",
      date: "Nov 17, 2025",
      href: "/blog/upwork-fiverr-freelancer-comparison"
    },
    {
      title: "Freelance Rate Calculator: What Should You REALLY Charge Clients in 2025?",
      excerpt: "Stop underpricing yourself. Use our free freelance rate calculator to determine what you should charge based on your income goals, expenses, and time. Includes real examples and pricing psychology.",
      category: "Finance",
      readTime: "12 min read",
      date: "Nov 17, 2025",
      href: "/blog/freelance-rate-calculator-post"
    }
  ];

  const steps = [
    {
      number: "1",
      title: "Calculate Your Rate",
      description: "Use our free calculator to discover what you should charge (most freelancers underprice by 40-60%)"
    },
    {
      number: "2",
      title: "Find the Right Platform",
      description: "Compare Upwork, Fiverr, Toptal, and 15+ platforms to find where YOU should work"
    },
    {
      number: "3",
      title: "Start Earning",
      description: "Follow our guides to land your first client within 2 weeks and build multiple income streams"
    }
  ];

  const stats = [
    { number: "1,000+", label: "Freelancers" },
    { number: "3", label: "Free Tools" },
    { number: "$67", label: "Avg. Calculated Rate" }
  ];

  return (
    <>
      <Head>
        <title>SideStackers: Free Tools & Guides for Freelancers & Side Hustles</title>
        <meta name="description" content="Free calculators and guides to help you earn $500-$5K/month from freelancing and side hustles. Calculate your rate, find platforms, start earning." />
        <meta property="og:title" content="SideStackers: Free Freelance Tools & Guides" />
        <meta property="og:description" content="Calculate your freelance rate, compare platforms, and start building multiple income streams." />
        <meta property="og:url" content="https://sidestackers.com" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "SideStackers",
            "url": "https://sidestackers.com",
            "description": "Free tools and guides for freelancers and side hustlers",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://sidestackers.com/search?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          })}
        </script>
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        {/* Header */}
        <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <img src="/sidestackers.png" alt="SideStackers" className="w-8 h-8 rounded-lg" />
                <h1 className="text-2xl font-bold text-gray-900">SideStackers</h1>
              </div>
              <nav className="hidden md:flex items-center space-x-6">
                <Link href="/blog">
                  <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
                    Blog
                  </Button>
                </Link>
                <Link href="/tools">
                  <Button variant="ghost" className="text-emerald-600 hover:text-emerald-700">
                    Tools
                  </Button>
                </Link>
              </nav>
            </div>
          </div>
        </header>

        {/* HERO SECTION (Above the Fold) */}
        <section className="py-16 px-4">
          <div className="container mx-auto text-center max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Build Multiple Income Streams with Freelance Work & Side Hustles
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Free calculators, guides, and strategies to help you earn $500-$5,000/month
              from freelancing, side hustles, and passive income in 2025.
              <Link href="/tools" className="text-emerald-600 hover:underline ml-2">
                Use our tools →
              </Link>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link href="/freelance-rate-calculator">
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-lg px-8 py-3">
                  Calculate Your Freelance Rate (Free)
                </Button>
              </Link>
              <Link href="/blog/find-freelance-work-from-home">
                <Button variant="outline" className="text-lg px-8 py-3">
                  Start Your Side Hustle
                </Button>
              </Link>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
              <span className="flex items-center"><Check className="w-4 h-4 mr-2 text-emerald-600" /> 1,000+ Freelancers</span>
              <span className="flex items-center"><Check className="w-4 h-4 mr-2 text-emerald-600" /> Free Tools</span>
              <span className="flex items-center"><Check className="w-4 h-4 mr-2 text-emerald-600" /> Zero Fluff</span>
            </div>
          </div>
        </section>

        {/* FEATURED TOOLS SECTION */}
        <section className="px-4 pb-16">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Free Tools to Start Earning
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Calculate what you should charge, track income, and find the best platforms
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {tools.map((tool, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 mb-4">
                      {tool.icon}
                    </div>
                    <CardTitle className="text-xl mb-2">
                      {tool.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      {tool.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href={tool.href}>
                      <Button variant="outline" className="w-full">
                        Calculate My Rate →
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* LATEST BLOG POSTS SECTION */}
        <section className="px-4 pb-16 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Latest Guides & Strategies
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Real strategies for building multiple income streams (no fluff, no false income claims)
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestPosts.map((post, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                        {post.category}
                      </span>
                      <span className="text-sm text-gray-500">
                        {post.readTime}
                      </span>
                    </div>
                    <CardTitle className="text-lg leading-tight mb-2">
                      <Link href={post.href} className="hover:text-emerald-600">
                        {post.title}
                      </Link>
                    </CardTitle>
                    <CardDescription className="text-sm text-gray-500">
                      {post.date}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                      {post.excerpt}
                    </p>
                    <Link href={post.href}>
                      <Button variant="outline" size="sm" className="w-full">
                        Read Guide →
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link href="/blog">
                <Button variant="ghost" className="text-emerald-600 hover:text-emerald-700">
                  View All Guides →
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section className="px-4 pb-16">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                How SideStackers Helps You Build Income
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {steps.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold text-xl mx-auto mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SOCIAL PROOF SECTION */}
        <section className="px-4 pb-16 bg-gray-50">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Join 1,000+ Freelancers Building Income
              </h2>
            </div>

            <div className="bg-white rounded-lg p-8 mb-12">
              <blockquote className="text-center">
                <p className="text-xl text-gray-700 mb-4 italic">
                  "Used the calculator, raised my rates 30%, clients accepted without hesitation"
                </p>
                <cite className="text-gray-600">— Sarah M., Freelance Designer</cite>
              </blockquote>
            </div>

            <div className="grid md:grid-cols-3 gap-8 text-center">
              {stats.map((stat, index) => (
                <div key={index} className="p-6">
                  <div className="text-4xl font-bold text-emerald-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EMAIL SIGNUP CTA */}
        <section className="px-4 pb-16">
          <div className="container mx-auto max-w-2xl">
            <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-8 text-center text-white">
              <h2 className="text-3xl font-bold mb-4">
                Get Weekly Income-Building Tips (No Fluff)
              </h2>
              <p className="text-emerald-100 mb-6 text-lg">
                Join 1,000+ freelancers getting strategies to earn $500-$5K/month
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                />
                <Button className="bg-white text-emerald-600 hover:bg-gray-100 px-6 py-3">
                  Get Free Tips
                </Button>
              </div>
              
              <p className="text-emerald-100 text-sm mt-4">
                ✓ No spam. Unsubscribe anytime. We respect your privacy.
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-gray-900 text-white py-12 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <h4 className="text-lg font-bold mb-4">Free Tools</h4>
                <ul className="space-y-2">
                  <li><Link href="/freelance-rate-calculator" className="text-gray-300 hover:text-white">Freelance Rate Calculator</Link></li>
                  <li><Link href="/income-tracker-calculator" className="text-gray-300 hover:text-white">Income Tracker Template</Link></li>
                  <li><Link href="/blog/find-freelance-work-from-home" className="text-gray-300 hover:text-white">Platform Comparison</Link></li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-bold mb-4">Popular Guides</h4>
                <ul className="space-y-2">
                  <li><Link href="/blog/beehiiv-creator-earnings" className="text-gray-300 hover:text-white">Best Freelance Platforms 2025</Link></li>
                  <li><Link href="/blog/find-freelance-work-from-home" className="text-gray-300 hover:text-white">How to Find Freelance Work</Link></li>
                  <li><Link href="/freelance-rate-calculator" className="text-gray-300 hover:text-white">Freelance Pricing Guide</Link></li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-bold mb-4">About</h4>
                <ul className="space-y-2">
                  <li><Link href="/blog" className="text-gray-300 hover:text-white">About SideStackers</Link></li>
                  <li><Link href="#" className="text-gray-300 hover:text-white">Privacy Policy</Link></li>
                  <li><Link href="#" className="text-gray-300 hover:text-white">Terms of Service</Link></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
              <p>© 2025 SideStackers. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}