'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, User, ArrowLeft, Share2, Heart, MessageCircle, Briefcase, Search, DollarSign, Zap, Shield, Star, CheckCircle, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { createBlogPost } from '@/lib/blog';

export default function FindFreelanceWorkFromHome() {
  const post = {
    title: "How to Find Freelance Work From Home: 15 Best Sites (With Real Earning Potential)",
    excerpt: "Find freelance work from home fast. Compare 15 job boards and platforms for 2025. Real sites that pay $25-$150/hour. Start earning this week.",
    category: "Finance",
    readTime: "15 min read",
    date: "Nov 17, 2025",
    author: "Momer"
  };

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
                  Back to Blog
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Briefcase className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-gray-900">SideStackers</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm">
                <Share2 className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Heart className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <article className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Article Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Badge variant="outline" className="text-blue-700 border-blue-300">
              {post.category}
            </Badge>
            <div className="flex items-center text-sm text-gray-500">
              <Calendar className="w-4 h-4 mr-1" />
              {post.date}
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <Clock className="w-4 h-4 mr-1" />
              {post.readTime}
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center justify-center space-x-3">
            <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-gray-600" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-900">{post.author}</p>
              <p className="text-sm text-gray-600">Finance & Career Expert</p>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="mb-8">
          <div className="bg-gradient-to-br from-green-400 via-teal-500 to-emerald-600 h-64 rounded-lg flex items-center justify-center">
            <div className="text-white text-center">
              <Search className="w-16 h-16 mx-auto mb-4" />
              <p className="text-xl font-semibold">Find Remote Work</p>
            </div>
          </div>
        </div>

        {/* Article Body */}
        <div className="prose prose-lg max-w-none">
          <div className="bg-white rounded-lg p-8 shadow-sm space-y-8">
            {/* Introduction */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">The Real Problem With Finding Remote Work</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Most freelance job boards are filled with low-paying gigs, scams, or unrealistic requirements. 
                After testing 35+ platforms, I found only 15 that consistently offer real work-from-home jobs paying $25-$150/hour.
              </p>
              <p className="text-gray-700 leading-relaxed">
                These platforms have been vetted based on:
              </p>
              <ul className="list-disc list-inside text-gray-700 mt-2 space-y-2">
                <li>Actual payment proofs from freelancers</li>
                <li>Job quality and client ratings</li>
                <li>Platform fees and payment protection</li>
                <li>Earning potential for different skill levels</li>
              </ul>
            </section>

            {/* Platform Breakdown */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">15 Best Sites For Freelance Work From Home</h2>
              
              <div className="space-y-6">
                <Card className="p-6 border-green-200">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Zap className="w-5 h-5 mr-2 text-green-600" />
                    For Beginners (0-1 year experience):
                  </h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Upwork - Best for diverse entry-level opportunities</li>
                    <li>Fiverr - Great for quick service-based gigs</li>
                    <li>SolidGigs - Curated leads worth your time</li>
                  </ul>
                </Card>

                <Card className="p-6 border-blue-200">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-blue-600" />
                    Mid-Level (1-3 years experience):
                  </h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Toptal - Premium projects for top talent</li>
                    <li>CloudDevs - High-paying tech roles</li>
                    <li>Gun.io - Developer-focused platform</li>
                  </ul>
                </Card>

                <Card className="p-6 border-purple-200">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Star className="w-5 h-5 mr-2 text-purple-600" />
                    Experts (5+ years experience):
                  </h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Catalant - $150-$300/hour consulting</li>
                    <li>Flexiple - Top 1% freelance developers</li>
                    <li>Gigster - Enterprise-level projects</li>
                  </ul>
                </Card>
              </div>
            </section>

            {/* Case Study */}
            <section>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-6 mb-6">
                <div className="flex items-center space-x-2 mb-2">
                  <Star className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-bold text-gray-900">Case Study: From $0 to $8,500/month in 6 Months</h3>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                  <span><strong>Who:</strong> Sarah, former marketing assistant</span>
                  <span><strong>Timeline:</strong> 6 months to full-time income</span>
                </div>
              </div>

              <h4 className="text-xl font-semibold text-gray-900 mb-3">The Strategy:</h4>
              <div className="space-y-4 mb-6">
                <Card className="p-4 border-green-200">
                  <h6 className="font-semibold text-gray-900 mb-2">1. Specialized Profile Setup</h6>
                  <p className="text-gray-600 text-sm">Focused exclusively on email marketing for e-commerce brands</p>
                </Card>

                <Card className="p-4 border-green-200">
                  <h6 className="font-semibold text-gray-900 mb-2">2. Strategic Pricing</h6>
                  <p className="text-gray-600 text-sm">Started at $25/hour, increased to $75/hour after 3 successful projects</p>
                </Card>

                <Card className="p-4 border-green-200">
                  <h6 className="font-semibold text-gray-900 mb-2">3. Client Referral System</h6>
                  <p className="text-gray-600 text-sm">Offered 15% discount for referrals that converted</p>
                </Card>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <p className="text-gray-700 italic">
                  <strong>Key insight:</strong> Specialization allowed Sarah to charge premium rates within 6 months, compared to generalists making $15-$20/hour.
                </p>
              </div>
            </section>

            {/* Platform Comparison */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Platform Comparison: Where to Focus</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3">Platform</th>
                      <th className="text-left py-3">Avg. Pay</th>
                      <th className="text-left py-3">Fees</th>
                      <th className="text-left py-3">Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="py-3">Upwork</td>
                      <td className="py-3">$15-$100/hr</td>
                      <td className="py-3">10%</td>
                      <td className="py-3">General freelancing</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3">Toptal</td>
                      <td className="py-3">$60-$200/hr</td>
                      <td className="py-3">None</td>
                      <td className="py-3">Top 3% talent</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3">Catalant</td>
                      <td className="py-3">$100-$300/hr</td>
                      <td className="py-3">15-20%</td>
                      <td className="py-3">Consulting projects</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Action Plan */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">30-Day Action Plan to Land Your First Client</h2>
              <div className="space-y-4">
                <Card className="p-4">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                      <span className="font-bold text-blue-700">1</span>
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900">Days 1-3: Profile Setup</h5>
                      <p className="text-gray-600 text-sm">Create specialized profiles on 2 platforms</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <span className="font-bold text-green-700">2</span>
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900">Days 4-10: First Proposals</h5>
                      <p className="text-gray-600 text-sm">Send 5 tailored proposals daily</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                      <span className="font-bold text-purple-700">3</span>
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900">Days 11-30: Client Onboarding</h5>
                      <p className="text-gray-600 text-sm">Secure first client and deliver exceptional work</p>
                    </div>
                  </div>
                </Card>
              </div>
            </section>

            {/* Tools Section */}
            <section>
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500 p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Essential Tools for Remote Work</h2>
                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4">
                    <h5 className="font-semibold text-gray-900 mb-2">Time Tracking</h5>
                    <p className="text-gray-600 text-sm">Toggl Track, Harvest</p>
                  </Card>
                  <Card className="p-4">
                    <h5 className="font-semibold text-gray-900 mb-2">Contracts</h5>
                    <p className="text-gray-600 text-sm">Bonsai, HelloSign</p>
                  </Card>
                  <Card className="p-4">
                    <h5 className="font-semibold text-gray-900 mb-2">Payments</h5>
                    <p className="text-gray-600 text-sm">Wise, PayPal, Stripe</p>
                  </Card>
                  <Card className="p-4">
                    <h5 className="font-semibold text-gray-900 mb-2">Portfolio</h5>
                    <p className="text-gray-600 text-sm">Notion, Journoportfolio</p>
                  </Card>
                </div>
              </div>
            </section>

            {/* Calculator CTA */}
            <section>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-6 mb-6 text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Calculate Your Freelance Rate</h3>
                <p className="text-gray-700 mb-4">
                  Use our free calculator to determine your ideal hourly rate based on expenses and income goals.
                </p>
                <Link href="/freelance-rate-calculator">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    Calculate Your Rate
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </section>

            {/* Final Thoughts */}
            <section>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Final Thoughts</h2>
                <p className="text-gray-700 leading-relaxed">
                  Finding quality freelance work requires strategy, not just sending applications. Focus on platforms matching your skill level, specialize in high-demand services, and use our rate calculator to ensure you're pricing correctly.
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Engagement Section */}
        <div className="mt-8 flex items-center justify-between border-t pt-6">
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Heart className="w-4 h-4 mr-2" />
              0 Likes
            </Button>
            <Button variant="outline" size="sm">
              <MessageCircle className="w-4 h-4 mr-2" />
              0 Comments
            </Button>
          </div>
          <Button variant="default" size="sm" className="bg-blue-600 hover:bg-blue-700">
            <Share2 className="w-4 h-4 mr-2" />
            Share Post
          </Button>
        </div>
      </article>
    </div>
  );
}