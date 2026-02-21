import type { Metadata } from 'next';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Sparkles, ExternalLink, Activity, Users, Mail, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { PostShell } from '@/components/blog/post-shell';
import { GetPaidKitPromo } from '@/components/LeadMagnet/GetPaidKitPromo';

const AFFILIATE_LINK = 'https://www.beehiiv.com?via=M-Omer';
const BEEHIIV_PRICING_URL = 'https://www.beehiiv.com/pricing';
const BEEHIIV_PARTNERS_URL = 'https://www.beehiiv.com/partners';
const KIT_PRICING_URL = 'https://kit.com/pricing';
const GHOST_PRICING_URL = 'https://ghost.org/pricing';
const MAILERLITE_PRICING_URL = 'https://www.mailerlite.com/pricing';
const MAILCHIMP_PRICING_URL = 'https://mailchimp.com/pricing/marketing/';
const BUTTONDOWN_PRICING_URL = 'https://buttondown.com/pricing';
const SUBSTACK_FEES_URL = 'https://support.substack.com/hc/en-us/articles/4405482746132-How-do-I-set-up-my-Stripe-account-on-Substack-to-start-receiving-payments';

const ogImage = 'https://www.sidestackers.com/blog/substack-alternatives/opengraph-image';

const post = {
  title: 'Substack Alternatives (2026): 9 Best Newsletter Platforms (Free + Paid)',
  description:
    'Looking for Substack alternatives? Compare 9 newsletter platforms by pricing, fees, growth tools, and monetization—plus the best pick for freelancers. Updated 2026.',
  category: 'Finance',
  readTime: '15 min read',
  publishedAt: '2026-01-18',
  updatedAt: '2026-01-18',
  author: 'Momer',
  slug: 'substack-alternatives',
  keywords: [
    'substack alternatives',
    'alternatives to substack',
    'substack alternative',
    'alternative to substack',
    'newsletter platforms',
    'best newsletter platform for freelancers',
    'email newsletter tools',
  ],
};

const faqs = [
  {
    question: 'What is the best Substack alternative?',
    answer:
      'For many freelancers, Beehiiv is a strong Substack alternative because it supports growth and multiple monetization paths beyond paid subscriptions.',
  },
  {
    question: 'Are there free alternatives to Substack?',
    answer:
      'Yes. Many platforms offer free tiers or low-cost entry plans. Check the official pricing pages for Beehiiv, MailerLite, Kit, Ghost, Mailchimp, and Buttondown.',
  },
  {
    question: 'Does Substack take a fee?',
    answer:
      'If you enable paid subscriptions, Substack charges 10% and Stripe fees also apply. See Substack’s official support documentation for details.',
  },
];

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  keywords: post.keywords,
  alternates: {
    canonical: `https://www.sidestackers.com/blog/${post.slug}`,
  },
  openGraph: {
    title: post.title,
    description: post.description,
    url: `https://www.sidestackers.com/blog/${post.slug}`,
    siteName: 'SideStackers',
    type: 'article',
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: post.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: post.title,
    description: post.description,
    images: [ogImage],
  },
};

export default function SubstackAlternativesPost() {
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': ['BlogPosting', 'Article'],
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'SideStackers',
      url: 'https://www.sidestackers.com/',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.sidestackers.com/sidestackers.png',
      },
    },
    image: ogImage,
    keywords: post.keywords?.join(', ') || '',
    url: `https://www.sidestackers.com/blog/${post.slug}`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.sidestackers.com/blog/${post.slug}`,
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Choose the Best Substack Alternative",
    "description": "A 3-step guide to evaluating and selecting the right newsletter platform based on your specific freelance goals.",
    "step": [
      {
        "@type": "HowToStep",
        "name": "Define Your Newsletter Goals",
        "text": "Decide if your primary goal is to monetize via paid subscriptions, use the newsletter as a lead generation tool, or build automated sequences for digital products."
      },
      {
        "@type": "HowToStep",
        "name": "Compare Growth Tools and Pricing",
        "text": "Evaluate the platforms based on their growth tools (like referrals and recommendations) and their pricing models. Compare tiered flat-rate pricing against revenue-sharing models like Substack's 10% fee."
      },
      {
        "@type": "HowToStep",
        "name": "Match Your Needs to the Right Platform",
        "text": "Select Beehiiv or MailerLite if you prioritize growth and multiple monetization options. Choose Ghost if you want brand ownership and website memberships. Go with Kit or Mailchimp if you need robust email marketing automation."
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

      <PostShell
        title={post.title}
        description={post.description}
        category={post.category}
        readTime={post.readTime}
        updatedAt={post.updatedAt}
      >
        <article className="space-y-10">
          <div className="flex flex-wrap items-center gap-3">
            <Badge className="bg-emerald-100 text-emerald-800">Newsletter platforms</Badge>
            <Badge className="bg-blue-100 text-blue-800">Updated 2026</Badge>
            <Badge className="bg-orange-100 text-orange-800">Freelancer focused</Badge>
          </div>

          <div className="space-y-4 text-gray-700">
            <p className="text-sm text-slate-500">Last updated: January 2026</p>
            <p>
              If you are searching for <strong>Substack alternatives</strong> (or "alternatives to Substack", "Substack alternative",
              "alternative to Substack"), you are usually looking for one of these:
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>More growth tools (referrals, automation, better analytics)</li>
              <li>Different monetization options (ads/sponsors/products - not just paid subs)</li>
              <li>More control and branding</li>
              <li>Better email marketing features (segmentation, funnels, deliverability tooling)</li>
            </ul>
            <p>
              This guide compares the best newsletter alternatives to Substack with a freelancer focus: which platform helps you grow,
              monetize, and stay consistent.
            </p>
          </div>

          <Card className="border-emerald-200/70 bg-emerald-50/80 p-6">
            <div className="space-y-3 text-sm text-emerald-900">
              <p>
                <strong>Affiliate disclosure:</strong> This post contains affiliate links. If you sign up through my link, I may earn a
                commission at no extra cost to you.
              </p>
              <p>
                <strong>Beehiiv deal (for readers):</strong> 14-day trial + 20% off for 3 months.
              </p>
            </div>
          </Card>

          <div className="rounded-3xl border border-slate-200/70 bg-white/80 p-6 shadow-sm">
            <img
              src="/substack.png"
              alt="Substack alternatives comparison for freelancers: Beehiiv, Kit, Ghost, MailerLite, Mailchimp, Buttondown"
              className="w-full rounded-2xl border border-slate-200/70 object-cover"
              loading="lazy"
            />
          </div>

          <GetPaidKitPromo />

          <section id="quick-answer" className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-900">Quick answer (best Substack alternative for most freelancers)</h2>
            <p className="text-gray-700">
              If you want a Substack alternative that is built for growth and monetization flexibility, start with <strong>Beehiiv</strong>.
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Built-in growth and monetization options</li>
              <li>Great for "newsletter to clients / products / sponsors"</li>
              <li>Strong choice if you are treating your newsletter like an asset</li>
            </ul>
            <a
              href={AFFILIATE_LINK}
              rel="nofollow sponsored noopener noreferrer"
              target="_blank"
              className="inline-flex items-center text-emerald-700 font-semibold hover:underline"
            >
              Try Beehiiv here (deal + affiliate)
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
            <p className="text-sm text-gray-600">Deal: 14-day trial + 20% off for 3 months.</p>
            <p className="text-gray-700">
              If you want the simplest writer-first experience and plan to monetize mainly with paid subscriptions, Substack itself still makes sense—
              but this article is for when you want more than that.
            </p>
          </section>

          <section id="toc" className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Table of contents</h2>
            <ol className="list-decimal list-inside text-gray-700 space-y-2">
              <li><a className="text-emerald-700 hover:underline" href="#goals">Substack vs alternatives: what to choose based on your goal</a></li>
              <li><a className="text-emerald-700 hover:underline" href="#comparison">Comparison table (pricing, fees, best for)</a></li>
              <li><a className="text-emerald-700 hover:underline" href="#alternatives">The 9 best Substack alternatives (pros/cons)</a></li>
              <li><a className="text-emerald-700 hover:underline" href="#decision">How to pick the right platform (decision rules)</a></li>
              <li><a className="text-emerald-700 hover:underline" href="#faq">FAQ: Substack alternatives</a></li>
            </ol>
          </section>

          <section id="goals" className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-900">1) Substack alternatives: pick based on your goal</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li><strong>Growth tools + multiple monetization paths:</strong> Beehiiv, Kit, MailerLite</li>
              <li><strong>Website + paid memberships with control:</strong> Ghost</li>
              <li><strong>Simple, minimal newsletter sending:</strong> Buttondown</li>
              <li><strong>Classic email marketing + templates + integrations:</strong> Mailchimp, MailerLite</li>
              <li><strong>Easy today, scalable later:</strong> Beehiiv or Kit</li>
            </ul>
          </section>

          <section id="comparison" className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-900">2) Substack alternatives comparison table (2026)</h2>
            <p className="text-sm text-gray-600">Pricing changes. Always check the official pricing pages linked below.</p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-200 p-3 text-sm font-semibold text-slate-700">Platform</th>
                    <th className="border border-slate-200 p-3 text-sm font-semibold text-slate-700">Best for</th>
                    <th className="border border-slate-200 p-3 text-sm font-semibold text-slate-700">Pricing model</th>
                    <th className="border border-slate-200 p-3 text-sm font-semibold text-slate-700">Notable fees</th>
                    <th className="border border-slate-200 p-3 text-sm font-semibold text-slate-700">Official links</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-slate-600">
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-slate-700">Beehiiv</td>
                    <td className="border border-slate-200 p-3">Growth + monetization flexibility</td>
                    <td className="border border-slate-200 p-3">Tiered plans</td>
                    <td className="border border-slate-200 p-3">(Varies by plan)</td>
                    <td className="border border-slate-200 p-3">
                      Pricing:{' '}
                      <a className="text-emerald-700 hover:underline" href={BEEHIIV_PRICING_URL} rel="nofollow noopener noreferrer" target="_blank">
                        {BEEHIIV_PRICING_URL}
                      </a>
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border border-slate-200 p-3 font-semibold text-slate-700">Kit (ConvertKit)</td>
                    <td className="border border-slate-200 p-3">Creators who want email automation</td>
                    <td className="border border-slate-200 p-3">Tiered plans</td>
                    <td className="border border-slate-200 p-3">(Varies by plan)</td>
                    <td className="border border-slate-200 p-3">
                      Pricing:{' '}
                      <a className="text-emerald-700 hover:underline" href={KIT_PRICING_URL} rel="nofollow noopener noreferrer" target="_blank">
                        {KIT_PRICING_URL}
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-slate-700">Ghost</td>
                    <td className="border border-slate-200 p-3">Website + memberships (owned brand)</td>
                    <td className="border border-slate-200 p-3">Hosting plans</td>
                    <td className="border border-slate-200 p-3">No payment fees on Ghost(Pro)</td>
                    <td className="border border-slate-200 p-3">
                      Pricing:{' '}
                      <a className="text-emerald-700 hover:underline" href={GHOST_PRICING_URL} rel="nofollow noopener noreferrer" target="_blank">
                        {GHOST_PRICING_URL}
                      </a>
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border border-slate-200 p-3 font-semibold text-slate-700">MailerLite</td>
                    <td className="border border-slate-200 p-3">Affordable email marketing + newsletters</td>
                    <td className="border border-slate-200 p-3">Free + paid tiers</td>
                    <td className="border border-slate-200 p-3">(Varies by tier)</td>
                    <td className="border border-slate-200 p-3">
                      Pricing:{' '}
                      <a className="text-emerald-700 hover:underline" href={MAILERLITE_PRICING_URL} rel="nofollow noopener noreferrer" target="_blank">
                        {MAILERLITE_PRICING_URL}
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-slate-700">Mailchimp</td>
                    <td className="border border-slate-200 p-3">Email marketing + integrations</td>
                    <td className="border border-slate-200 p-3">Free + paid tiers</td>
                    <td className="border border-slate-200 p-3">(Varies by tier)</td>
                    <td className="border border-slate-200 p-3">
                      Pricing:{' '}
                      <a className="text-emerald-700 hover:underline" href={MAILCHIMP_PRICING_URL} rel="nofollow noopener noreferrer" target="_blank">
                        {MAILCHIMP_PRICING_URL}
                      </a>
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border border-slate-200 p-3 font-semibold text-slate-700">Buttondown</td>
                    <td className="border border-slate-200 p-3">Simple newsletter sending (minimal)</td>
                    <td className="border border-slate-200 p-3">Free then paid</td>
                    <td className="border border-slate-200 p-3">(Varies by subs)</td>
                    <td className="border border-slate-200 p-3">
                      Pricing:{' '}
                      <a className="text-emerald-700 hover:underline" href={BUTTONDOWN_PRICING_URL} rel="nofollow noopener noreferrer" target="_blank">
                        {BUTTONDOWN_PRICING_URL}
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-slate-700">WordPress + email tool</td>
                    <td className="border border-slate-200 p-3">Maximum flexibility</td>
                    <td className="border border-slate-200 p-3">Hosting + email costs</td>
                    <td className="border border-slate-200 p-3">Depends on stack</td>
                    <td className="border border-slate-200 p-3">Choose provider</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border border-slate-200 p-3 font-semibold text-slate-700">Beehiiv (again)</td>
                    <td className="border border-slate-200 p-3">Best overall for freelancers</td>
                    <td className="border border-slate-200 p-3">-</td>
                    <td className="border border-slate-200 p-3">-</td>
                    <td className="border border-slate-200 p-3">
                      Partner terms:{' '}
                      <a className="text-emerald-700 hover:underline" href={BEEHIIV_PARTNERS_URL} rel="nofollow noopener noreferrer" target="_blank">
                        {BEEHIIV_PARTNERS_URL}
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-slate-700">Substack (baseline)</td>
                    <td className="border border-slate-200 p-3">Writer-first paid subscriptions</td>
                    <td className="border border-slate-200 p-3">Free until paid</td>
                    <td className="border border-slate-200 p-3">10% + Stripe fees when paid</td>
                    <td className="border border-slate-200 p-3">
                      Fees:{' '}
                      <a className="text-emerald-700 hover:underline" href={SUBSTACK_FEES_URL} rel="nofollow noopener noreferrer" target="_blank">
                        {SUBSTACK_FEES_URL}
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-gray-600">
              Note on Substack fees: When you enable paid subscriptions, Substack charges 10%, plus Stripe processing fees (see the official support link above).
            </p>
          </section>

          <section id="alternatives" className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-900">3) The 9 best Substack alternatives</h2>

            <div className="space-y-6">
              <Card className="border-emerald-200/70 bg-white/80 p-6 space-y-3">
                <h3 className="text-xl font-semibold text-gray-900">1) Beehiiv (best Substack alternative for freelancers)</h3>
                <p className="text-gray-700"><strong>Best for:</strong> freelancers who want to grow an audience and monetize beyond paid subscriptions.</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Growth-focused features and monetization options</li>
                  <li>Strong choice for "newsletter to clients" and "newsletter to products"</li>
                  <li>More levers than Substack's simplicity</li>
                </ul>
                <p className="text-gray-700"><strong>Reader deal:</strong> 14-day trial + 20% off for 3 months.</p>
                <div className="flex flex-col gap-2 text-sm text-emerald-700">
                  <a href={AFFILIATE_LINK} rel="nofollow sponsored noopener noreferrer" target="_blank" className="hover:underline">
                    Try Beehiiv (deal + affiliate)
                  </a>
                  <a href={BEEHIIV_PRICING_URL} rel="nofollow noopener noreferrer" target="_blank" className="hover:underline">
                    Official pricing: {BEEHIIV_PRICING_URL}
                  </a>
                  <a href={BEEHIIV_PARTNERS_URL} rel="nofollow noopener noreferrer" target="_blank" className="hover:underline">
                    Partner program details: {BEEHIIV_PARTNERS_URL}
                  </a>
                </div>
              </Card>

              <Card className="border-slate-200/70 bg-white/80 p-6 space-y-3">
                <h3 className="text-xl font-semibold text-gray-900">2) Kit (formerly ConvertKit)</h3>
                <p className="text-gray-700"><strong>Best for:</strong> creators who want email marketing features (automations, sequences, segmentation).</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Lead magnets and funnels</li>
                  <li>Automated sequences</li>
                  <li>Tagging and segmentation</li>
                </ul>
                <a href={KIT_PRICING_URL} rel="nofollow noopener noreferrer" target="_blank" className="text-emerald-700 hover:underline">
                  Official pricing: {KIT_PRICING_URL}
                </a>
              </Card>

              <Card className="border-slate-200/70 bg-white/80 p-6 space-y-3">
                <h3 className="text-xl font-semibold text-gray-900">3) Ghost (best for owning your website + paid memberships)</h3>
                <p className="text-gray-700"><strong>Best for:</strong> creators who want a clean website + membership business with control.</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Full brand control</li>
                  <li>Publishing + memberships</li>
                  <li>Modern site experience</li>
                </ul>
                <a href={GHOST_PRICING_URL} rel="nofollow noopener noreferrer" target="_blank" className="text-emerald-700 hover:underline">
                  Official pricing: {GHOST_PRICING_URL}
                </a>
              </Card>

              <Card className="border-slate-200/70 bg-white/80 p-6 space-y-3">
                <h3 className="text-xl font-semibold text-gray-900">4) MailerLite (best affordable email marketing + newsletter combo)</h3>
                <p className="text-gray-700"><strong>Best for:</strong> budget-friendly email marketing with solid newsletter features.</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Newsletters + landing pages</li>
                  <li>Automation (depending on plan)</li>
                  <li>Predictable pricing tiers</li>
                </ul>
                <a href={MAILERLITE_PRICING_URL} rel="nofollow noopener noreferrer" target="_blank" className="text-emerald-700 hover:underline">
                  Official pricing: {MAILERLITE_PRICING_URL}
                </a>
              </Card>

              <Card className="border-slate-200/70 bg-white/80 p-6 space-y-3">
                <h3 className="text-xl font-semibold text-gray-900">5) Mailchimp (best ecosystem/integrations)</h3>
                <p className="text-gray-700"><strong>Best for:</strong> businesses that want templates, integrations, and a widely-used platform.</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Integrations (especially ecommerce)</li>
                  <li>Template-driven marketing emails</li>
                  <li>Broader marketing suite</li>
                </ul>
                <a href={MAILCHIMP_PRICING_URL} rel="nofollow noopener noreferrer" target="_blank" className="text-emerald-700 hover:underline">
                  Official pricing: {MAILCHIMP_PRICING_URL}
                </a>
              </Card>

              <Card className="border-slate-200/70 bg-white/80 p-6 space-y-3">
                <h3 className="text-xl font-semibold text-gray-900">6) Buttondown (best minimalist newsletter tool)</h3>
                <p className="text-gray-700"><strong>Best for:</strong> writers who want simple sending without heavy marketing tooling.</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Minimal interface</li>
                  <li>Straightforward newsletter sending</li>
                  <li>Fewer knobs to turn</li>
                </ul>
                <a href={BUTTONDOWN_PRICING_URL} rel="nofollow noopener noreferrer" target="_blank" className="text-emerald-700 hover:underline">
                  Official pricing: {BUTTONDOWN_PRICING_URL}
                </a>
              </Card>

              <Card className="border-slate-200/70 bg-white/80 p-6 space-y-3">
                <h3 className="text-xl font-semibold text-gray-900">7) WordPress + an email provider (best flexibility)</h3>
                <p className="text-gray-700"><strong>Best for:</strong> maximum control over SEO, content, and design.</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>WordPress site + email provider stack</li>
                  <li>Forms + automation with your chosen tool</li>
                  <li>Best long-term SEO control</li>
                </ul>
                <p className="text-sm text-gray-600">Choose the email provider that matches your budget and workflow.</p>
              </Card>

              <Card className="border-slate-200/70 bg-white/80 p-6 space-y-3">
                <h3 className="text-xl font-semibold text-gray-900">8) Stay on Substack (when Substack is the best choice)</h3>
                <p className="text-gray-700">Substack is still great when:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>You want the simplest writer-first setup</li>
                  <li>Paid subscriptions are the main monetization model</li>
                  <li>You benefit from Substack's network/discovery features</li>
                </ul>
                <a href={SUBSTACK_FEES_URL} rel="nofollow noopener noreferrer" target="_blank" className="text-emerald-700 hover:underline">
                  Substack fee details (official)
                </a>
              </Card>

              <Card className="border-emerald-200/70 bg-white/80 p-6 space-y-3">
                <h3 className="text-xl font-semibold text-gray-900">9) Beehiiv (again): best all-around pick for freelancers</h3>
                <p className="text-gray-700">
                  If you want one recommendation that fits most freelancers who want to grow and monetize, Beehiiv is usually the best starting point.
                </p>
                <a href={AFFILIATE_LINK} rel="nofollow sponsored noopener noreferrer" target="_blank" className="text-emerald-700 hover:underline">
                  Try Beehiiv (deal + affiliate)
                </a>
              </Card>
            </div>
          </section>

          <section id="decision" className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">4) How to choose the best Substack alternative (decision rules)</h2>
            <div className="grid md:grid-cols-2 gap-4 text-gray-700">
              <Card className="border-slate-200/70 bg-white/80 p-5 space-y-3">
                <h3 className="font-semibold text-gray-900">Choose Beehiiv if...</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>you want growth tools + monetization flexibility</li>
                  <li>you plan to monetize with sponsors/products/clients (not only paid subs)</li>
                  <li>you want to scale and treat your newsletter like an asset</li>
                </ul>
              </Card>
              <Card className="border-slate-200/70 bg-white/80 p-5 space-y-3">
                <h3 className="font-semibold text-gray-900">Choose Kit if...</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>you want sequences, automations, segmentation</li>
                  <li>your newsletter is tied to a funnel or product/service business</li>
                </ul>
              </Card>
              <Card className="border-slate-200/70 bg-white/80 p-5 space-y-3">
                <h3 className="font-semibold text-gray-900">Choose Ghost if...</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>you want a website tightly integrated with memberships</li>
                  <li>brand control and site experience are key</li>
                </ul>
              </Card>
              <Card className="border-slate-200/70 bg-white/80 p-5 space-y-3">
                <h3 className="font-semibold text-gray-900">Choose MailerLite or Mailchimp if...</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>you want classic email marketing tools and templates</li>
                  <li>you are building a list for marketing, not just publishing</li>
                </ul>
              </Card>
              <Card className="border-slate-200/70 bg-white/80 p-5 space-y-3 md:col-span-2">
                <h3 className="font-semibold text-gray-900">Choose Buttondown if...</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>you want a simple, writer-friendly sending tool with minimal overhead</li>
                </ul>
              </Card>
            </div>
          </section>

          <section id="faq" className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">5) FAQ: Substack alternatives</h2>
            <div className="grid gap-4">
              {faqs.map((faq) => (
                <Card key={faq.question} className="border-slate-200/70 bg-white/80 p-5">
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-700">{faq.answer}</p>
                </Card>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Related SideStackers guides (internal links)</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>
                <Link className="text-emerald-700 hover:underline" href="/blog/beehiiv-vs-substack">
                  Beehiiv vs Substack (2026)
                </Link>
              </li>
              <li>
                <Link className="text-emerald-700 hover:underline" href="/blog/beehiiv-newsletter">
                  Beehiiv Newsletter (2026)
                </Link>
              </li>
              <li>
                <Link className="text-emerald-700 hover:underline" href="/freelance-rate-calculator">
                  Freelance Rate Calculator (tool)
                </Link>
              </li>
              <li>
                <Link className="text-emerald-700 hover:underline" href="/blog/saas-marketing-strategies-2026-growth">
                  SaaS Marketing Strategies 2026 (Playbook)
                </Link>
              </li>
            </ul>
          </section>

          <section className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-2xl p-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-emerald-800">CTA: conversion-focused</h3>
              <p className="text-emerald-700">
                Beehiiv deal: 14-day trial + 20% off for 3 months.
              </p>
            </div>
            <a href={AFFILIATE_LINK} rel="nofollow sponsored noopener noreferrer" target="_blank">
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                Try Beehiiv
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </a>
          </section>
        </article>
      </PostShell>
    </>
  );
}
