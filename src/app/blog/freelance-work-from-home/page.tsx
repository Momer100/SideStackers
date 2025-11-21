'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, User, ArrowLeft, Share2, Heart, MessageCircle, TrendingUp, Home, DollarSign, Target, Users, Briefcase, Star, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { createBlogPost } from '@/lib/blog';

export default function FreelanceWorkFromHome() {
  const post = createBlogPost(
    "Freelance Work From Home: 18 Best Opportunities to Earn $500-$5,000/Month in 2025",
    "Find legitimate freelance work from home jobs in 2025. Discover 18 high-paying remote opportunities, earning potential, and how to get started today.",
    "Finance",
    "18 min read"
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Freelance Work From Home: 18 Best Opportunities to Earn $500-$5,000/Month in 2025",
    "description": "Find legitimate freelance work from home jobs in 2025. Discover 18 high-paying remote opportunities, earning potential, and how to get started today.",
    "url": "https://sidestackers.com/freelance-work-from-home",
    "author": {
      "@type": "Person",
      "name": "Momer"
    },
    "publisher": {
      "@type": "Organization",
      "name": "SideStackers"
    },
    "datePublished": "2025-11-17"
  };

  const jobs = [
    {
      title: "Software Developer / Web Developer",
      hourlyRate: "$50-$150/hour",
      earningPotential: "$2,000-$10,000+ per project",
      description: "Build websites, apps, and software solutions for clients",
      gettingStarted: "Learn React, Vue, or Full-stack development",
      platforms: ["Upwork", "Toptal", "Gun.io", "Contra"],
      timeline: "3-6 months (with learning)",
      proTip: "Specialized developers (Shopify developers, mobile app developers) earn 20-30% more. U.S.-based developers command premium rates from international clients.",
      tier: 1
    },
    {
      title: "UX/UI Designer",
      hourlyRate: "$40-$120/hour",
      earningPotential: "$1,500-$8,000 per project",
      description: "Design user interfaces and experiences for apps, websites, software",
      gettingStarted: "Learn Figma, Adobe XD, UI/UX fundamentals",
      platforms: ["Upwork", "Dribbble", "Toptal", "Behance"],
      timeline: "Create 3-5 projects to show skills",
      proTip: "Demand: Consistent growth in tech startups across Silicon Valley, New York, and Austin. U.S. businesses pay 25-50% more for U.S.-based designers.",
      tier: 1
    },
    {
      title: "Digital Marketing Manager / Consultant",
      hourlyRate: "$50-$150/hour",
      earningPotential: "$2,000-$5,000/month (retainer clients)",
      description: "Manage social media, PPC campaigns, email marketing, SEO for business clients",
      gettingStarted: "Learn social media marketing, Google Ads, Facebook Ads, email marketing",
      platforms: ["Upwork", "Contra", "Fancy Hands"],
      timeline: "Skills: Social media marketing, Google Ads, Facebook Ads, email marketing",
      proTip: "Recurring revenue: Monthly retainers, high client lifetime value, U.S. businesses have big marketing budgets.",
      tier: 2
    },
    {
      title: "Content Writer / Copywriter",
      hourlyRate: "$25-$100/hour",
      earningPotential: "$500-$5,000 per article (long-form)",
      description: "Write blog posts, website copy, email sequences, sales pages",
      gettingStarted: "Learn SEO writing, persuasive copywriting, different content types",
      platforms: ["Upwork", "ContentFly", "Scripted", "Medium Partnership Program"],
      timeline: "Write 5-10 sample pieces (offer free to build portfolio initially)",
      proTip: "High demand: Multiple income streams (articles + courses + affiliates), low barrier to entry. U.S. market: American businesses pay 25-50% more for U.S.-based writers. SaaS companies especially hire remote writers.",
      tier: 2
    },
    {
      title: "Virtual Assistant",
      hourlyRate: "$15-$50/hour",
      earningPotential: "$800-$3,000/month (ideal 20 hours/week)",
      description: "Email management, calendar organization, data entry, customer support, scheduling",
      gettingStarted: "No certifications needed",
      platforms: ["Upwork", "Belay", "Time Etc", "Virtual Assistant Jobs"],
      timeline: "First client: Post on U.S. Facebook groups, entrepreneur communities",
      proTip: "Realistic: Average VA in U.S. makes $24/hour starting out, scales to $40-60/hour.",
      tier: 3
    },
    {
      title: "Social Media Manager",
      hourlyRate: "$20-$75/hour",
      earningPotential: "$1,000-$5,000/month (retainer clients)",
      description: "Create content, manage accounts, engage with followers, run campaigns for brands",
      gettingStarted: "Learn content calendars, platform algorithms, analytics, basic copywriting",
      platforms: ["Upwork", "Socialrise", "Contra"],
      timeline: "Run your own accounts (then transition to clients)",
      proTip: "Package as monthly retainers ($1,500-$3,000/month per client) not hourly. U.S. e-commerce brands pay premium rates.",
      tier: 3
    },
    {
      title: "Graphic Designer",
      hourlyRate: "$25-$80/hour",
      earningPotential: "$500-$3,000 per project",
      description: "Design logos, branding, social media graphics, print materials",
      gettingStarted: "Learn Canva (easy start), Adobe Creative Suite (professional)",
      platforms: ["Upwork", "Fiverr", "99designs", "Design Crowd"],
      timeline: "Design 10 mock projects for your portfolio",
      proTip: "Visual work: Always needed, easy to charge per-project, American startups invest heavily in branding.",
      tier: 2
    },
    {
      title: "Freelance Tutor / Online Teacher",
      hourlyRate: "$15-$50/hour",
      earningPotential: "$600-$2,000/month",
      description: "Teach English, math, coding, test prep, languages to students online",
      gettingStarted: "Learn: VIPKid, Chegg Tutors, Udemy, Preply, Tutor.com",
      platforms: ["Upwork", "ContentFly", "Scripted", "Medium Partnership Program"],
      timeline: "Requirements: Usually bachelor's degree required",
      proTip: "Realistic: Average U.S. tutor earns $22-35/hour, test prep specialists earn $45-60/hour.",
      tier: 3
    },
    {
      title: "Freelance Video Editor",
      hourlyRate: "$20-$60/hour",
      earningPotential: "$500-$3,000 per project",
      description: "Edit YouTube videos, podcasts, social media clips for creators/brands",
      gettingStarted: "Learn: Adobe Premiere, DaVinci Resolve, CapCut",
      platforms: ["Upwork", "Fiverr", "Rev"],
      timeline: "Edit 3-5 sample videos (download free stock video)",
      proTip: "High demand: Every U.S. creator needs this, quick turnaround = repeat clients. YouTube creators have budgets.",
      tier: 2
    },
    {
      title: "Freelance Translator",
      hourlyRate: "$20-$60/hour",
      earningPotential: "$1,000-$4,000/month",
      description: "Translate documents, websites, videos between languages",
      gettingStarted: "Fluency in 2+ languages (required)",
      platforms: ["Upwork", "Contently", "ProZ", "TranslatorsCafe"],
      timeline: "Specialization: Medical/legal translation pays 30-40% more.",
      tier: 3
    },
    {
      title: "Data Entry Specialist",
      hourlyRate: "$12-$25/hour",
      earningPotential: "$500-$1,500/month",
      description: "Enter, format, organize data for U.S. businesses",
      gettingStarted: "Platforms: Upwork, Clickworker, Appen, Amazon Mechanical Turk",
      platforms: ["Upwork", "Clickworker", "Appen", "Amazon Mechanical Turk"],
      timeline: "Speed: Faster = more income (pay is usually per task)",
      proTip: "Low paying but good starter gig to build freelance reputation. U.S. companies post regularly.",
      tier: 4
    },
    {
      title: "Email Marketing Specialist",
      hourlyRate: "$25-$75/hour",
      earningPotential: "$1,500-$5,000/month",
      description: "Create email sequences, manage campaigns, optimize open rates for U.S. businesses",
      gettingStarted: "Learn: Email copywriting, Mailchimp/ConvertKit, A/B testing",
      platforms: ["Upwork", "Contra"],
      timeline: "Niche down: E-commerce email marketing = 50% more income.",
      proTip: "Recurring revenue: Monthly retainers, high retention rates, U.S. small businesses NEED this.",
      tier: 3
    },
    {
      title: "Freelance Bookkeeper",
      hourlyRate: "$25-$60/hour",
      earningPotential: "$1,500-$4,000/month",
      description: "Manage finances, invoicing, expense tracking for U.S. small businesses",
      gettingStarted: "Learn: QuickBooks, Wave, basic accounting",
      platforms: ["Upwork", "Belay", "1st Global Inc"],
      timeline: "Certifications: Optional but help with rates",
      proTip: "Stable income: Monthly clients (monthly), high retention rates, U.S. small businesses NEED this. Accountants often refer bookkeeping work.",
      tier: 3
    },
    {
      title: "Course Creator",
      hourlyRate: "$0-$50,000+/month",
      earningPotential: "Passive after initial work",
      description: "Create and sell online courses on any skill you know",
      gettingStarted: "Platforms: Udemy, Teachable, Skillshare",
      platforms: ["Udemy", "Teachable", "Skillshare"],
      timeline: "Content: Create 10-20 hour-long video lessons",
      proTip: "Competitive but lucrative. American learners spend billions on online education annually.",
      tier: 4
    },
    {
      title: "Affiliate Marketing / Blog Content Creator",
      hourlyRate: "$100-$10,000+/month",
      earningPotential: "Passive",
      description: "Write content, build audience, earn commissions from affiliate programs",
      gettingStarted: "Start a blog or YouTube channel",
      platforms: ["Blog", "YouTube", "Affiliate Networks"],
      timeline: "6-12 months to see significant income",
      proTip: "Highest ceiling: Build permanent asset, own audience, U.S. has most affiliate programs.",
      tier: 4
    },
    {
      title: "Freelance Consultant",
      hourlyRate: "$50-$300/hour",
      earningPotential: "$2,000-$10,000/month",
      description: "Provide expert advice to U.S. businesses in your field",
      gettingStarted: "Need 5-10 years experience in field",
      platforms: ["LinkedIn", "Upwork", "Contra"],
      timeline: "Positioning: Build personal brand (LinkedIn, newsletter)",
      proTip: "Highest hourly rate: Leverage expertise/experience, American companies have consulting budgets.",
      tier: 2
    },
    {
      title: "Social Media Influencer / Content Creator",
      hourlyRate: "$500-$100,000+/month",
      earningPotential: "Passive after growth phase",
      description: "Create content (TikTok, Instagram, YouTube), earn from sponsorships + ads",
      gettingStarted: "Pick platform: TikTok (fastest U.S. growth), Instagram, YouTube",
      platforms: ["TikTok", "Instagram", "YouTube"],
      timeline: "Content: Consistent posting (3-5x per week)",
      proTip: "Real talk: Requires consistency and luck, but possible. U.S. TikTok creators earn fastest.",
      tier: 4
    },
    {
      title: "Freelance Photographer (Digital/Stock Photos)",
      hourlyRate: "$10-$200 per photo",
      earningPotential: "$500-$3,000/month (stock + client work)",
      description: "Sell photos on stock sites or offer photography services remotely to U.S. clients",
      gettingStarted: "Platforms: Unsplash, Pexels, Shutterstock, iStock",
      platforms: ["Unsplash", "Pexels", "Shutterstock", "iStock"],
      timeline: "Equipment: Good camera/phone + lighting",
      proTip: "Passive income: Stock photos + active income (client work), U.S. e-commerce sites need product photos constantly.",
      tier: 2
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      <div className="min-h-screen bg-white">
        {/* Header */}
        <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Link href="/blog">
                  <Button variant="ghost" size="sm" className="text-gray-600">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Blog
                  </Button>
                </Link>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                    <Briefcase className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold text-gray-900">SideStackers Blog</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Hero Section */}
          <section className="text-center mb-12">
            <div className="mb-6">
              <Badge variant="outline" className="bg-blue-50 text-blue-700">
                Freelancing Guide
              </Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center justify-center space-x-4 text-gray-600 mb-6">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                <span>Nov 21, 2025</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                <span>{post.readTime}</span>
              </div>
            </div>
            <div className="max-w-2xl mx-auto">
              <p className="text-xl text-gray-600 mb-4">
                Discover 18 legitimate freelance work-from-home opportunities that can earn you $500-$5,000/month in 2025.
              </p>
              <div className="flex items-center justify-center space-x-4">
                <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
                  <Target className="w-4 h-4 mr-2" />
                  18 High-Paying Jobs
                </Badge>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                  <DollarSign className="w-4 h-4 mr-2" />
                  Real Earning Data
                </Badge>
              </div>
            </div>
          </section>

          {/* Quick Comparison Table */}
          <section className="mb-12">
            <Card>
              <CardHeader>
                <CardTitle>Quick Comparison: Freelance Work From Home Jobs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3 font-semibold text-gray-900">Job Tier</th>
                        <th className="text-left p-3 font-semibold text-gray-900">Hourly Rate</th>
                        <th className="text-left p-3 font-semibold text-gray-900">Monthly Income</th>
                        <th className="text-left p-3 font-semibold text-gray-900">Startup Time</th>
                        <th className="text-left p-3 font-semibold text-gray-900">Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="p-3">
                          <Badge variant="outline" className="text-purple-700 border-purple-300">
                            Tier 4
                          </Badge>
                        </td>
                        <td className="p-3 font-semibold text-purple-600">$0-$50,000+</td>
                        <td className="p-3 text-purple-600">Passive</td>
                        <td className="p-3 text-purple-600">N/A</td>
                        <td className="p-3 text-purple-600">Course/Affiliate Creator</td>
                      </tr>
                      <tr className="border-b">
                        <td className="p-3">
                          <Badge variant="outline" className="text-blue-700 border-blue-300">
                            Tier 3
                          </Badge>
                        </td>
                        <td className="p-3 font-semibold text-blue-600">$50-$150</td>
                        <td className="p-3 text-blue-600">$2,000-$10,000</td>
                        <td className="p-3 text-blue-600">2-6 months</td>
                        <td className="p-3 text-blue-600">Experienced Freelancers</td>
                      </tr>
                      <tr className="border-b">
                        <td className="p-3">
                          <Badge variant="outline" className="text-emerald-700 border-emerald-300">
                            Tier 2
                          </Badge>
                        </td>
                        <td className="p-3 font-semibold text-emerald-600">$25-$100</td>
                        <td className="p-3 text-emerald-600">$1,500-$5,000</td>
                        <td className="p-3 text-emerald-600">1-2 weeks</td>
                        <td className="p-3 text-emerald-600">Beginners to Experienced</td>
                      </tr>
                      <tr className="border-b">
                        <td className="p-3">
                          <Badge variant="outline" className="text-green-700 border-green-300">
                            Tier 1
                          </Badge>
                        </td>
                        <td className="p-3 font-semibold text-green-600">$15-$50</td>
                        <td className="p-3 text-green-600">$500-$3,000</td>
                        <td className="p-3 text-green-600">3-6 months</td>
                        <td className="p-3 text-green-600">Everyone</td>
                      </tr>
                      <tr className="border-b">
                        <td className="p-3">
                          <Badge variant="outline" className="text-red-700 border-red-300">
                            Entry Level
                          </Badge>
                        </td>
                        <td className="p-3 font-semibold text-red-600">$12-$25</td>
                        <td className="p-3 text-red-600">$500-$1,500</td>
                        <td className="p-3 text-red-600">N/A</td>
                        <td className="p-3 text-red-600">No Experience Needed</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* 18 Best Jobs Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">18 Best Freelance Work From Home Jobs (2025)</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Badge 
                          variant={job.tier === 1 ? "default" : job.tier === 2 ? "secondary" : job.tier === 3 ? "destructive" : "outline"}
                          className={
                            job.tier === 1 ? "bg-purple-100 text-purple-800" :
                            job.tier === 2 ? "bg-blue-100 text-blue-800" :
                            job.tier === 3 ? "bg-green-100 text-green-800" :
                            "bg-red-100 text-red-800"
                          }
                        >
                          Tier {job.tier}
                        </Badge>
                        <div className="flex items-center text-sm text-gray-500">
                          <DollarSign className="w-4 h-4 mr-1" />
                          {job.hourlyRate}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-emerald-700 border-emerald-300">
                          {job.title}
                        </Badge>
                        <div className="flex items-center text-sm text-gray-500">
                          <Target className="w-4 h-4 mr-1" />
                          {job.earningPotential}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">What You Do</h3>
                      <p className="text-gray-700 mb-3">{job.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                          <Briefcase className="w-4 h-4 mr-2" />
                          {job.gettingStarted}
                        </Badge>
                        {job.platforms.map((platform, pIndex) => (
                          <Badge key={pIndex} variant="outline" className="bg-gray-100 text-gray-700">
                            {platform}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Earning Potential</h4>
                      <p className="text-gray-700 mb-2">{job.earningPotential}</p>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Timeline to First Client</h4>
                      <p className="text-gray-700 mb-2">{job.timeline}</p>
                    </div>
                    
                    {job.proTip && (
                      <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-blue-600 mt-1" />
                          <div>
                            <p className="text-sm text-blue-800">
                              <strong>Pro Tip:</strong> {job.proTip}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Where to Find Jobs Section */}
          <section className="mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="w-5 h-5" />
                  Where to Find Freelance Work From Home Jobs (USA)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Best Platforms (by type)</h4>
                  <p className="text-gray-700">
                    <strong>General Freelance Platforms:</strong> Upwork (largest, 1.6M+ U.S. job posts), Fiverr (service-based, lower rates but high volume), Contra (higher-quality U.S. clients, newer), Toptal (vetted freelancers, highest-paying U.S. clients), Remote.co, WeWorkRemotely, FlexJobs, Working Nomads
                  </p>
                  <p className="text-gray-700">
                    <strong>Remote Job Boards (U.S. Focused):</strong> Remote.co, WeWorkRemotely, FlexJobs, Working Nomads, Arc (design-focused), Otta (startup jobs)
                  </p>
                  <p className="text-gray-700">
                    <strong>Niche Platforms:</strong> Dribbble (designers), 99designs (designers/branding), Chegg Tutors (education), Guru (freelancers), Fancy Hands (VA work)
                  </p>
                  <p className="text-gray-700">
                    <strong>Direct to Client (Highest Paying):</strong> Local Facebook groups (U.S. business owners), LinkedIn outreach (direct to entrepreneurs), Reddit communities (r/freelance, r/forhire), Your own website/email list, Industry-specific forums
                  </p>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Pro Tip: Don't Rely on One Platform</h4>
                  <p className="text-gray-700">
                    The best freelancers use 3-5 platforms simultaneously. U.S. clients often hire direct after meeting on Upwork. Don't compete on price alone—showcase your unique value.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Action Plan Section */}
          <section className="mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  Your First Week Action Plan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Days 1-2: Choose & Prepare</h4>
                  <p className="text-gray-700">
                    Choose 2-3 freelance jobs you're interested in from the list above. Assess your current skills and identify any quick learning needed. Create compelling profile descriptions highlighting your U.S. location/timezone advantage.
                  </p>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Days 3-4: Build & Apply</h4>
                  <p className="text-gray-700">
                    Create profiles on Upwork, Fiverr, and one niche platform. Upload 5-10 portfolio pieces (even if they're personal projects). Write compelling profile descriptions highlighting U.S. location/timezone advantage.
                  </p>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Days 5-6: Network & Apply</h4>
                  <p className="text-gray-700">
                    Apply to 10-20 starter jobs on Upwork. Start networking on LinkedIn and Reddit. Join U.S. entrepreneur/freelancer Facebook groups. Prepare a basic pitch for your first client.
                  </p>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Day 7: Follow Up</h4>
                  <p className="text-gray-700">
                    Follow up on applications. Research your market rate for your skill (U.S. rates are higher than many expect). Prepare to negotiate your first contract.
                  </p>
                </div>
                
                <div className="p-4 bg-emerald-50 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 mt-1" />
                    <div>
                      <p className="text-sm text-emerald-800">
                        <strong>Your Goal:</strong> Land your first client within 2 weeks.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Reality Check Section */}
          <section className="mb-12">
            <Card>
              <CardHeader>
                <CardTitle>The Reality Check: What Actually Works</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-green-800 mb-2">✅ What Works</h4>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                      <li><strong>Specialization</strong> (don't be "a writer," be "a fintech SaaS copywriter")</li>
                      <li><strong>Building Relationships</strong> (clients rehire freelancers they trust)</li>
                      <li><strong>Consistency</strong> (showing up + delivering quality)</li>
                      <li><strong>Personal Brand</strong> (LinkedIn, portfolio, testimonials matter)</li>
                      <li><strong>Multiple Income Streams</strong> (affiliate + services + courses)</li>
                      <li><strong>U.S. Advantage</strong> (overlap with East/West Coast clients)</li>
                    </ul>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-red-800 mb-2">❌ What Doesn't Work</h4>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                      <li><strong>Competing on Price Alone</strong> (race to bottom)</li>
                      <li><strong>Low-Quality Applications</strong> ("Hi, I can do this job")</li>
                      <li><strong>Ignoring Client Communication</strong></li>
                      <li><strong>Overpricing as a Beginner</strong></li>
                      <li><strong>Not Communicating Your U.S. Advantage</strong></li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Income Calculator Section */}
          <section className="mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <DollarSign className="w-5 h-5" />
                  Start Your Freelance Work From Home Journey Today
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 mb-4">
                  The opportunity is there. Thousands of U.S. freelance work-from-home jobs are posted every single day. Hourly rates are at all-time highs. American companies are actively hiring remote workers.
                </p>
                <p className="text-gray-700 mb-6">
                  Pick one opportunity from the list above and apply this week. Your first freelance client (and income) could come this month.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 mt-6">
                  <Link href="/freelance-rate-calculator">
                    <Button className="bg-emerald-600 hover:bg-emerald-700">
                      <DollarSign className="w-4 h-4 mr-2" />
                      Calculate Your Hourly Rate
                    </Button>
                  </Link>
                  <Link href="/income-tracker-calculator">
                    <Button variant="outline">
                      <Users className="w-4 h-4 mr-2" />
                      Track Multiple Income Streams
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* FAQ Section */}
          <section className="mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">What is a good freelance hourly rate?</h3>
                  <p className="text-gray-700">
                    A good freelance hourly rate typically ranges from $50-150+ depending on your skills, experience, industry, and location. 
                    Use our <Link href="/freelance-rate-calculator" className="text-emerald-600 hover:text-emerald-700 underline">Freelance Rate Calculator</Link> to determine your ideal rate based on your income goals, then research market rates for your specific field.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">How much can I realistically make as a freelancer?</h3>
                  <p className="text-gray-700">
                    Most U.S. freelancers earn $1,500-$5,000/month in their first 6 months once they find their niche. 
                    Conservative (10 hours/week, $25/hour average): $250/week × 4 weeks = $1,000/month<br/>
                    Moderate (20 hours/week, $40/hour average): $800/week × 4 weeks = $3,200/month<br/>
                    Aggressive (30 hours/week, $60/hour average): $1,800/week × 4 weeks = $7,200/month<br/>
                    <strong>Realistic expectation:</strong> Most U.S. freelancers earn $1,500-$5,000/month in their first 6 months once they find their niche.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Do I need experience to start freelancing?</h3>
                  <p className="text-gray-700">
                    Not necessarily! Many successful freelancers start with little to no experience. Focus on transferable skills (writing, design, digital marketing) rather than industry-specific knowledge. 
                    Build a portfolio with personal projects if you lack client work.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">What skills are most in-demand for remote work?</h3>
                  <p className="text-gray-700">
                    <strong>Technical Skills:</strong> Software development, data analysis, digital marketing, UX/UI design, cybersecurity<br/>
                    <strong>Creative Skills:</strong> Content writing, graphic design, video editing, social media management<br/>
                    <strong>Business Skills:</strong> Project management, virtual assistance, bookkeeping, customer service<br/>
                    <strong>Language Skills:</strong> Translation, tutoring, technical writing
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t py-8 px-4 mt-12">
          <div className="container mx-auto text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-6 h-6 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-gray-900">SideStackers</span>
            </div>
            <p className="text-gray-600 text-sm">
              Your source for finance, SaaS insights, and freelance opportunities for side hustlers and stackers
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}