import type { Metadata } from 'next';
import { postMetadata } from '@/lib/blog';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Share2, Heart, MessageCircle, TrendingUp, DollarSign, Target, Zap, Shield, Star, CheckCircle, ExternalLink, Calculator } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PostShell } from '@/components/blog/post-shell';
import { GetPaidKitPromo } from '@/components/LeadMagnet/GetPaidKitPromo';

const ogImage = `https://www.sidestackers.com/blog/freelance-rate-calculator-post/opengraph-image`;

const post = {
  title: "How to Calculate Your Freelance Rate (2026 Guide)",
  description: "Learn how to calculate your freelance rate step by step: income goal, expenses, taxes, and billable hours — plus a free calculator that does the math for you.",
  category: "Finance",
  readTime: "12 min read",
  publishedAt: "2026-01-16",
  updatedAt: "2026-07-07",
  author: "Momer",
  slug: "freelance-rate-calculator-post",
  keywords: [
    "how to calculate freelance rate",
    "how to set freelance rates",
    "freelance pricing guide",
    "hourly rate calculator",
    "freelance pricing psychology",
    "what to charge clients",
    "freelance business pricing",
    "setting freelance rates"
  ]
};

export const metadata = postMetadata('freelance-rate-calculator-post');

export default function FreelanceRateCalculatorPost() {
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
        "name": "How do I calculate my freelance hourly rate?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Add your desired annual income, annual business expenses, and taxes. Divide that total by the number of billable hours you plan to work per year (accounting for 4-6 weeks of time off/vacation). Finally, adjust the rate by dividing it by (1 - your platform's commission fee percentage)."
        }
      },
      {
        "@type": "Question",
        "name": "How many billable hours does a freelancer work per week?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most full-time freelancers can reasonably sustain 20-25 billable hours per week. The remaining 15-20 hours are consumed by non-billable administration, pitching, invoicing, accounting, and email management."
        }
      },
      {
        "@type": "Question",
        "name": "Should I lower my freelance rate if I have no experience?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. Underpricing yourself signals low quality to high-paying clients and attracts difficult, price-sensitive buyers. Instead, charge your calculated rate but offer risk-reversing guarantees, early discounts for a portfolio piece, or highly specific niche expertise."
        }
      }
    ]
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Calculate Your Minimum Freelance Rate",
    "description": "A step-by-step mathematical formula to calculate the exact hourly rate you must charge to hit your annual income goals.",
    "step": [
      {
        "@type": "HowToStep",
        "name": "Define Desired Annual Income",
        "text": "Establish the exact take-home amount needed for your survival costs, savings, investments, and desired lifestyle."
      },
      {
        "@type": "HowToStep",
        "name": "Determine Realistic Billable Hours",
        "text": "Subtract admin time from your work week. A standard full-time week yields about 20-25 true billable hours."
      },
      {
        "@type": "HowToStep",
        "name": "Calculate Monthly Business Expenses",
        "text": "Add up your software subscriptions, equipment depreciation, home office costs, insurance, and marketing."
      },
      {
        "@type": "HowToStep",
        "name": "Adjust for Platform Commission Fees",
        "text": "If you use Upwork (10-15%) or Fiverr (20%), increase your gross hourly calculation to cover their cut."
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
            <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
              Pricing psychology
            </Badge>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
              Income goals
            </Badge>
            <Badge variant="secondary" className="bg-orange-100 text-orange-800">
              Rate strategy
            </Badge>
          </div>

          {/* Featured Image */}
          <div className="mb-8">
            <div className="bg-gradient-to-br from-emerald-400 via-teal-500 to-green-600 h-64 rounded-lg flex items-center justify-center">
              <div className="text-white text-center">
                <Calculator className="w-16 h-16 mx-auto mb-4" />
                <p className="text-xl font-semibold">Calculate Your Rate</p>
              </div>
            </div>
          </div>

          {/* Article Body */}
          <div className="prose prose-lg max-w-none">
            <div className="bg-white rounded-lg p-8 shadow-sm space-y-8">
              {/* Introduction */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">The Truth About Freelance Pricing That Nobody Tells You</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Many freelancers start at $25/hour.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Staying busy, clients are happy, money is coming in. But then comes the math.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  After expenses, time off, unpaid admin work, and accounting for less than 100% billable time — the effective rate is often closer to $12/hour. Less than minimum wage in many states.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  That changes when the actual number gets calculated.
                </p>
                <p className="text-gray-700 leading-relaxed mt-4">
                  Turns out, underpricing by that margin can leave $60,000+ on the table annually.
                </p>
                <p className="text-gray-700 leading-relaxed mt-4">
                  If you're a freelancer, consultant, or independent contractor, you've probably felt this frustration too. Maybe you're charging what "seems reasonable" without actually knowing if it covers your costs and goals. Or maybe you're charging what competitors charge, not realizing they might be underpriced too.
                </p>
                <p className="text-sm text-gray-500 italic mt-4">
                  Results vary. No guarantee of earnings.
                </p>
              </section>

              <GetPaidKitPromo />

              {/* The Problem */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Here's the problem: Most freelancers price based on emotions, not math.</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We price based on:
                </p>
                <div className="space-y-4">
                  <Card className="p-4 border-red-200">
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Shield className="w-5 h-5 mr-2 text-red-600" />
                      Fear
                    </h4>
                    <p className="text-gray-600 text-sm">"If I charge too much, I'll scare clients away"</p>
                  </Card>
                  <Card className="p-4 border-orange-200">
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Star className="w-5 h-5 mr-2 text-orange-600" />
                      Imposter syndrome
                    </h4>
                    <p className="text-gray-600 text-sm">"I'm not experienced enough to charge premium rates"</p>
                  </Card>
                  <Card className="p-4 border-blue-200">
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Target className="w-5 h-5 mr-2 text-blue-600" />
                      Comparison
                    </h4>
                    <p className="text-gray-600 text-sm">"My competition charges $40/hour, so I should too"</p>
                  </Card>
                  <Card className="p-4 border-purple-200">
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Zap className="w-5 h-5 mr-2 text-purple-600" />
                      Desperation
                    </h4>
                    <p className="text-gray-600 text-sm">"I need work badly, so I'll accept anything"</p>
                  </Card>
                </div>
                <p className="text-gray-700 leading-relaxed mt-4">
                  None of these are valid pricing strategies.
                </p>
                <p className="text-gray-700 leading-relaxed mt-4">
                  What if instead, you priced based on actual numbers? Your desired income. Your actual expenses. The hours you can realistically bill.
                </p>
                <p className="text-gray-700 leading-relaxed mt-4">
                  That's exactly what this freelance rate calculator does.
                </p>
              </section>

              {/* Why Calculators Matter */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Freelance Rate Calculators Matter (And Why Most Suck)</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Before building this calculator, we reviewed the existing ones online.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Most were terrible.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  They either:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                  <li>Only calculated hourly rate (missing project-based pricing)</li>
                  <li>Ignored non-billable time (making results unrealistic)</li>
                  <li>Didn't account for taxes (leaving you short come tax season)</li>
                  <li>Assumed full-time freelancing (ignoring part-time hustlers)</li>
                  <li>Were overly complicated (10+ fields, confusing jargon)</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  We wanted something different. Something that actually works.
                </p>
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500 p-6 mt-4">
                  <p className="text-gray-700">
                    <strong>The calculator we built takes into account:</strong>
                  </p>
                  <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                    <li>✅ Your desired annual income (your actual goal)</li>
                    <li>✅ Hours you can actually bill (realistic, not theoretical)</li>
                    <li>✅ Weeks you work per year (accounting for vacation/sick days)</li>
                    <li>✅ Monthly business expenses (software, equipment, etc.)</li>
                    <li>✅ Platform fees (if you use Upwork, Fiverr, etc.)</li>
                  </ul>
                  <p className="text-gray-700 mt-2">
                    And it spits out something really useful: Not just your hourly rate, but your actual project rates and monthly income targets.
                  </p>
                </div>
              </section>

              {/* How It Works */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">The Freelance Rate Calculator: How It Works</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Using the calculator is simple. You enter 5 pieces of information:
                </p>

                <div className="space-y-6">
                  <Card className="p-6 border-green-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">1. Desired Annual Income</h3>
                    <p className="text-gray-700 leading-relaxed mb-3">
                      This is the number that matters.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-3">
                      Not "what sounds good." Not "what my competition charges." But the actual dollar amount you need to earn annually to hit your lifestyle and financial goals.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      <strong>Example:</strong> If you want to earn $60,000/year, you enter 60,000.
                    </p>
                    <div className="bg-blue-50 p-4 rounded-lg mt-3">
                      <p className="text-gray-700 italic">
                        <strong>Pro tip:</strong> Include everything you need to live on—not just survival money, but money for savings, investments, and the lifestyle you want. If you want to take two weeks off per year, you shouldn't work 52 weeks and earn the same as someone who never takes time off.
                      </p>
                    </div>
                  </Card>

                  <Card className="p-6 border-blue-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">2. Billable Hours Per Week</h3>
                    <p className="text-gray-700 leading-relaxed mb-3">
                      Here's where most freelancers get it wrong.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-3">
                      They think: "I can work 40 hours per week, so 40 × my hourly rate = my weekly income."
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-3">
                      But that's not realistic.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      Billable hours ≠ total hours. Your billable hours are the hours you can actually charge clients for.
                    </p>
                    <div className="bg-gray-50 p-4 rounded-lg mt-3">
                      <p className="text-gray-700">
                        <strong>The other hours? That's admin work:</strong>
                      </p>
                      <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                        <li>Email management</li>
                        <li>Invoice sending</li>
                        <li>Proposal writing</li>
                        <li>Follow-up calls</li>
                        <li>Project management</li>
                        <li>Accounting/bookkeeping</li>
                        <li>Networking</li>
                      </ul>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg mt-3">
                      <p className="text-gray-700 italic">
                        <strong>Pro tip:</strong> Be honest here. Overestimating billable hours is the #1 reason freelancers underprice themselves.
                      </p>
                    </div>
                  </Card>

                  <Card className="p-6 border-purple-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">3. Weeks Worked Per Year</h3>
                    <p className="text-gray-700 leading-relaxed mb-3">
                      This accounts for vacation, sick days, holidays, and unpaid time off.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-3">
                      <strong>If you want to take:</strong>
                    </p>
                    <ul className="list-disc list-inside text-gray-700 mb-3 space-y-1">
                      <li>2 weeks vacation</li>
                      <li>1 week sick days</li>
                      <li>1 week for holidays</li>
                      <li>2 weeks for conferences/professional development</li>
                    </ul>
                    <p className="text-gray-700 leading-relaxed mb-3">
                      That's 6 weeks off. So you work 46 weeks/year (52 - 6).
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      <strong>The math:</strong> If you charge $60/hour and work 25 billable hours × 46 weeks, you make $69,000/year (before expenses).
                    </p>
                  </Card>

                  <Card className="p-6 border-orange-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">4. Monthly Business Expenses</h3>
                    <p className="text-gray-700 leading-relaxed mb-3">
                      This is crucial and often ignored.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-3">
                      Running a freelance business costs money:
                    </p>
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                          <li>Software subscriptions: $50-200/month</li>
                          <li>Equipment: $100-300/month</li>
                          <li>Home office: $200-500/month</li>
                          <li>Professional development: $50-100/month</li>
                        </ul>
                      </div>
                      <div>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                          <li>Insurance/accounting: $50-150/month</li>
                          <li>Marketing/website: $20-100/month</li>
                          <li>Miscellaneous: $100+/month</li>
                        </ul>
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      <strong>Total monthly expenses for most freelancers:</strong> $600-$1,500/month
                    </p>
                    <p className="text-gray-700 leading-relaxed mt-2">
                      That's $7,200-$18,000/year that needs to come out of your gross income before you take home what you actually want.
                    </p>
                  </Card>

                  <Card className="p-6 border-red-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">5. Platform Fees</h3>
                    <p className="text-gray-700 leading-relaxed mb-3">
                      If you work through Upwork, Fiverr, Toptal, or similar platforms, they take a cut.
                    </p>
                    <div className="bg-gray-50 p-4 rounded-lg mb-3">
                      <p className="text-gray-700"><strong>Platform fees:</strong></p>
                      <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                        <li>Upwork: 5-20% (depending on client history)</li>
                        <li>Fiverr: 20-30%</li>
                        <li>Toptal: 10%</li>
                        <li>Freelancer.com: 5-10%</li>
                      </ul>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      The calculator adjusts your rate to account for this. If you need to net $60/hour but lose 15% to platform fees, you actually need to charge $71/hour.
                    </p>
                  </Card>
                </div>
              </section>

              {/* Calculator CTA */}
              <section>
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500 p-6 mb-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Use Our Free Freelance Rate Calculator</h3>
                  <p className="text-gray-700 mb-4">
                    Calculate your exact hourly rate based on your income goals, expenses, and time.
                  </p>
                  <Link href="/freelance-rate-calculator">
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                      Calculate Your Rate Now
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </section>

              {/* Real Examples */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Examples: What Should You Actually Charge?</h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Let&apos;s walk through some realistic scenarios:
                </p>

                {/* ─── INFOGRAPHIC 2 ─── */}
                <figure className="my-10 relative not-prose">
                  <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/10 to-violet-500/10 rounded-xl blur-2xl -z-10" />
                  <Image
                    src="/images/blog/freelance-rate-calculator-post/freelance-rate-scenarios.png"
                    alt="Freelance rate calculator scenarios: full-time starting out $79/hr ($4,200/mo), side hustle at 15 hrs/week $34/hr ($1,250/mo), experienced specialist $115/hr ($9,200/mo), with income goals and inputs"
                    width={1200} height={1200}
                    className="rounded-xl border border-slate-200 shadow-xl m-0 w-full"
                  />
                  <figcaption className="text-center text-sm text-slate-500 mt-3 font-medium">
                    The same formula, three freelancers: your rate depends on your income goal, billable hours, expenses, and platform fees.
                  </figcaption>
                </figure>

                <div className="space-y-6">
                  <Card className="p-6 border-green-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Scenario 1: Full-Time Freelancer Starting Out</h3>
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="font-semibold text-gray-900 mb-2">Inputs:</p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                          <li>Desired annual income: $50,000</li>
                          <li>Billable hours/week: 25</li>
                          <li>Weeks worked/year: 48</li>
                          <li>Monthly expenses: $1,000</li>
                          <li>Platform fees: 15%</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 mb-2">Output:</p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                          <li>Recommended hourly rate: $63/hour (base), $79/hour (adjusted for fees)</li>
                          <li>Per 10-hour project: $790</li>
                          <li>Monthly target income: $4,200</li>
                          <li>Annual gross needed: $80,600 (covers expenses + taxes)</li>
                        </ul>
                      </div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-gray-700 italic">
                        <strong>Reality check:</strong> At $63/hour with these parameters, you hit your $50K goal. Anything less, you're behind.
                      </p>
                    </div>
                  </Card>

                  <Card className="p-6 border-blue-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Scenario 2: Side Hustle (15 hours/week)</h3>
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="font-semibold text-gray-900 mb-2">Inputs:</p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                          <li>Desired extra income from side hustle: $15,000/year</li>
                          <li>Billable hours/week: 15 (from a side hustle)</li>
                          <li>Weeks worked/year: 48</li>
                          <li>Monthly expenses: $200 (tool subscriptions only)</li>
                          <li>Platform fees: 10%</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 mb-2">Output:</p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                          <li>Recommended hourly rate: $34/hour</li>
                          <li>Per 5-hour project: $170</li>
                          <li>Monthly side income: $1,250</li>
                        </ul>
                      </div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-gray-700 italic">
                        <strong>Reality check:</strong> Working 15 hours/week at $34/hour gets you $1,250/month side income ($15,000/year).
                      </p>
                    </div>
                  </Card>

                  <Card className="p-6 border-purple-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Scenario 3: Experienced Specialist (High-End)</h3>
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="font-semibold text-gray-900 mb-2">Inputs:</p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                          <li>Desired annual income: $100,000</li>
                          <li>Billable hours/week: 20 (selective about clients)</li>
                          <li>Weeks worked/year: 50</li>
                          <li>Monthly expenses: $2,000 (premium tools, office, etc.)</li>
                          <li>Platform fees: 0% (direct clients only)</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 mb-2">Output:</p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                          <li>Recommended hourly rate: $115/hour</li>
                          <li>Per 10-hour project: $1,150</li>
                          <li>Monthly target: $9,200</li>
                        </ul>
                      </div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-gray-700 italic">
                        <strong>Reality check:</strong> Experienced freelancers working directly with clients (no platform fees) and being selective (20 billable hours) can justify $100K+/year income at $115/hour.
                      </p>
                    </div>
                  </Card>
                </div>
              </section>

              {/* Pricing Psychology */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Why This Matters: The Pricing Psychology Behind Your Number</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Here's something most freelancers don't realize:
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Your rate communicates your value.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Charge $25/hour, and clients assume you're inexperienced.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Charge $75/hour, and clients assume you know what you're doing.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  It's not fair, but it's true. There's research on this (called "price anchoring" in psychology).
                </p>
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-6 mt-4">
                  <p className="text-gray-700">
                    <strong>So the rate you choose—when backed by confidence and delivered by a calculator showing it's justified—becomes a self-fulfilling prophecy.</strong>
                  </p>
                  <p className="text-gray-700 mt-3">
                    Clients who can afford $75/hour are usually better clients:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                    <li>They value quality over price</li>
                    <li>They don't endlessly nitpick</li>
                    <li>They pay on time</li>
                    <li>They're less likely to scope creep</li>
                    <li>They refer other good clients</li>
                  </ul>
                </div>
              </section>

              {/* Common Objections */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Common Objections (And Why They're Wrong)</h2>

                <Card className="p-6 border-red-200 mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">"But my market doesn't pay that much!"</h3>
                  <p className="text-gray-700 leading-relaxed mb-3">
                    Maybe. Or maybe you're looking at the wrong market.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    If the average rate in your niche is $40/hour but the calculator says you should charge $70/hour, you have options:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                    <li>Specialize deeper - "WordPress developer" → "Shopify e-commerce developer" = 30% higher rates</li>
                    <li>Target better clients - International clients pay 2-3x more than local</li>
                    <li>Shift your service - Hourly → project-based pricing (easier to justify higher rates)</li>
                    <li>Build reputation - As you get testimonials and case studies, you can raise rates 10-20%</li>
                  </ul>
                </Card>

                <Card className="p-6 border-orange-200 mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">"If I charge that much, I won't get any work!"</h3>
                  <p className="text-gray-700 leading-relaxed mb-3">
                    This is fear talking.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    <strong>Here's the truth:</strong> There's always a market for good work at fair prices. But you won't find it by competing on price.
                  </p>
                  <p className="text-gray-700 leading-relaxed mt-3">
                    You'll find it by:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                    <li>Targeting specific niches (not "I'm a writer" but "I write conversion copy for SaaS")</li>
                    <li>Building a reputation (portfolio, case studies, testimonials)</li>
                    <li>Networking (LinkedIn, referrals, communities)</li>
                    <li>Providing value (show results, not just effort)</li>
                  </ul>
                </Card>

                <Card className="p-6 border-blue-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">"I'm just starting out, I should charge less!"</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Disagree.
                  </p>
                  <p className="text-gray-700 leading-relaxed mt-3">
                    Starting out is actually when you need to charge market rates (or close to it).
                  </p>
                  <p className="text-gray-700 leading-relaxed mt-3">
                    <strong>Why?</strong> Because you have no cash buffer. You need to hit your income target immediately, not "build up to it someday."
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg mt-3">
                    <p className="text-gray-700">
                      <strong>Here's a better strategy:</strong> Start at your calculated rate, but offer:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                      <li>Money-back guarantee (build confidence)</li>
                      <li>Case study discounts (get testimonials + portfolio pieces)</li>
                      <li>Referral bonuses (incentivize word-of-mouth)</li>
                    </ul>
                    <p className="text-gray-700 mt-2">
                      These strategies let you be competitive without underpricing yourself.
                    </p>
                  </div>
                </Card>
              </section>

              {/* Project-Based Pricing */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Beyond Hourly Rates: When to Charge Project-Based Instead</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Here's a shift that most freelancers never make:
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Move from hourly to project-based pricing.
                </p>
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 p-6 mb-4">
                  <p className="text-gray-700">
                    <strong>Why?</strong> Because project-based pricing:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                    <li>✅ Rewards efficiency (faster work = same pay)</li>
                    <li>✅ Attracts better clients (they see fixed cost)</li>
                    <li>✅ Scales better (10-hour project at $100/hr = $1,000 regardless if you do it in 8 hours or 10)</li>
                    <li>✅ Feels more professional (clients prefer not to worry about time)</li>
                  </ul>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>How to transition:</strong>
                </p>
                <ol className="list-decimal list-inside text-gray-700 space-y-2">
                  <li>Use the calculator to determine your hourly baseline</li>
                  <li>Estimate typical project sizes (10 hours, 20 hours, etc.)</li>
                  <li>Multiply: $75/hour × 15 hours = $1,125 project price</li>
                  <li>Round up 10-20% (you'll always be more efficient than estimated)</li>
                  <li>Offer that as a fixed price</li>
                </ol>
                <div className="bg-blue-50 p-4 rounded-lg mt-4">
                  <p className="text-gray-700">
                    <strong>Example:</strong> Instead of saying "I charge $75/hour," you say "Social media setup is $1,200 flat" or "Website redesign is $3,000."
                  </p>
                  <p className="text-gray-700 mt-2">
                    Clients love fixed prices. And you love the efficiency bonus.
                  </p>
                </div>
              </section>

              {/* Next Steps */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">The Next Step: What to Do After You Know Your Rate</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Using the calculator gives you a number. But knowing your rate and actually commanding it are two different things.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Here's what to do next:</strong>
                </p>

                <div className="space-y-4">
                  <Card className="p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">1. Update Your Profiles on Every Platform</h4>
                    <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                      <li>Upwork: Set your hourly rate to your calculated number (or project-based equivalent)</li>
                      <li>Freelancer.com: Same</li>
                      <li>Your website: Showcase your pricing confidently</li>
                    </ul>
                    <div className="mt-3 text-sm">
                      <Link href="/blog/best-freelance-writing-platforms" className="text-blue-600 hover:underline">
                        See our guide to the best freelance writing platforms →
                      </Link>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">2. Update Your Pitch</h4>
                    <p className="text-gray-600 text-sm mb-2">Stop saying: "I'm a freelancer, looking for work."</p>
                    <p className="text-gray-600 text-sm">Start saying: "I help [specific clients] with [specific problem] for [specific outcome]. My typical project rate is $X."</p>
                  </Card>

                  <Card className="p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">3. Track Your Actual Billable Hours</h4>
                    <p className="text-gray-600 text-sm">For the next month, log exactly how many hours you actually spend on billable vs. non-billable work.</p>
                  </Card>

                  <Card className="p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">4. Raise Your Rates Gradually</h4>
                    <p className="text-gray-600 text-sm">If you're currently underpriced, don't jump to your calculated rate overnight.</p>
                  </Card>

                  <Card className="p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">5. Build Proof</h4>
                    <p className="text-gray-600 text-sm">Get testimonials, case studies, and results from clients. Use these to justify your rates to new prospects.</p>
                  </Card>
                </div>
              </section>

              {/* The Math */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">The Math That Actually Matters</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Here's the calculation the calculator does behind the scenes:
                </p>
                <p className="text-sm text-gray-500 italic mb-4">
                  Results vary. No guarantee of earnings.
                </p>

                <div className="bg-gray-50 p-6 rounded-lg mb-4">
                  <p className="text-gray-700 font-mono text-center mb-4">
                    Gross annual income needed = Desired income + (Monthly expenses × 12) + (Tax buffer at 30%)
                  </p>
                  <p className="text-gray-700 font-mono text-center mb-4">
                    Hourly rate = Gross annual income needed ÷ (Billable hours/week × Weeks/year)
                  </p>
                  <p className="text-gray-700 font-mono text-center mb-4">
                    Project rate = (Hourly rate × Project hours) + 15% efficiency bonus
                  </p>
                  <p className="text-gray-700 font-mono text-center">
                    Platform-adjusted rate = Final rate ÷ (1 - Platform fee %)
                  </p>
                </div>

                {/* ─── INFOGRAPHIC 1 ─── */}
                <figure className="my-10 relative not-prose">
                  <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-sky-500/10 rounded-xl blur-2xl -z-10" />
                  <Image
                    src="/images/blog/freelance-rate-calculator-post/freelance-rate-formula.png"
                    alt="How to calculate your freelance rate worked example: $50,000 income goal + $12,000 expenses + $18,600 tax buffer = $80,600 gross, divided by 1,200 billable hours = $67/hr base, adjusted for 15% platform fees = $79/hr"
                    width={1200} height={1200}
                    className="rounded-xl border border-slate-200 shadow-xl m-0 w-full"
                  />
                  <figcaption className="text-center text-sm text-slate-500 mt-3 font-medium">
                    The calculation behind your rate: income goal + expenses + tax buffer, divided by real billable hours, adjusted for platform fees.
                  </figcaption>
                </figure>

                <Card className="p-6 border-emerald-200">
                  <h4 className="font-semibold text-gray-900 mb-3">Example:</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <ul className="list-disc list-inside text-gray-700 space-y-1">
                        <li>Desired income: $50,000</li>
                        <li>Monthly expenses: $1,000 ($12,000/year)</li>
                        <li>Tax buffer (assume 30% taxes): $18,600</li>
                        <li>Total needed: $80,600</li>
                      </ul>
                    </div>
                    <div>
                      <ul className="list-disc list-inside text-gray-700 space-y-1">
                        <li>Billable hours: 25/week × 48 weeks = 1,200 hours/year</li>
                        <li>Hourly rate: $80,600 ÷ 1,200 = $67/hour</li>
                        <li>Platform fee: 15%</li>
                        <li>Final rate to charge: $67 ÷ 0.85 = $79/hour</li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg mt-4">
                    <p className="text-gray-700 text-center font-semibold">
                      That's your number. Not guesswork. Math.
                    </p>
                  </div>
                </Card>
              </section>

              {/* Real Talk */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Real Talk: What Happens When You Price Right</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Most freelancers raise their rates 3–5 times in the first few years. Each time feels terrifying.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4 italic">
                  &quot;Nobody will pay this!&quot;
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Each time, they&apos;re wrong.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Not only do clients accept the higher rate, but:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                  <li>The quality of clients improves dramatically</li>
                  <li>Projects become more interesting</li>
                  <li>Freelancers gain more freedom to choose who to work with</li>
                  <li>Annual income increases even while working fewer hours</li>
                </ul>
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-6">
                  <p className="text-gray-700">
                    <strong>The freelancers who are killing it ($150K+/year)?</strong>
                  </p>
                  <p className="text-gray-700 mt-2">
                    They all have one thing in common: They're not competing on price. They're competing on value. And they charge rates that reflect that value.
                  </p>
                  <p className="text-gray-700 mt-2 font-semibold">
                    You can too.
                  </p>
                </div>
              </section>

              {/* Action Plan */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Action Plan: Start This Week</h2>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Card className="p-4 border-green-200">
                      <h4 className="font-semibold text-gray-900 mb-2">Do This Today (30 minutes):</h4>
                      <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                        <li>Use the calculator above</li>
                        <li>Enter your real numbers</li>
                        <li>Write down your calculated rate</li>
                        <li>Don't overthink it—your first instinct is usually right</li>
                      </ul>
                    </Card>

                    <Card className="p-4 border-blue-200 mt-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Do This This Week:</h4>
                      <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                        <li>Update your Upwork/Fiverr profiles with your new rate</li>
                        <li>Tell someone else your rate (say it out loud—makes it real)</li>
                        <li>Apply to 5 jobs at your new rate</li>
                      </ul>
                    </Card>
                  </div>

                  <div>
                    <Card className="p-4 border-purple-200">
                      <h4 className="font-semibold text-gray-900 mb-2">Do This Next Week:</h4>
                      <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                        <li>Track your actual billable hours (see if the calculator was accurate)</li>
                        <li>Prepare your pitch (focus on value, not hourly rate)</li>
                        <li>Send proposals confidently</li>
                      </ul>
                    </Card>

                    <Card className="p-4 border-orange-200 mt-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Do This Month:</h4>
                      <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                        <li>Land your first client at the new rate</li>
                        <li>Document the project and results (testimonial + case study)</li>
                        <li>Raise rates again in 3 months based on feedback</li>
                      </ul>
                    </Card>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500 p-6 mt-6 text-center">
                  <p className="text-gray-900 font-bold text-lg">
                    Your goal: Charge what you're worth. This month.
                  </p>
                </div>
              </section>

              {/* Final Thoughts */}
              <section>
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">The Hardest Part Isn't Calculating—It's Charging</h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Knowing your rate is one thing. Charging it is another.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    But when you do, everything changes. Better clients. Better projects. Better income.
                  </p>
                  <p className="text-gray-700 leading-relaxed font-semibold">
                    The calculator shows you what you should charge. The rest is up to you.
                  </p>
                  <div className="text-center mt-6">
                    <p className="text-gray-900 font-bold text-lg mb-4">
                      Ready to charge what you're worth?
                    </p>
                    <Link href="/freelance-rate-calculator">
                      <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                        Calculate Your Rate Now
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
                    <h3 className="font-bold text-gray-900 mb-2">How do I calculate my freelance hourly rate?</h3>
                    <p className="text-gray-700">Add your desired annual income, annual business expenses, and taxes. Divide that total by the number of billable hours you plan to work per year (accounting for weeks of vacation). Finally, divide it by (1 - your platform's commission fee).</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-2">How many billable hours does a freelancer work per week?</h3>
                    <p className="text-gray-700">Most full-time freelancers can reasonably sustain 20-25 billable hours per week. The remaining 15-20 hours are consumed by non-billable administration, pitching, invoicing, accounting, and email management.</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-2">Should I lower my rate if I have no experience?</h3>
                    <p className="text-gray-700">No. Underpricing yourself signals low quality to premium clients. Instead, charge your calculated baseline rate but overcome friction by offering risk-reversing guarantees or first-project discounts in exchange for a portfolio testimonial.</p>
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
            <Button variant="default" size="sm" className="bg-emerald-600 hover:bg-emerald-700">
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
                  Upwork vs Fiverr vs Freelancer: Which Platform Pays the Most?
                </h4>
                <p className="text-gray-600 text-sm mb-4">
                  Compare fees, payout speed, and earning potential to pick your best platform.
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
                <Badge variant="outline" className="text-blue-700 border-blue-300 mb-3">
                  Finance
                </Badge>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  Best Freelance Writing Platforms: Where Writers Actually Earn Money
                </h4>
                <p className="text-gray-600 text-sm mb-4">
                  Compare 15 writing platforms with real rates, fees, and how to get started.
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
