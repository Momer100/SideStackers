import type { Metadata } from 'next';
import { postMetadata } from '@/lib/blog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Share2, Heart, MessageCircle, TrendingUp, DollarSign, Target, Zap, Shield, Star, CheckCircle, ExternalLink, BarChart3, Users, Award } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PostShell } from '@/components/blog/post-shell';
import { GetPaidKitPromo } from '@/components/LeadMagnet/GetPaidKitPromo';

const ogImage = `https://www.sidestackers.com/blog/upwork-fiverr-freelancer-comparison/opengraph-image`;

const post = {
  title: "Upwork vs Fiverr vs Freelancer: Which Platform Pays the Most?",
  description: "Compare Upwork, Fiverr, and Freelancer for freelancers: platform fees, payment speed, pros & cons, real earning potential. Read before you choose where to work.",
  category: "Finance",
  readTime: "14 min read",
  publishedAt: "2026-01-16",
  updatedAt: "2026-01-16",
  author: "Momer",
  slug: "upwork-fiverr-freelancer-comparison",
  keywords: [
    "upwork vs fiverr",
    "freelancer.com review",
    "best freelance platforms",
    "freelance platform comparison",
    "upwork fees",
    "fiverr fees",
    "freelancer fees",
    "where to find freelance work",
    "highest paying freelance sites"
  ]
};

export const metadata = postMetadata('upwork-fiverr-freelancer-comparison');

export default function PlatformComparisonPost() {
  const platforms = [
    {
      name: "Fiverr",
      color: "from-green-500 to-emerald-600",
      icon: <Star className="w-5 h-5" />,
      bestFor: "Quick jobs, creative work, repeatable services",
      pros: [
        "Fast setup. Simple. Gig automation",
        "Global buyer pool. Recurring gigs",
        "Fiverr Pro/Level system to stand out"
      ],
      cons: [
        "20% fee on ALL gigs",
        "Lower rates. Gig saturation = tough for newbies",
        "Harder to stand out unless you hustle reviews"
      ]
    },
    {
      name: "Upwork",
      color: "from-blue-500 to-indigo-600",
      icon: <Target className="w-5 h-5" />,
      bestFor: "Bigger projects, hourly work, ongoing contracts",
      pros: [
        "Best for long-term clients. Higher earning potential",
        "Better payment protection. Project variety",
        "Milestones. Established clients"
      ],
      cons: [
        "More 'bidding fatigue'",
        "Connect tokens needed to apply",
        "10-15% fee"
      ]
    },
    {
      name: "Freelancer.com",
      color: "from-purple-500 to-pink-600",
      icon: <Users className="w-5 h-5" />,
      bestFor: "Wide range of skills, one-offs and long-term work",
      pros: [
        "Huge variety. Easy global entry",
        "Contests for creatives",
        "Low buyer fees"
      ],
      cons: [
        "Race to the bottom pricing",
        "Lots of scams, fewer enforced standards",
        "Lower rates, fierce competition"
      ]
    }
  ];

  const feesData = [
    { platform: "Fiverr", freelancerFee: "20% flat", buyerFee: "5.5% + $3.50 < $100", paymentModel: "Gig, fixed-price", payoutSpeed: "7-14 days" },
    { platform: "Upwork", freelancerFee: "10-15% (was tiered)", buyerFee: "5%", paymentModel: "Contract (hourly/fixed)", payoutSpeed: "5-10 days after approval" },
    { platform: "Freelancer", freelancerFee: "10% or $5 (min)", buyerFee: "~3%", paymentModel: "Bidding, contests", payoutSpeed: "2-7 days" }
  ];

  const featureData = [
    { feature: "Signup barrier", fiverr: "Easiest", upwork: "Moderate (profile needed)", freelancer: "Easy" },
    { feature: "Commission rate", fiverr: "20%", upwork: "10-15%", freelancer: "10% (min $5)" },
    { feature: "Buyer fees", fiverr: "5.5%", upwork: "5%", freelancer: "~3%" },
    { feature: "Best for", fiverr: "Gigs, creative, small jobs", upwork: "Long-term, hourly, complex", freelancer: "One-off, global, price-driven" },
    { feature: "Minimum payout", fiverr: "$5", upwork: "$100", freelancer: "$30 (typical)" },
    { feature: "Escrow/pay protection", fiverr: "Yes", upwork: "Yes", freelancer: "Yes" },
    { feature: "Recurring payments", fiverr: "Subscriptions, retainer gigs", upwork: "Hourly contracts", freelancer: "Some, via milestones" },
    { feature: "Review system", fiverr: "Level-based", upwork: "JSS, feedback", freelancer: "Stars, Preferred status" },
    { feature: "Affiliate potential", fiverr: "High", upwork: "High", freelancer: "Medium" }
  ];

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": ["BlogPosting", "Article"],
    "headline": post.title,
    "description": post.description,
    "datePublished": post.publishedAt,
    "dateModified": post.updatedAt,
    "author": {
      "@type": "Person",
      "name": post.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "SideStackers",
      "url": "https://www.sidestackers.com",
      "logo": {
        "@type": "ImageObject",
        "url": ogImage
      }
    },
    "image": ogImage,
    "keywords": post.keywords?.join(', ') || "",
    "url": `https://www.sidestackers.com/blog/${post.slug}`,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.sidestackers.com/blog/${post.slug}`
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Which freelance platform has the lowest fees?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Freelancer.com has the lowest base commission at 10% (or $5 minimum). Upwork charges a flat 10-15%, while Fiverr charges the highest at a flat 20% commission on all gigs."
        }
      },
      {
        "@type": "Question",
        "name": "Which platform is best for freelance beginners?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Fiverr is generally the easiest for beginners because it uses a 'productized' gig model where clients come to you, requiring no bidding or proposal writing."
        }
      },
      {
        "@type": "Question",
        "name": "Can you make a full-time living on Upwork or Fiverr?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Top freelancers on Upwork frequently earn over $100,000 per year by securing long-term, hourly contracts with established B2B clients."
        }
      }
    ]
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Choose the Right Freelance Platform",
    "description": "A step-by-step guide to selecting the best freelance platform to maximize your earnings.",
    "step": [
      {
        "@type": "HowToStep",
        "name": "Evaluate Your Service Type",
        "text": "Determine if your work is a quick, repeatable service (best for Fiverr) or a complex, long-term project requiring interviews (best for Upwork)."
      },
      {
        "@type": "HowToStep",
        "name": "Calculate Your Target Rate",
        "text": "Factor in the platform's commission fee (10% to 20%) to ensure your take-home pay meets your minimum living requirements."
      },
      {
        "@type": "HowToStep",
        "name": "Target Your Ideal Client Base",
        "text": "Choose Upwork if you want funded US/EU businesses, or Freelancer.com if you want high-volume international gigs."
      },
      {
        "@type": "HowToStep",
        "name": "Build Your specialized Profile",
        "text": "Create a profile strictly tailored to ONE niche to stand out against generalists in the platform's search algorithm."
      }
    ]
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
              Platform fees
            </Badge>
            <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
              Earning potential
            </Badge>
            <Badge variant="secondary" className="bg-orange-100 text-orange-800">
              Best platform fit
            </Badge>
          </div>

          {/* Featured Image */}
          <div className="mb-8">
            <div className="bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-600 h-64 rounded-lg flex items-center justify-center">
              <div className="text-white text-center">
                <BarChart3 className="w-16 h-16 mx-auto mb-4" />
                <p className="text-xl font-semibold">Platform Comparison</p>
              </div>
            </div>
          </div>

          {/* Article Body */}
          <div className="prose prose-lg max-w-none">
            <div className="bg-white rounded-lg p-8 shadow-sm space-y-8">
              {/* Introduction */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">The Ultimate Showdown</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Choosing the right freelance platform is a make-or-break decision for your income this year. Whether you're a new freelancer or scaling up, understanding which site offers the best rates, easiest clients, and the lowest platform fees is critical.
                </p>
                <p className="text-gray-700 leading-relaxed mt-4">
                  Freelancers who run their business across all three platforms consistently find the same thing: they serve completely different stages of your career, and picking the wrong one is the #1 reason freelancers burn out.
                </p>
                <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 mt-6 rounded-r-lg">
                  <p className="text-emerald-800 font-semibold mb-2">Editor's Note: The 2026 Shift</p>
                  <p className="text-emerald-700 text-sm m-0">
                    The landscape changed dramatically this year. Upwork shifted toward B2B retainers. Fiverr became a productized service engine. Freelancer.com doubled down on low-cost volume. Here is exactly how to play the new algorithm on each platform.
                  </p>
                </div>
              </section>

              <GetPaidKitPromo />

              {/* Platform Overview */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">The Holy Trinity of Freelancing</h2>

                <div className="grid md:grid-cols-3 gap-6">
                  {platforms.map((platform, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                      <CardHeader className="text-center">
                        <div className={`w-12 h-12 bg-gradient-to-r ${platform.color} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                          {platform.icon}
                        </div>
                        <CardTitle className="text-xl text-gray-900">{platform.name}</CardTitle>
                        <p className="text-sm text-gray-600 mt-2">{platform.bestFor}</p>
                      </CardHeader>
                      <CardContent>
                        <div className="text-center">
                          <p className="text-gray-700 text-sm mb-4">
                            Payment flow: Buyer pays up front, platform holds funds in escrow, then pays freelancer after delivery.
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* Fees Comparison */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Fees, Commissions, and Hidden Costs</h2>

                <div className="space-y-6">
                  <Card className="p-6 border-green-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                      <Star className="w-5 h-5 mr-2 text-green-600" />
                      Fiverr
                    </h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                      <li><strong>Flat 20% commission</strong> charged on every gig</li>
                      <li><strong>Buyer fee:</strong> 5.5% (plus $3.50 if the gig price is {'<'} $100)</li>
                      <li><strong>No subscription required</strong> to start</li>
                      <li><strong>Pro sellers</strong> may access higher-tier features, but commission remains 20%</li>
                    </ul>
                  </Card>

                  <Card className="p-6 border-blue-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                      <Target className="w-5 h-5 mr-2 text-blue-600" />
                      Upwork
                    </h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                      <li><strong>Standard 10-15% commission</strong> on all contracts (was tiered, now simplified)</li>
                      <li><strong>Buyer fee:</strong> 5% processing on every contract</li>
                      <li><strong>No charge for proposals</strong> but "Connects" (bidding tokens) may cost extra after initial free allotment</li>
                      <li><strong>Discounts:</strong> Top Rated status or special programs may drop freelancer fees for featured jobs</li>
                    </ul>
                  </Card>

                  <Card className="p-6 border-purple-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                      <Users className="w-5 h-5 mr-2 text-purple-600" />
                      Freelancer.com
                    </h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                      <li><strong>Fixed-price jobs:</strong> 10% or $5 (whichever is greater)</li>
                      <li><strong>Contests:</strong> 10% of the winning bid or $5 minimum</li>
                      <li><strong>Hourly jobs:</strong> 10%</li>
                      <li><strong>Preferred program:</strong> Certain "high-value" gigs take 15%</li>
                      <li><strong>Buyer fee:</strong> ~3% (cheaper than Upwork/Fiverr for clients)</li>
                    </ul>
                  </Card>
                </div>
              </section>

              {/* Fees Comparison Table */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Platform Fees Comparison Table</h2>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border p-3 text-left">Platform</th>
                        <th className="border p-3 text-left">Freelancer Fee</th>
                        <th className="border p-3 text-left">Buyer Fee</th>
                        <th className="border p-3 text-left">Payment Model</th>
                        <th className="border p-3 text-left">Payout Speed</th>
                      </tr>
                    </thead>
                    <tbody>
                      {feesData.map((row, index) => (
                        <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="border p-3 font-semibold">{row.platform}</td>
                          <td className="border p-3">{row.freelancerFee}</td>
                          <td className="border p-3">{row.buyerFee}</td>
                          <td className="border p-3">{row.paymentModel}</td>
                          <td className="border p-3">{row.payoutSpeed}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* ─── INFOGRAPHIC 1 ─── */}
                <figure className="my-10 relative not-prose">
                  <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-amber-500/10 rounded-xl blur-2xl -z-10" />
                  <Image
                    src="/images/blog/upwork-fiverr-freelancer-comparison/freelance-platform-fees.png"
                    alt="Upwork vs Fiverr vs Freelancer.com platform fees 2026: Freelancer.com 10% commission (lowest, ~3% buyer fee, $30 min payout, 2-7 day payout), Upwork 10-15% (5% buyer fee, $100 min, 5-10 days), Fiverr 20% (5.5% buyer fee, $5 min, 7-14 days)"
                    width={1200} height={1200}
                    className="rounded-xl border border-slate-200 shadow-xl m-0 w-full"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-3 font-medium">
                    Fiverr&apos;s flat 20% commission is double Freelancer.com&apos;s and tops Upwork&apos;s 10–15%.
                  </figcaption>
                </figure>
              </section>

              {/* Workflow & Client Types */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Workflow & Client Types</h2>

                <div className="space-y-4">
                  <Card className="p-4 border-green-200">
                    <h3 className="font-semibold text-gray-900 mb-2">Fiverr: Best for "productized services"</h3>
                    <p className="text-gray-600 text-sm">
                      No proposals, buyers just order from a menu. Super fast for simple work but not ideal for custom/complex projects.
                    </p>
                  </Card>

                  <Card className="p-4 border-blue-200">
                    <h3 className="font-semibold text-gray-900 mb-2">Upwork: Proposals, interviews, contracts</h3>
                    <p className="text-gray-600 text-sm">
                      Designed for ongoing, nuanced, or larger-scale work. More professional B2B focus, but requires more effort up front to win work.
                    </p>
                  </Card>

                  <Card className="p-4 border-purple-200">
                    <h3 className="font-semibold text-gray-900 mb-2">Freelancer.com: Bidding/auction model</h3>
                    <p className="text-gray-600 text-sm">
                      Often very price-competitive. Lots of international jobs and one-offs. Best if you're starting in a low cost-of-living region, or want to try lots of small projects to build reputation.
                    </p>
                  </Card>
                </div>
              </section>

              {/* Quality & Vetting */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Quality & Vetting</h2>

                <div className="grid md:grid-cols-3 gap-4">
                  <Card className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Target className="w-4 h-4 mr-2 text-blue-600" />
                      Upwork
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Talent is measured by Job Success Score (JSS), earnings history, client feedback, and "Expert-Vetted" badges for top 1%.
                    </p>
                  </Card>

                  <Card className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Star className="w-4 h-4 mr-2 text-green-600" />
                      Fiverr
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Sellers move up from New → Level 1 → Level 2 → Top Rated, with a select group as Fiverr Pro (vetted, premium tier).
                    </p>
                  </Card>

                  <Card className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Users className="w-4 h-4 mr-2 text-purple-600" />
                      Freelancer.com
                    </h3>
                    <p className="text-gray-600 text-sm">
                      No official vetting, but contests and Preferred Program flag better performers. Watch for aggressive underbidding and buyer scams (do your own vetting!).
                    </p>
                  </Card>
                </div>
              </section>

              {/* Earning Potential */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Who Earns More? Earning Potential by Platform</h2>
                <p className="text-sm text-gray-500 italic mb-6">
                  Results vary. No guarantee of earnings.
                </p>

                {/* ─── INFOGRAPHIC 2 ─── */}
                <figure className="my-10 relative not-prose">
                  <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-rose-500/10 rounded-xl blur-2xl -z-10" />
                  <Image
                    src="/images/blog/upwork-fiverr-freelancer-comparison/freelance-platform-take-home.png"
                    alt="What freelancers keep on a $1,000 project after platform commission: Freelancer.com $900 (10% fee), Upwork $850-900 (10-15% fee), Fiverr $800 (20% fee)"
                    width={1200} height={1200}
                    className="rounded-xl border border-slate-200 shadow-xl m-0 w-full"
                  />
                  <figcaption className="text-center text-sm text-gray-500 mt-3 font-medium">
                    On the same $1,000 project, Fiverr&apos;s 20% fee costs you $100–200 more than Freelancer.com or Upwork.
                  </figcaption>
                </figure>

                <div className="space-y-6">
                  <Card className="p-6 border-blue-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                      <Target className="w-5 h-5 mr-2 text-blue-600" />
                      Upwork
                    </h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                      <li>Long-term projects and hourly gigs pay the most</li>
                      <li>Many top freelancers on Upwork earn $100,000+/year on long-term contracts in tech, business, and design</li>
                      <li>Hourly contracts = Stability and predictable payouts</li>
                      <li>Easier to raise rates once you've got strong reviews</li>
                    </ul>
                  </Card>

                  <Card className="p-6 border-green-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                      <Star className="w-5 h-5 mr-2 text-green-600" />
                      Fiverr
                    </h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                      <li>Best for quick, repeatable wins</li>
                      <li>$20-$100/hour is typical for solid sellers; pros can reach $3,000-$10,000/month, but most gigs start cheap</li>
                      <li>20% platform cut often stings for higher-value work</li>
                    </ul>
                  </Card>

                  <Card className="p-6 border-purple-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                      <Users className="w-5 h-5 mr-2 text-purple-600" />
                      Freelancer.com
                    </h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                      <li>Small projects dominate</li>
                      <li>Most active in entry-level gigs, but good for international freelancers or building up a portfolio</li>
                      <li>Rates are lower, but competition is fierce</li>
                    </ul>
                  </Card>
                </div>
              </section>

              {/* Pros & Cons Comparison */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Pros & Cons: At a Glance</h2>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border p-3 text-left">Feature</th>
                        <th className="border p-3 text-left">Fiverr</th>
                        <th className="border p-3 text-left">Upwork</th>
                        <th className="border p-3 text-left">Freelancer</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border p-3 font-semibold">Pros</td>
                        <td className="border p-3">
                          <ul className="list-disc list-inside text-sm">
                            <li>Fast setup. Simple. Gig automation</li>
                            <li>Global buyer pool. Recurring gigs</li>
                            <li>Fiverr Pro/Level system to stand out</li>
                            <li>Lower buyer friction</li>
                          </ul>
                        </td>
                        <td className="border p-3">
                          <ul className="list-disc list-inside text-sm">
                            <li>Best for long-term clients. Higher earning potential</li>
                            <li>Better payment protection. Project variety</li>
                            <li>Milestones</li>
                            <li>Established clients</li>
                          </ul>
                        </td>
                        <td className="border p-3">
                          <ul className="list-disc list-inside text-sm">
                            <li>Huge variety. Easy global entry</li>
                            <li>Contests for creatives</li>
                            <li>Low buyer fees</li>
                          </ul>
                        </td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border p-3 font-semibold">Cons</td>
                        <td className="border p-3">
                          <ul className="list-disc list-inside text-sm">
                            <li>20% fee on ALL gigs</li>
                            <li>Lower rates. Gig saturation = tough for newbies</li>
                            <li>Harder to stand out unless you hustle reviews</li>
                          </ul>
                        </td>
                        <td className="border p-3">
                          <ul className="list-disc list-inside text-sm">
                            <li>More "bidding fatigue"</li>
                            <li>Connect tokens needed to apply</li>
                            <li>10-15% fee</li>
                          </ul>
                        </td>
                        <td className="border p-3">
                          <ul className="list-disc list-inside text-sm">
                            <li>Race to the bottom pricing</li>
                            <li>Lots of scams, fewer enforced standards</li>
                            <li>Lower rates, fierce competition</li>
                          </ul>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Payment & Withdrawal Speed */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Payment & Withdrawal Speed</h2>

                <div className="grid md:grid-cols-3 gap-4">
                  <Card className="p-4 text-center">
                    <h3 className="font-semibold text-gray-900 mb-2">Fiverr</h3>
                    <p className="text-gray-600 text-sm">
                      Funds clear 7-14 days after order is marked complete
                    </p>
                  </Card>

                  <Card className="p-4 text-center">
                    <h3 className="font-semibold text-gray-900 mb-2">Upwork</h3>
                    <p className="text-gray-600 text-sm">
                      Hourly = paid weekly, funds available 10 days later. Fixed price = payment after each milestone, available after 5 days
                    </p>
                  </Card>

                  <Card className="p-4 text-center">
                    <h3 className="font-semibold text-gray-900 mb-2">Freelancer.com</h3>
                    <p className="text-gray-600 text-sm">
                      Payouts can be as fast as 2 days (paid membership), but usually 5-7 days after withdrawal request
                    </p>
                  </Card>
                </div>
              </section>

              {/* How to Decide */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">How to Decide: When to Use Each Platform</h2>

                <div className="space-y-4">
                  <Card className="p-4 border-green-200">
                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Star className="w-4 h-4 mr-2 text-green-600" />
                      Use Fiverr if:
                    </h3>
                    <p className="text-gray-600 text-sm">
                      You want fast, "productized" gigs and quick buyer decisions, or you're just starting out and want easy first clients.
                    </p>
                  </Card>

                  <Card className="p-4 border-blue-200">
                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Target className="w-4 h-4 mr-2 text-blue-600" />
                      Use Upwork if:
                    </h3>
                    <p className="text-gray-600 text-sm">
                      You want high-end projects, long-term clients, or plan to build a serious freelance business with scalable income.
                    </p>
                  </Card>

                  <Card className="p-4 border-purple-200">
                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Users className="w-4 h-4 mr-2 text-purple-600" />
                      Use Freelancer if:
                    </h3>
                    <p className="text-gray-600 text-sm">
                      You want a variety of quick projects, are comfortable bidding low and winning on volume, or are outside the US, UK, or EU and want maximum market diversity.
                    </p>
                  </Card>
                </div>
              </section>

              {/* Platform Feature Table */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Platform Feature Table</h2>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border p-3 text-left">Feature</th>
                        <th className="border p-3 text-left">Fiverr</th>
                        <th className="border p-3 text-left">Upwork</th>
                        <th className="border p-3 text-left">Freelancer.com</th>
                      </tr>
                    </thead>
                    <tbody>
                      {featureData.map((row, index) => (
                        <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="border p-3 font-semibold">{row.feature}</td>
                          <td className="border p-3">{row.fiverr}</td>
                          <td className="border p-3">{row.upwork}</td>
                          <td className="border p-3">{row.freelancer}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* SEO Opportunity */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">SEO Opportunity: What Keywords These Pages Hit</h2>

                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="p-4">
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      <li>"upwork vs fiverr" (1,900 searches/mo)</li>
                      <li>"fiverr vs upwork vs freelancer" (210)</li>
                      <li>"fiverr vs upwork" (1,300)</li>
                    </ul>
                  </Card>
                  <Card className="p-4">
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      <li>"upwork vs freelancer" (700)</li>
                      <li>"best freelance platform for [skill]" (long tail by role)</li>
                    </ul>
                  </Card>
                </div>
              </section>

              {/* Internal Links */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Internal Links (for SEO Power)</h2>

                <div className="space-y-4">
                  <Card className="p-4">
                    <p className="text-gray-700">
                      <Link href="/freelance-rate-calculator" className="text-blue-600 hover:underline">
                        Link to Freelance Rate Calculator
                      </Link> in "Commission breakdown" and "How much should you charge" sections.
                      Also see our detailed guide: <Link href="/blog/freelance-rate-calculator-post" className="text-blue-600 hover:underline">How to Calculate Your Freelance Rate</Link>
                    </p>
                  </Card>
                  <Card className="p-4">
                    <p className="text-gray-700">
                      <Link href="/blog/best-freelance-writing-platforms" className="text-blue-600 hover:underline">
                        Link to Freelance Writing Platforms
                      </Link> in platform-specific earning examples.
                    </p>
                  </Card>
                  <Card className="p-4">
                    <p className="text-gray-700">
                      <Link href="/income-tracker-calculator" className="text-blue-600 hover:underline">
                        Link to Income Tracker Calculator
                      </Link> for tracking multiple income sources.
                    </p>
                  </Card>
                </div>
              </section>

              {/* Conclusion */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Conclusion: Which Platform Pays the Most?</h2>

                <div className="space-y-4">
                  <Card className="p-4 border-green-200">
                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Star className="w-4 h-4 mr-2 text-green-600" />
                      If you're new or want fast, easy gigs:
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Fiverr is your best bet—just watch the 20% fee, start with small productized gigs, and focus on reviews.
                    </p>
                  </Card>

                  <Card className="p-4 border-blue-200">
                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Target className="w-4 h-4 mr-2 text-blue-600" />
                      If you want serious, scalable income:
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Upwork wins—higher rates, project variety, better payment protection. Build your profile and focus on client relationships.
                    </p>
                  </Card>

                  <Card className="p-4 border-purple-200">
                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Users className="w-4 h-4 mr-2 text-purple-600" />
                      If you want to experiment and try a wide range:
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Freelancer.com lets you bid low and get work, but be aware of tough competition and lower rates.
                    </p>
                  </Card>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-6 mt-6">
                  <p className="text-gray-700 mb-4">
                    <strong>No single platform wins for EVERYONE.</strong> The best freelancers often mix: they start on Fiverr/Upwork, build a client base, shift their best clients off-platform, and optimize as they go.
                  </p>
                  <div className="text-center">
                    <p className="text-gray-900 font-bold text-lg mb-4">
                      Ready to know what you should REALLY charge on any platform?
                    </p>
                    <Link href="/freelance-rate-calculator">
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                        Use Our Freelance Rate Calculator
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </section>

              {/* FAQs */}
              <section className="mb-0">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
                <div className="space-y-4">
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-2">Which freelance platform has the lowest fees?</h3>
                    <p className="text-gray-700">Freelancer.com has the lowest base commission at 10% (or $5 min). Upwork charges 10-15%, while Fiverr takes the highest cut at a flat 20% on all gigs.</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-2">Which platform is best for freelance beginners?</h3>
                    <p className="text-gray-700">Fiverr is generally the easiest for beginners because it uses a 'productized' gig model where clients come to you, requiring no bidding or proposal writing.</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-2">Can you make a full-time living on Upwork or Fiverr?</h3>
                    <p className="text-gray-700">Yes. Top freelancers on Upwork frequently earn over $100,000 per year by securing long-term, hourly contracts with established B2B clients.</p>
                  </div>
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

        {/* Related Posts */}
        <section className="space-y-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Related Posts</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <div className="p-6">
                <Badge variant="outline" className="text-green-700 border-green-300 mb-3">
                  Finance
                </Badge>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  How to Calculate Your Freelance Rate (2026 Guide)
                </h4>
                <p className="text-gray-600 text-sm mb-4">
                  Stop underpricing yourself. Use our free calculator to determine your exact rate.
                </p>
                <Link href="/blog/freelance-rate-calculator-post">
                  <Button variant="outline" size="sm">
                    Read More
                  </Button>
                </Link>
              </div>
            </Card>
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <div className="p-6">
                <Badge variant="outline" className="text-blue-700 border-blue-300 mb-3">
                  Finance
                </Badge>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  Best Freelance Writing Platforms: Where Writers Actually Earn Money
                </h4>
                <p className="text-gray-600 text-sm mb-4">
                  Compare 15 writing platforms with real rates, fees, and which ones pay best.
                </p>
                <Link href="/blog/best-freelance-writing-platforms">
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
