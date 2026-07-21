import type { Metadata } from "next";
import { postMetadata } from '@/lib/blog';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, DollarSign, XCircle, AlertCircle, BookOpen, Target, Star, TrendingUp, ExternalLink, MessageCircle, Heart, Share2, PenTool, Award, Zap, Shield, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PostShell } from '@/components/blog/post-shell';
import { GetPaidKitPromo } from '@/components/LeadMagnet/GetPaidKitPromo';

const ogImage = `https://www.sidestackers.com/blog/best-freelance-writing-platforms/opengraph-image`;

const post = {
  title:
    "15 Best Freelance Writing Sites & Platforms (Real Rates + How to Get Started)",
  description:
    "Compare 15 best freelance writing sites: Upwork, Fiverr, Contently, Medium & more. See real rates ($20-200/hr), commission fees, and how to get your first client this week.",
  category: "Finance",
  readTime: "16 min read",
  publishedAt: "2026-01-16",
  updatedAt: "2026-01-16",
  author: "Momer",
  slug: "best-freelance-writing-platforms",
  keywords: [
    "freelance writing platforms",
    "best freelance writing sites",
    "freelance writing jobs online",
    "upwork vs fiverr",
    "contently",
    "medium partner program",
    "online writing jobs",
    "where to find freelance writing jobs",
    "freelance content writing",
    "how to become a freelance writer",
  ],
};

export const metadata = postMetadata('best-freelance-writing-platforms');

export default function BestFreelanceWritingPlatforms() {
  const tier1Platforms = [
    {
      name: "Contently",
      earnings: "$50-$200+/hour",
      commission: "0%",
      pros: [
        "✅ Highest-paying clients (Fortune 500, major brands)",
        "✅ No platform commission (you keep 100%)",
        "✅ Professional payment (direct bank transfer)",
        "✅ Long-term relationships (repeat clients common)",
        "✅ Only high-quality projects (no content mills)",
      ],
      cons: [
        "❌ Hard to get accepted (they vet your portfolio strictly)",
        "❌ Slower to get first client (relationship-based)",
        "❌ Requires strong portfolio or published work",
        "❌ Small job board (curated, not high volume)",
      ],
      bestFor: "Experienced writers with portfolio, journalists, professionals",
      timeline: "2-4 weeks (after acceptance)",
    },
    {
      name: "Caitlin Pyle's The Copywriter",
      earnings: "$75-$250+/hour",
      commission: "0%",
      pros: [
        "✅ Premium copywriting clients (serious money)",
        "✅ High rates (conversion copy pays 2-3x more than blog writing)",
        "✅ No platform fees (direct relationships)",
        "✅ Professional community (networking opportunities)",
      ],
      cons: [
        "❌ Requires copywriting experience/portfolio",
        "❌ Smaller job board",
        "❌ Competitive (best gigs go fast)",
      ],
      bestFor: "Experienced copywriters, conversion-focused writers",
      timeline: "1-3 weeks (after vetting)",
    },
    {
      name: "LinkedIn Services Marketplace",
      earnings: "$75-$200+/hour",
      commission: "0%",
      pros: [
        "✅ No platform fees (you keep 100%)",
        "✅ Highest-quality clients (vetted through LinkedIn)",
        "✅ Professional relationships (not race-to-bottom pricing)",
        "✅ Passive income (people find you)",
      ],
      cons: [
        "⚠️ Slower to start (reputation-building required)",
        "⚠️ Requires strong LinkedIn presence",
        "⚠️ Lower volume of leads initially",
      ],
      bestFor: "Experienced writers building personal brand, B2B writers",
      timeline: "4-8 weeks (after building presence)",
    },
  ];

  const tier2Platforms = [
    {
      name: "Upwork (For Writers)",
      earnings: "$30-$100/hour",
      commission: "10-15%",
      pros: [
        "✅ Massive job volume (1000s of writing gigs daily)",
        "✅ Easy to get started (low barrier to entry)",
        "✅ Long-term clients available (retainer work)",
        "✅ Clear project scope (you know what you're getting)",
        "✅ Payment protection (escrow system)",
      ],
      cons: [
        "❌ Proposal fatigue (send 50+ to land 1 job)",
        "❌ 10-15% platform commission",
        "❌ Price-competitive (many low-paying jobs)",
        "❌ Quality varies wildly (some great clients, some terrible)",
      ],
      bestFor: "Beginners, people building portfolio, volume-focused writers",
      timeline: "1-2 weeks (if profile is strong)",
      tip: "Filter for 'Verified Clients' + 'Offering Higher Rates' to find better-paying jobs",
    },
    {
      name: "Fiverr (For Writers)",
      earnings: "$20-$60/hour",
      commission: "20%",
      pros: [
        "✅ Fastest to first client (gigs live immediately)",
        "✅ Passive income (gigs work 24/7)",
        "✅ No proposal fatigue (clients come to you)",
        "✅ Recurring gigs (repeat buyers common)",
      ],
      cons: [
        "❌ 20% flat commission (highest fee)",
        "❌ Lower rates than other platforms",
        "❌ Gig saturation (tons of competition)",
        "❌ Scope creep (revision requests common)",
      ],
      bestFor: "Beginners, people wanting quick wins, productized services",
      timeline: "1-3 days (gigs live immediately)",
      tip: "Price higher than you think (better positioning, fewer cheap requests)",
    },
    {
      name: "Medium Partner Program",
      earnings: "$1-$5 per 1,000 reads",
      commission: "0% (passive)",
      pros: [
        "✅ Passive income (write once, earn forever)",
        "✅ No client acquisition needed",
        "✅ Build personal brand/authority",
        "✅ Community feedback (improve your writing)",
        "✅ Freedom to write what you want",
      ],
      cons: [
        "❌ Unpredictable earnings (depends on readers)",
        "❌ Lower pay than client work ($50-500/month typical)",
        "❌ Slow to scale (need consistent audience)",
        "❌ No guaranteed income",
      ],
      bestFor:
        "Content creators, personal brand builders, long-term passive income",
      timeline: "1-2 months (after publishing consistently)",
    },
  ];

  const tier3Platforms = [
    {
      name: "ProBlogger Job Board",
      earnings: "$25-$75/hour",
      commission: "0%",
      pros: [
        "✅ Writing-specific (not competing with developers/designers)",
        "✅ Higher quality jobs than generic boards",
        "✅ Access to exclusive listings",
        "✅ Active writing community",
      ],
      cons: [
        "⚠️ Subscription cost ($30-50/month for access)",
        "⚠️ Medium job volume",
        "⚠️ Mixed pay rates",
      ],
      bestFor: "Serious writers willing to pay for filtered opportunities",
      timeline: "1-2 weeks",
    },
    {
      name: "Scripted",
      earnings: "$20-$50/hour",
      commission: "15-20%",
      pros: [
        "✅ Large platform (lots of projects)",
        "✅ Regular work available (some clients post monthly)",
        "✅ Easy to apply",
        "✅ Payment protection",
      ],
      cons: [
        "⚠️ Competitive bidding (many writers, lower prices)",
        "⚠️ Scripted takes commission (~15-20%)",
        "⚠️ Mixed quality",
      ],
      bestFor: "Building portfolio, high-volume writers",
      timeline: "1 week",
    },
    {
      name: "WriterAccess",
      earnings: "$15-$40/hour",
      commission: "25-30%",
      pros: [
        "✅ Consistent work (assignments available daily)",
        "✅ Easy process (claim → write → submit)",
        "✅ Beginner-friendly",
        "✅ Payment guaranteed",
      ],
      cons: [
        "❌ Lower pay ($15-30/hour typical)",
        "❌ First-come, first-served (miss good assignments)",
        "❌ Less creative control",
        "❌ Commission taken (~25-30%)",
      ],
      bestFor: "Beginners, high-volume writers, portfolio building",
      timeline: "1-2 days (assignments available immediately)",
    },
    {
      name: "Constant Content",
      earnings: "$15-$50 per article",
      commission: "50/50 split",
      pros: [
        "✅ Option to write on your own schedule",
        "✅ Passive income (articles sell indefinitely)",
        "✅ Easy to get started",
        "✅ No client communication (platform handles it)",
      ],
      cons: [
        "❌ Lower pay ($15-50/article typical)",
        "❌ Unpredictable sales (you don't control demand)",
        "❌ Royalties shared (article may sell multiple times)",
      ],
      bestFor: "Beginners, passive income seekers, topic specialists",
      timeline: "1-2 weeks",
    },
  ];

  const tier4Platforms = [
    {
      name: "Textbroker, Verblio, GetAcademic",
      earnings: "$5-$15/hour",
      commission: "High",
      pros: [
        "✅ Extremely low barrier to entry",
        "✅ Immediate work available",
        "✅ No portfolio required",
      ],
      cons: [
        "❌ Extremely low pay ($0.01-0.10/word = $5-15/hour)",
        "❌ Outsourced work quality suffers",
        "❌ No client relationships (no portfolio value)",
        "❌ Exploitative to writers",
      ],
      bestFor:
        "Desperate for quick cash or building portfolio with zero experience",
      timeline: "Immediate",
    },
  ];

  const platformComparisonData = [
    {
      platform: "Contently",
      earnings: "$50-200+/hr",
      commission: "0%",
      timeToFirst: "2-4 weeks",
      bestFor: "Professionals",
      difficulty: "High",
    },
    {
      platform: "Copywriter.com",
      earnings: "$75-250+/hr",
      commission: "0%",
      timeToFirst: "1-3 weeks",
      bestFor: "Copywriters",
      difficulty: "High",
    },
    {
      platform: "LinkedIn",
      earnings: "$75-200+/hr",
      commission: "0%",
      timeToFirst: "4-8 weeks",
      bestFor: "Experienced",
      difficulty: "Medium",
    },
    {
      platform: "Upwork",
      earnings: "$30-100/hr",
      commission: "10-15%",
      timeToFirst: "1-2 weeks",
      bestFor: "Everyone",
      difficulty: "Low",
    },
    {
      platform: "Fiverr",
      earnings: "$20-60/hr",
      commission: "20%",
      timeToFirst: "1-3 days",
      bestFor: "Beginners",
      difficulty: "Very Low",
    },
    {
      platform: "Medium",
      earnings: "$1-5 per 1K reads",
      commission: "0% (passive)",
      timeToFirst: "1-2 months",
      bestFor: "Brand builders",
      difficulty: "Low",
    },
    {
      platform: "ProBlogger",
      earnings: "$25-75/hr",
      commission: "0%",
      timeToFirst: "1-2 weeks",
      bestFor: "Writers",
      difficulty: "Medium",
    },
    {
      platform: "Scripted",
      earnings: "$20-50/hr",
      commission: "15-20%",
      timeToFirst: "1 week",
      bestFor: "Portfolio building",
      difficulty: "Low",
    },
    {
      platform: "WriterAccess",
      earnings: "$15-40/hr",
      commission: "25-30%",
      timeToFirst: "1-2 days",
      bestFor: "High-volume",
      difficulty: "Very Low",
    },
    {
      platform: "Constant Content",
      earnings: "$15-50/article",
      commission: "50/50 split",
      timeToFirst: "1-2 weeks",
      bestFor: "Passive income",
      difficulty: "Very Low",
    },
  ];

  const earningsExamples = [
    {
      title: "Beginner Writer (First 3 Months)",
      platforms: "Fiverr + WriterAccess",
      time: "20 hours/week",
      details: [
        "Fiverr rate: $25/article (3-4 per week)",
        "WriterAccess: $20/hour average",
      ],
      monthly: "$1,200-1,500",
    },
    {
      title: "Intermediate Writer (1-2 Years In)",
      platforms: "Upwork + ProBlogger",
      time: "25 hours/week",
      details: [
        "Upwork: $40/hour average",
        "ProBlogger: $50/article (2-3 per week)",
      ],
      monthly: "$3,200-4,000",
    },
    {
      title: "Experienced Writer (5+ Years)",
      platforms: "Contently + LinkedIn + Direct clients",
      time: "20 hours/week (selective)",
      details: [
        "Contently: $100/hour on projects",
        "LinkedIn: $150/hour from network",
        "Direct: $1,500-3,000/month retainers",
      ],
      monthly: "$5,000-8,000+",
    },
  ];

  const writingRates = [
    { type: "Blog Posts (General)", rate: "$25-75/article or $30-60/hour" },
    {
      type: "Blog Posts (Specialized: SaaS, Finance, etc.)",
      rate: "$75-200+/article or $50-100+/hour",
    },
    {
      type: "Copywriting (Sales pages, emails)",
      rate: "$100-500/article or $75-250+/hour",
    },
    { type: "Journalism/Long-form", rate: "$50-300+/article or $50-200+/hour" },
    { type: "Technical Writing", rate: "$60-150+/hour" },
    { type: "Grant Writing", rate: "$75-200+/hour" },
    { type: "Content Mills (avoid)", rate: "$0.01-0.10/word ($5-15/hour)" },
  ];

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": ["BlogPosting", "Article"],
    "image": ["https://www.sidestackers.com/blog/best-freelance-writing-platforms/opengraph-image"],
    "publisher": {
      "@type": "Organization",
      "name": "SideStackers",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.sidestackers.com/sidestackers.png"
      }
    },
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.author,
    },

    keywords: post.keywords?.join(", ") || "",
    url: `https://www.sidestackers.com/blog/${post.slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.sidestackers.com/blog/${post.slug}`,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Can you make a living on freelance writing platforms?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, but only if you avoid content mills and target Tier 1 and Tier 2 platforms like Contently, LinkedIn, and Upwork where clients pay $50-$150+/hour.",
        },
      },
      {
        "@type": "Question",
        name: "Which freelance writing platform is best for beginners with no experience?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Fiverr and WriterAccess are the fastest ways to get your first paid writing job without a portfolio, though the starting pay is lower ($20-$30/hour). Upwork is also excellent for beginners.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need a portfolio to get accepted on freelance writing sites?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "To get on premium platforms like Contently, yes. But you can start on Upwork or Fiverr with just 2-3 sample articles written on your own blog or medium account.",
        },
      },
    ],
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Get Started as a Freelance Writer This Week",
    description:
      "A step-by-step action plan to land your first freelance writing client within a week.",
    step: [
      {
        "@type": "HowToStep",
        name: "Calculate Your Minimum Rate",
        text: "Use a Freelance Rate Calculator to determine your minimum hourly rate before applying anywhere to ensure you don't underprice yourself.",
      },
      {
        "@type": "HowToStep",
        name: "Create 3-5 Portfolio Samples",
        text: "Write 3-5 strong writing samples in a specific niche (like SaaS or Finance) and publish them on Medium or your own blog.",
      },
      {
        "@type": "HowToStep",
        name: "Set Up Your Platform Profile",
        text: "Choose 1-2 platforms (like Upwork or Contently) and create a highly specialized profile bio highlighting your niche expertise.",
      },
      {
        "@type": "HowToStep",
        name: "Send Customized Pitches",
        text: "Apply to 10-20 high-quality jobs directly. Customize each application completely, referencing the client's specific needs and providing relevant samples.",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <PostShell
        title={post.title}
        description={post.description}
        category={post.category}
        readTime={post.readTime}
        updatedAt={post.updatedAt}
      >
        <article className="space-y-8">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
              Real rates
            </Badge>
            <Badge
              variant="secondary"
              className="bg-emerald-100 text-emerald-800"
            >
              Platform comparison
            </Badge>
            <Badge
              variant="secondary"
              className="bg-orange-100 text-orange-800"
            >
              Writer focused
            </Badge>
          </div>

          {/* Featured Image */}
          <div className="mb-8">
            <div className="bg-gradient-to-br from-purple-400 via-pink-500 to-red-600 h-64 rounded-lg flex items-center justify-center">
              <div className="text-white text-center">
                <PenTool className="w-16 h-16 mx-auto mb-4" />
                <p className="text-xl font-semibold">Writing Platforms</p>
              </div>
            </div>
          </div>

          {/* Article Body */}
          <div className="prose prose-lg max-w-none">
            <div className="bg-white rounded-lg p-8 shadow-sm space-y-8">
              {/* Introduction */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  The Freelance Writing Landscape Has Changed (And Most Writers
                  Don't Know It)
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Five years ago, freelance writers had three real options:
                  Upwork, Fiverr, and hope.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Today? The game is completely different.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  There are now 15+ platforms where writers can earn serious
                  money—but most of them pay differently, require different
                  approaches, and attract different types of clients. Some pay
                  by the word. Some pay by project. Some pay monthly retainers.
                  And some? They're pure garbage and you should avoid them
                  entirely.
                </p>
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-6 mt-4">
                  <p className="text-gray-700">
                    This guide compares every major freelance writing platform
                    available to U.S. writers — tracking which ones actually pay
                    writers fairly, which ones have the best clients, which ones
                    are easiest to get accepted to, and which ones will waste your
                    time.
                  </p>
                  <p className="text-gray-700 mt-2 font-semibold">
                    Here's what the data shows.
                  </p>
                </div>

                {/* ─── INFOGRAPHIC 1 ─── */}
                <figure className="my-10 relative not-prose">
                  <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-rose-500/10 rounded-xl blur-2xl -z-10" />
                  <Image
                    src="/images/blog/best-freelance-writing-platforms/writing-platform-rates.png"
                    alt="Freelance writing pay by platform (per hour): The Copywriter $75-250, LinkedIn Marketplace $75-200, Contently $50-200, Upwork $30-100, ProBlogger $25-75, Fiverr $20-60, Scripted $20-50, WriterAccess $15-40, content mills $5-15"
                    width={1200} height={1200}
                    className="rounded-xl border border-slate-200 shadow-xl m-0 w-full"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-3 font-medium">
                    Where you write matters: premium platforms pay 10–15× more per hour than content mills.
                  </figcaption>
                </figure>
              </section>

              {/* The Truth About Rates */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  The Truth About Freelance Writing Rates
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Before we dive into specific platforms, you need to understand
                  the reality of freelance writing income.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Most freelance writers earn between $20-$100/hour. If you're looking to supplement your income immediately while building your portfolio, see our guide on <Link href="/blog/how-to-make-money-fast" className="font-semibold text-purple-600 hover:text-purple-800 underline">how to make money fast</Link>.
                </p>
                <p className="text-sm text-gray-500 italic mb-4">
                  Results vary. No guarantee of earnings.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  But here's the catch: That varies wildly depending on:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>
                    Your niche (writing about finance pays 3x more than general
                    blog writing)
                  </li>
                  <li>
                    Your experience (new writers: $20-40/hr, experienced:
                    $50-100+/hr)
                  </li>
                  <li>
                    Your platform (some platforms take 20-50% commission, others
                    take nothing)
                  </li>
                  <li>
                    Your client type (businesses pay more than content mills)
                  </li>
                </ul>
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-6 mt-4">
                  <p className="text-gray-700">
                    The platforms in this guide range from $0.01/word (content
                    mills) to $500+/article (premium clients).
                  </p>
                  <p className="text-gray-700 mt-2">
                    Pick the wrong platform, and you're competing on price with
                    writers in low-cost countries willing to work for $5/hour.
                    Pick the right one, and you're earning $50-150/hour from
                    serious clients.
                  </p>
                </div>
              </section>

              {/* TIER 1 Platforms */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  TIER 1: Best for Serious Earning Potential ($50-150+/hour)
                </h2>

                <div className="space-y-6">
                  {tier1Platforms.map((platform, index) => (
                    <Card key={index} className="p-6 border-purple-200">
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-xl font-bold text-gray-900 flex items-center">
                          <Award className="w-5 h-5 mr-2 text-purple-600" />#
                          {index + 1}: {platform.name}
                        </CardTitle>
                        <p className="text-gray-600 mt-2">
                          <strong>Earnings potential:</strong>{" "}
                          {platform.earnings}
                        </p>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="grid md:grid-cols-2 gap-4 mt-4">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">
                              Pros:
                            </h4>
                            <ul className="list-none space-y-1">
                              {platform.pros.map((pro, proIndex) => (
                                <li
                                  key={proIndex}
                                  className="text-gray-700 text-sm"
                                >
                                  {pro}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">
                              Cons:
                            </h4>
                            <ul className="list-none space-y-1">
                              {platform.cons.map((con, conIndex) => (
                                <li
                                  key={conIndex}
                                  className="text-gray-700 text-sm"
                                >
                                  {con}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg mt-4">
                          <p className="text-gray-700 text-sm">
                            <strong>Best for:</strong> {platform.bestFor}
                          </p>
                          <p className="text-gray-700 text-sm mt-1">
                            <strong>Timeline to first client:</strong>{" "}
                            {platform.timeline}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* TIER 2 Platforms */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  TIER 2: Good Balance of Earnings + Ease ($30-80/hour)
                </h2>

                <div className="space-y-6">
                  {tier2Platforms.map((platform, index) => (
                    <Card key={index} className="p-6 border-blue-200">
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-xl font-bold text-gray-900">
                          {platform.name}
                        </CardTitle>
                        <p className="text-gray-600 mt-2">
                          <strong>Earnings potential:</strong>{" "}
                          {platform.earnings}
                        </p>
                        <p className="text-gray-600 mt-1">
                          <strong>Commission:</strong> {platform.commission}
                        </p>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="grid md:grid-cols-2 gap-4 mt-4">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">
                              Pros:
                            </h4>
                            <ul className="list-none space-y-1">
                              {platform.pros.map((pro, proIndex) => (
                                <li
                                  key={proIndex}
                                  className="text-gray-700 text-sm"
                                >
                                  {pro}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">
                              Cons:
                            </h4>
                            <ul className="list-none space-y-1">
                              {platform.cons.map((con, conIndex) => (
                                <li
                                  key={conIndex}
                                  className="text-gray-700 text-sm"
                                >
                                  {con}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg mt-4">
                          <p className="text-gray-700 text-sm">
                            <strong>Best for:</strong> {platform.bestFor}
                          </p>
                          <p className="text-gray-700 text-sm mt-1">
                            <strong>Timeline to first client:</strong>{" "}
                            {platform.timeline}
                          </p>
                          {platform.tip && (
                            <div className="bg-blue-50 p-3 rounded-lg mt-3">
                              <p className="text-gray-700 text-sm">
                                <strong>Pro tip:</strong> {platform.tip}
                              </p>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* TIER 3 Platforms */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  TIER 3: Getting Started / Building Portfolio ($15-50/hour)
                </h2>

                <div className="space-y-6">
                  {tier3Platforms.map((platform, index) => (
                    <Card key={index} className="p-6 border-green-200">
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-xl font-bold text-gray-900">
                          {platform.name}
                        </CardTitle>
                        <p className="text-gray-600 mt-2">
                          <strong>Earnings potential:</strong>{" "}
                          {platform.earnings}
                        </p>
                        <p className="text-gray-600 mt-1">
                          <strong>Commission:</strong> {platform.commission}
                        </p>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="grid md:grid-cols-2 gap-4 mt-4">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">
                              Pros:
                            </h4>
                            <ul className="list-none space-y-1">
                              {platform.pros.map((pro, proIndex) => (
                                <li
                                  key={proIndex}
                                  className="text-gray-700 text-sm"
                                >
                                  {pro}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">
                              Cons:
                            </h4>
                            <ul className="list-none space-y-1">
                              {platform.cons.map((con, conIndex) => (
                                <li
                                  key={conIndex}
                                  className="text-gray-700 text-sm"
                                >
                                  {con}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg mt-4">
                          <p className="text-gray-700 text-sm">
                            <strong>Best for:</strong> {platform.bestFor}
                          </p>
                          <p className="text-gray-700 text-sm mt-1">
                            <strong>Timeline to first client:</strong>{" "}
                            {platform.timeline}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* TIER 4 Platforms */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  TIER 4: Content Mills (Avoid if Possible)
                </h2>

                <div className="space-y-6">
                  {tier4Platforms.map((platform, index) => (
                    <Card key={index} className="p-6 border-red-200">
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-xl font-bold text-gray-900">
                          {platform.name}
                        </CardTitle>
                        <p className="text-gray-600 mt-2">
                          <strong>Earnings potential:</strong>{" "}
                          {platform.earnings}
                        </p>
                        <p className="text-gray-600 mt-1">
                          <strong>Commission:</strong> {platform.commission}
                        </p>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="grid md:grid-cols-2 gap-4 mt-4">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">
                              Pros:
                            </h4>
                            <ul className="list-none space-y-1">
                              {platform.pros.map((pro, proIndex) => (
                                <li
                                  key={proIndex}
                                  className="text-gray-700 text-sm"
                                >
                                  {pro}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">
                              Cons:
                            </h4>
                            <ul className="list-none space-y-1">
                              {platform.cons.map((con, conIndex) => (
                                <li
                                  key={conIndex}
                                  className="text-gray-700 text-sm"
                                >
                                  {con}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg mt-4">
                          <p className="text-gray-700 text-sm">
                            <strong>Best for:</strong> {platform.bestFor}
                          </p>
                          <p className="text-gray-700 text-sm mt-1">
                            <strong>Timeline to first client:</strong>{" "}
                            {platform.timeline}
                          </p>
                          <div className="bg-red-50 p-3 rounded-lg mt-3">
                            <p className="text-gray-700 text-sm">
                              <strong>Only use if:</strong> You're desperate for
                              quick cash or building portfolio with zero
                              experience. Move to better platforms ASAP.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* ─── INFOGRAPHIC 2 ─── */}
              <figure className="my-10 relative not-prose">
                <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/10 to-amber-500/10 rounded-xl blur-2xl -z-10" />
                <Image
                  src="/images/blog/best-freelance-writing-platforms/writing-platform-tiers.png"
                  alt="Three tiers of freelance writing platforms: Premium $75-250/hr (Contently, The Copywriter, LinkedIn Marketplace) for experienced writers; Mid-range $25-100/hr (Upwork, ProBlogger, Scripted) for portfolio building; Entry $5-60/hr (Fiverr, WriterAccess, content mills) for beginners"
                  width={1200} height={1200}
                  className="rounded-xl border border-slate-200 shadow-xl m-0 w-full"
                />
                <figcaption className="text-center text-sm text-gray-500 mt-3 font-medium">
                  Pick your tier by experience — then move up as your portfolio grows.
                </figcaption>
              </figure>

              {/* Platform Comparison Table */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Platform Comparison Table (All Features)
                </h2>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border p-3 text-left">Platform</th>
                        <th className="border p-3 text-left">Earnings</th>
                        <th className="border p-3 text-left">Commission</th>
                        <th className="border p-3 text-left">
                          Time to 1st Client
                        </th>
                        <th className="border p-3 text-left">Best For</th>
                        <th className="border p-3 text-left">Difficulty</th>
                      </tr>
                    </thead>
                    <tbody>
                      {platformComparisonData.map((row, index) => (
                        <tr
                          key={index}
                          className={
                            index % 2 === 0 ? "bg-white" : "bg-gray-50"
                          }
                        >
                          <td className="border p-3 font-semibold">
                            {row.platform}
                          </td>
                          <td className="border p-3">{row.earnings}</td>
                          <td className="border p-3">{row.commission}</td>
                          <td className="border p-3">{row.timeToFirst}</td>
                          <td className="border p-3">{row.bestFor}</td>
                          <td className="border p-3">{row.difficulty}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Decision Tree */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Which Platform Should YOU Use? (The Decision Tree)
                </h2>

                <div className="space-y-4">
                  <Card className="p-4 border-purple-200">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Are you a complete beginner with no portfolio?
                    </h3>
                    <p className="text-gray-600 text-sm">
                      → Start with Fiverr (fastest to first client) +
                      WriterAccess (consistent work)
                    </p>
                  </Card>

                  <Card className="p-4 border-blue-200">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Do you have 1-2 years writing experience?
                    </h3>
                    <p className="text-gray-600 text-sm">
                      → Go to Upwork (bigger jobs, better rates) + ProBlogger
                      (quality opportunities)
                    </p>
                  </Card>

                  <Card className="p-4 border-green-200">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Are you an experienced writer with portfolio/publications?
                    </h3>
                    <p className="text-gray-600 text-sm">
                      → Target Contently (highest rates) + LinkedIn (passive
                      brand-based work)
                    </p>
                  </Card>

                  <Card className="p-4 border-pink-200">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Do you want passive income?
                    </h3>
                    <p className="text-gray-600 text-sm">
                      → Use Medium Partner Program (long-term) + Constant
                      Content (supplemental)
                    </p>
                  </Card>

                  <Card className="p-4 border-orange-200">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Are you a copywriter (not just blog writer)?
                    </h3>
                    <p className="text-gray-600 text-sm">
                      → Apply to Copywriter platforms (specialty commands
                      premium rates) + Upwork for volume
                    </p>
                  </Card>
                </div>
              </section>

              {/* How to Get Accepted */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  How to Actually Get Accepted & Earn More
                </h2>

                <div className="space-y-6">
                  <Card className="p-6 border-blue-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                      <BookOpen className="w-5 h-5 mr-2 text-blue-600" />
                      #1 Build Your Writing Portfolio First
                    </h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Don't apply to platforms without samples. Create 3-5
                      writing pieces first:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                      <li>Write on your own blog</li>
                      <li>Contribute to Medium</li>
                      <li>Write guest posts for relevant sites</li>
                      <li>Create samples on your own website</li>
                    </ul>
                    <div className="bg-blue-50 p-4 rounded-lg mt-4">
                      <p className="text-gray-700">
                        Then use these as your portfolio.
                      </p>
                    </div>
                  </Card>

                  <Card className="p-6 border-green-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                      <Target className="w-5 h-5 mr-2 text-green-600" />
                      #2 Specialize, Don't Generalize
                    </h3>
                    <div className="bg-red-50 p-4 rounded-lg mb-4">
                      <p className="text-gray-700 font-semibold">
                        ❌ "I'm a writer"
                      </p>
                      <p className="text-gray-700 mt-2">
                        Result: You're exhausted, profiles are weak, conversion
                        sucks.
                      </p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="text-gray-700 font-semibold">
                        ✅ "I write SaaS blog posts about cybersecurity"
                      </p>
                    </div>
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 p-4 mt-4">
                      <p className="text-gray-700">
                        Specialization = 2-3x higher rates.
                      </p>
                      <p className="text-gray-700 mt-2 text-sm">
                        (Example: See our{" "}
                        <Link
                          href="/blog/saas-marketing-strategies-2026-growth"
                          className="text-emerald-700 hover:underline"
                        >
                          SaaS Marketing Playbook
                        </Link>{" "}
                        to learn what SaaS companies actually care about.)
                      </p>
                    </div>
                  </Card>

                  <Card className="p-6 border-purple-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                      <DollarSign className="w-5 h-5 mr-2 text-purple-600" />
                      #3: Know Your Rate Before Applying
                    </h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Don't wing it. Use our{" "}
                      <Link
                        href="/freelance-rate-calculator"
                        className="text-blue-600 hover:underline"
                      >
                        Freelance Rate Calculator
                      </Link>{" "}
                      to know your minimum rate before you apply anywhere. Also
                      see our{" "}
                      <Link
                        href="/blog/upwork-fiverr-freelancer-comparison"
                        className="text-blue-600 hover:underline"
                      >
                        detailed comparison of Upwork vs Fiverr vs Freelancer
                      </Link>{" "}
                      to choose the right platform for your rate.
                    </p>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-700 mb-2">
                        <strong>Example:</strong>
                      </p>
                      <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                        <li>Desired income: $40,000/year</li>
                        <li>Billable hours: 25/week</li>
                        <li>Result: You should charge minimum $40-50/hour</li>
                      </ul>
                      <div className="bg-red-50 p-3 rounded-lg mt-3">
                        <p className="text-gray-700 font-semibold">
                          Don't accept less.
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 border-indigo-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                      <Star className="w-5 h-5 mr-2 text-indigo-600" />
                      #4: Optimize Your Profile
                    </h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      All platforms judge you by:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                      <li>Professional photo</li>
                      <li>Clear bio (what you write + for whom)</li>
                      <li>Strong samples (2-3 best pieces)</li>
                      <li>Testimonials/reviews (once you get them)</li>
                    </ul>
                    <div className="bg-blue-50 p-4 rounded-lg mt-4">
                      <p className="text-gray-700">
                        Spend time on this. It's your sales page.
                      </p>
                    </div>
                  </Card>

                  <Card className="p-6 border-orange-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2 text-orange-600" />
                      #5: Start High, Adjust Down Strategically
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      Post your first gig/profile at your calculated rate. If
                      you get no clients in 2 weeks, drop 10% and try again.
                      Most platforms let you raise rates as you succeed.
                    </p>
                  </Card>
                </div>
              </section>

              {/* Real Earnings Examples */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Real Earnings Examples: What Writers Make on Each Platform
                </h2>

                <div className="space-y-6">
                  {earningsExamples.map((example, index) => (
                    <Card key={index} className="p-6">
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-xl font-bold text-gray-900">
                          {example.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-gray-700 mb-2">
                              <strong>Platform:</strong> {example.platforms}
                            </p>
                            <p className="text-gray-700 mb-2">
                              <strong>Time:</strong> {example.time}
                            </p>
                            <ul className="list-disc list-inside text-gray-700 space-y-1">
                              {example.details.map((detail, detailIndex) => (
                                <li key={detailIndex} className="text-sm">
                                  {detail}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 p-4">
                            <p className="text-gray-900 font-bold text-lg">
                              Monthly: {example.monthly}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* The Brutal Truth */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  The Brutal Truth About Freelance Writing
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Most freelance writers earn $20-40/hour because they:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                  <li>Write for content mills</li>
                  <li>Compete on price, not value</li>
                  <li>Accept first offers without negotiating</li>
                  <li>Work through low-paying platforms</li>
                  <li>Never specialize</li>
                </ul>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-6">
                  <p className="text-gray-700 mb-4">
                    If you want to earn $50-150+/hour, you have to:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>
                      Specialize in a high-paying niche (finance, SaaS,
                      healthcare)
                    </li>
                    <li>Build a portfolio that proves expertise</li>
                    <li>
                      Target platform with serious clients (Contently, LinkedIn,
                      direct)
                    </li>
                    <li>Charge your calculated rate confidently</li>
                    <li>Refuse low-ball offers</li>
                  </ul>
                </div>
              </section>

              {/* Action Plan */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Your Action Plan: This Week
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Card className="p-4 mb-4">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Day 1:
                      </h3>
                      <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                        <li>
                          Use our{" "}
                          <Link
                            href="/freelance-rate-calculator"
                            className="text-blue-600 hover:underline"
                          >
                            Freelance Rate Calculator
                          </Link>{" "}
                          to determine your minimum rate
                        </li>
                        <li>
                          Choose your starting platform based on experience
                          level (see decision tree above)
                        </li>
                      </ul>
                    </Card>

                    <Card className="p-4 mb-4">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Day 2-3:
                      </h3>
                      <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                        <li>
                          Create/finalize your portfolio (3-5 strong writing
                          samples)
                        </li>
                        <li>Set up profiles on your chosen platform(s)</li>
                        <li>
                          Write compelling profile bio (specialization +
                          benefits)
                        </li>
                      </ul>
                    </Card>

                    <Card className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Day 4:
                      </h3>
                      <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                        <li>
                          Apply to 10-20 jobs/opportunities on your chosen
                          platform
                        </li>
                        <li>Customize each application (not templates)</li>
                        <li>
                          Set your rate at or above your calculated minimum
                        </li>
                      </ul>
                    </Card>
                  </div>

                  <div>
                    <Card className="p-4 mb-4">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Week 2:
                      </h3>
                      <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                        <li>Follow up on applications</li>
                        <li>Land first client</li>
                        <li>Deliver exceptional work (gets testimonials)</li>
                      </ul>
                    </Card>

                    <Card className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Week 3+:
                      </h3>
                      <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                        <li>
                          Build social proof (reviews, testimonials, case
                          studies)
                        </li>
                        <li>Raise rates 10% after first 5 projects</li>
                        <li>
                          Expand to 2nd platform if first isn't sufficient
                        </li>
                      </ul>
                    </Card>
                  </div>
                </div>
              </section>

              {/* Common Mistakes */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Common Beginner Mistakes
                </h2>

                <div className="space-y-6">
                  <Card className="p-6 border-red-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      Mistake 1: Applying to Too Many Platforms
                    </h3>
                    <div className="bg-red-50 p-4 rounded-lg mb-4">
                      <p className="text-gray-700 font-semibold">
                        ❌ "I'll sign up for 10 platforms and apply everywhere"
                      </p>
                      <p className="text-gray-700 mt-2">
                        Result: You're exhausted, profiles are weak, conversion
                        sucks.
                      </p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="text-gray-700 font-semibold">
                        ✅ Do this: Pick 2 platforms max. Master them. Then
                        expand.
                      </p>
                    </div>
                  </Card>

                  <Card className="p-6 border-red-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      Mistake 2: Underpricing Yourself
                    </h3>
                    <div className="bg-red-50 p-4 rounded-lg mb-4">
                      <p className="text-gray-700 font-semibold">
                        ❌ "I'll charge $0.05/word to get clients"
                      </p>
                      <p className="text-gray-700 mt-2">
                        Result: You attract low-quality clients, leave money on
                        table, build bad habits.
                      </p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="text-gray-700 font-semibold">
                        ✅ Do this: Charge your calculated rate even if it's
                        scary. Better to land 1 good client than 10 terrible
                        ones.
                      </p>
                    </div>
                  </Card>

                  <Card className="p-6 border-red-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      Mistake 3: Applying Without Samples
                    </h3>
                    <div className="bg-red-50 p-4 rounded-lg mb-4">
                      <p className="text-gray-700 font-semibold">
                        ❌ Sending proposals with no portfolio
                      </p>
                      <p className="text-gray-700 mt-2">
                        Result: Instant rejection.
                      </p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="text-gray-700 font-semibold">
                        ✅ Do this: Create 3-5 samples first, THEN apply.
                      </p>
                    </div>
                  </Card>

                  <Card className="p-6 border-red-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      Mistake 4: Writing Generic Applications
                    </h3>
                    <div className="bg-red-50 p-4 rounded-lg mb-4">
                      <p className="text-gray-700 font-semibold">
                        ❌ "Hi, I'm a writer and would love to help with your
                        project"
                      </p>
                      <p className="text-gray-700 mt-2">
                        Result: Lost in the pile with 100 identical proposals.
                      </p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="text-gray-700 font-semibold">
                        ✅ Do this: "I notice you're writing about healthcare
                        compliance. I've written 12 articles on this topic for
                        [publication] and understand your audience. Here's why
                        I'm the right fit..."
                      </p>
                    </div>
                  </Card>
                </div>
              </section>

              {/* Platform Quick-Start Guide */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Platform Quick-Start Guide
                </h2>

                <div className="space-y-6">
                  <Card className="p-6 border-blue-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      If You Choose Upwork:
                    </h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                      <li>
                        Create detailed profile (good photo, bio, samples)
                      </li>
                      <li>
                        Browse writing jobs (filter: $50+ budget, professional
                        clients)
                      </li>
                      <li>Customize 3-5 proposals DAILY</li>
                      <li>Focus on quality {">"} quantity</li>
                      <li>After 5 jobs: raise rate 10-20%</li>
                    </ul>
                  </Card>

                  <Card className="p-6 border-green-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      If You Choose Fiverr:
                    </h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                      <li>
                        Create 2-3 gigs (e.g., "Write 1000-word blog post",
                        "Copywriting package", "Blog posts with SEO
                        optimization")
                      </li>
                      <li>Price 20% higher than you think</li>
                      <li>Use gig description to show specialization</li>
                      <li>Get first 5 reviews, then raise prices</li>
                      <li>Create video intro (huge conversion boost)</li>
                    </ul>
                  </Card>

                  <Card className="p-6 border-purple-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      If You Choose Contently:
                    </h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                      <li>Compile your best 3-5 published articles</li>
                      <li>Build portfolio on your website or Medium</li>
                      <li>Apply to Contently with strong samples</li>
                      <li>Wait for vetting (2-4 weeks)</li>
                      <li>Start pitching to projects once approved</li>
                    </ul>
                  </Card>
                </div>
              </section>

              {/* Real Numbers */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Real Numbers: What Different Types of Writing Pay
                </h2>
                <p className="text-sm text-gray-500 italic mb-4">
                  Results vary. No guarantee of earnings.
                </p>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border p-3 text-left">Writing Type</th>
                        <th className="border p-3 text-left">Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {writingRates.map((row, index) => (
                        <tr
                          key={index}
                          className={
                            index % 2 === 0 ? "bg-white" : "bg-gray-50"
                          }
                        >
                          <td className="border p-3">{row.type}</td>
                          <td className="border p-3 font-semibold">
                            {row.rate}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-6 mt-6">
                  <p className="text-gray-900 font-bold text-center">
                    Bottom line: Specialization = 3-5x higher pay.
                  </p>
                </div>
              </section>

              {/* More Freelance Resources */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  More Freelance Resources
                </h2>

                <div className="space-y-4">
                  <Card className="p-4 border-slate-200">
                    <p className="text-gray-700">
                      <strong>Need to build an audience?</strong> Review the{" "}
                      <Link
                        href="/blog/substack-alternatives"
                        className="text-emerald-700 font-medium hover:underline"
                      >
                        9 Best Substack Alternatives
                      </Link>{" "}
                      or compare{" "}
                      <Link
                        href="/blog/beehiiv-vs-substack"
                        className="text-emerald-700 font-medium hover:underline"
                      >
                        Beehiiv vs Substack
                      </Link>
                      .
                    </p>
                  </Card>
                  <Card className="p-4 border-slate-200">
                    <p className="text-gray-700">
                      <strong>Need to deliver marketing assets?</strong> Check
                      out our guide to the{" "}
                      <Link
                        href="/blog/free-canva-alternatives"
                        className="text-emerald-700 font-medium hover:underline"
                      >
                        7 Best Free Canva Alternatives
                      </Link>
                      .
                    </p>
                  </Card>
                  <Card className="p-4 border-slate-200">
                    <p className="text-gray-700">
                      <strong>Not sure what to charge?</strong> Use our free{" "}
                      <Link
                        href="/freelance-rate-calculator"
                        className="text-emerald-700 font-medium hover:underline"
                      >
                        Freelance Rate Calculator
                      </Link>{" "}
                      before applying.
                    </p>
                  </Card>
                </div>
              </section>

              {/* Call-to-Action */}
              <section>
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-6 text-center">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Ready to start earning as a freelance writer?
                  </h2>
                  <div className="space-y-3">
                    <p className="text-gray-700">
                      ✅ First, calculate what you should charge using our free{" "}
                      <Link
                        href="/freelance-rate-calculator"
                        className="text-blue-600 hover:underline font-semibold"
                      >
                        Freelance Rate Calculator
                      </Link>
                    </p>
                    <p className="text-gray-700">
                      ✅ Then, compare platforms using our{" "}
                      <Link
                        href="/blog/upwork-fiverr-freelancer-comparison"
                        className="text-blue-600 hover:underline font-semibold"
                      >
                        Upwork vs Fiverr vs Freelancer guide
                      </Link>
                    </p>
                    <p className="text-gray-700">
                      ✅ Join 1,000+ freelancers in SideStackers (get weekly
                      writing income strategies and platform tips)
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link href="/freelance-rate-calculator">
                      <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                        Calculate Your Writing Rate Now
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </section>

              <GetPaidKitPromo />

              {/* FAQs */}
              <section className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-2">
                      Can you make a living on freelance writing platforms?
                    </h3>
                    <p className="text-gray-700">
                      Yes, but only if you avoid content mills and target Tier 1
                      and Tier 2 platforms like Contently, LinkedIn, and Upwork
                      where clients pay $50-$150+/hour.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-2">
                      Which platform is best for beginners with no experience?
                    </h3>
                    <p className="text-gray-700">
                      Fiverr and WriterAccess are the fastest ways to get your
                      first paid writing job, though the starting pay is lower
                      ($20-$30/hour).
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-2">
                      Do I need a portfolio to get accepted?
                    </h3>
                    <p className="text-gray-700">
                      To get on premium platforms like Contently, yes. But you
                      can start on Upwork or Fiverr with just 2-3 sample
                      articles written on your own blog or Medium.
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Engagement Section */}
          <div className="mt-8 flex items-center justify-between border-t pt-6">
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Heart className="w-4 h-4 mr-2" />0 Likes
              </Button>
              <Button variant="outline" size="sm">
                <MessageCircle className="w-4 h-4 mr-2" />0 Comments
              </Button>
            </div>
            <Button
              variant="default"
              size="sm"
              className="bg-purple-600 hover:bg-purple-700"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share Post
            </Button>
          </div>
        </article>

        {/* Related Posts */}
        <section className="space-y-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Related Posts
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <div className="p-6">
                <Badge
                  variant="outline"
                  className="text-purple-700 border-purple-300 mb-3"
                >
                  Finance
                </Badge>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  Upwork vs Fiverr vs Freelancer: Which Platform Pays the Most?
                </h4>
                <p className="text-gray-600 text-sm mb-4">
                  Compare Upwork, Fiverr, and Freelancer for freelancers:
                  platform fees, payment speed, pros & cons, real earning
                  potential.
                </p>
                <Link href="/blog/upwork-fiverr-freelancer-comparison">
                  <Button variant="outline" size="sm">
                    Read More
                  </Button>
                </Link>
              </div>
            </Card>
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <div className="p-6">
                <Badge
                  variant="outline"
                  className="text-green-700 border-green-300 mb-3"
                >
                  Finance
                </Badge>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  How to Calculate Your Freelance Rate (2026 Guide)
                  Clients?
                </h4>
                <p className="text-gray-600 text-sm mb-4">
                  Stop underpricing yourself. Use our free calculator to
                  determine your exact rate.
                </p>
                <Link href="/blog/freelance-rate-calculator-post">
                  <Button variant="outline" size="sm">
                    Read More
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </section>
      </PostShell>
    </>
  );
}
