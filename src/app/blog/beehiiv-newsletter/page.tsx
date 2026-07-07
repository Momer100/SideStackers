import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Sparkles, ExternalLink, Activity, Users, Mail, TrendingUp } from 'lucide-react';
import { PostShell } from '@/components/blog/post-shell';
import { GetPaidKitPromo } from '@/components/LeadMagnet/GetPaidKitPromo';

const AFFILIATE_LINK = 'https://www.beehiiv.com?via=M-Omer';
const ogImage = 'https://www.sidestackers.com/blog/beehiiv-newsletter/opengraph-image';

const post = {
  title: 'Beehiiv Newsletter (2026): Start, Grow & Monetize (Freelancers)',
  description:
    'How to start a Beehiiv newsletter in under an hour - setup, growth plan, monetization, and templates for freelancers. Updated 2026.',
  category: 'Finance',
  readTime: '12 min read',
  publishedAt: '2026-01-16',
  updatedAt: '2026-01-16',
  author: 'Momer',
  slug: 'beehiiv-newsletter',
  keywords: [
    'beehiiv newsletter',
    'start a beehiiv newsletter',
    'beehiiv for freelancers',
    'newsletter growth plan',
    'beehiiv monetization',
    'beehiiv setup guide',
  ],
};

const BEEHIIV_FORMS_URL = 'https://www.beehiiv.com/support/article/12977090590487-creating-and-embedding-beehiiv-subscribe-forms';
const BEEHIIV_PRICING_URL = 'https://www.beehiiv.com/pricing';
const BEEHIIV_PARTNERS_URL = 'https://www.beehiiv.com/partners';

const toc = [
  { id: 'what-is-beehiiv', label: 'What is a Beehiiv newsletter?' },
  { id: 'setup-under-60', label: 'Step-by-step setup (under 60 minutes)' },
  { id: 'what-to-write', label: 'What to write (ideas that work)' },
  { id: 'growth-plan', label: 'A simple 30-day growth plan' },
  { id: 'monetization', label: 'Monetization options (realistic)' },
  { id: 'beehiiv-vs-substack', label: 'Beehiiv vs Substack (quick decision)' },
  { id: 'faq', label: 'FAQ' },
];

const faqs = [
  {
    question: 'Is Beehiiv good for beginners?',
    answer:
      'Yes. Beehiiv is beginner-friendly and lets you embed subscribe forms on your website without extra tooling. The dashboard is clean and intuitive — most users publish their first issue within an hour of signing up.',
  },
  {
    question: 'How often should I send my newsletter?',
    answer:
      'Weekly is the simplest schedule to stay consistent with and build habit-based growth. Bi-weekly works if you produce longer, higher-effort content. Anything less frequent than once a month risks subscribers forgetting who you are.',
  },
  {
    question: 'Can I use Beehiiv with my website?',
    answer:
      'Yes. Beehiiv provides embedded subscribe forms you can place on your homepage and blog posts. You can also use a custom domain for your newsletter web portal, so everything stays on your brand.',
  },
  {
    question: 'How long until I make money?',
    answer:
      'It depends on traffic and consistency. Most freelancers monetize first with clients (newsletter → lead gen), then affiliate and sponsorship revenue grows later. Beehiiv\'s own ad network becomes viable once you consistently hit 1,000+ engaged subscribers.',
  },
  {
    question: 'Is Beehiiv free to use?',
    answer:
      'Yes. Beehiiv\'s Launch plan is free for up to 2,500 subscribers and includes unlimited sends, a web portal, and subscribe forms. Paid plans (Scale: $39/mo, Max: $99/mo) unlock features like custom domains, referral programs, and ad monetization.',
  },
  {
    question: 'How does Beehiiv compare to Mailchimp for newsletters?',
    answer:
      'Beehiiv is built specifically for newsletters and media brands, while Mailchimp is a broad email marketing platform. Beehiiv includes a built-in web portal, referral programs, and native monetization tools that Mailchimp lacks. For newsletters specifically, Beehiiv is the stronger choice.',
  },
  {
    question: 'What open rate should I expect on Beehiiv?',
    answer:
      'The average email open rate across industries is 21-24%. Beehiiv newsletters typically outperform this benchmark because the subscriber base is opted-in and engaged. Niche freelancer newsletters commonly achieve 35-50% open rates in early months.',
  },
  {
    question: 'Can I migrate my Substack subscribers to Beehiiv?',
    answer:
      'Yes. You can export your subscriber CSV from Substack and import it directly into Beehiiv. The migration process takes about 30 minutes and preserves subscriber data. Many creators have migrated lists of 10,000+ subscribers without meaningful churn.',
  },
];


export const metadata: Metadata = {
  title: {
    absolute: post.title,
  },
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

export default function BeehiivNewsletterPost() {
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': ['BlogPosting', 'Article'],
    'image': ['https://www.sidestackers.com/blog/beehiiv-newsletter/opengraph-image'],
    'publisher': {
      '@type': 'Organization',
      'name': 'SideStackers',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://www.sidestackers.com/sidestackers.png'
      }
    },
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      '@type': 'Person',
      name: post.author,
    },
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
    "name": "How to Start a Beehiiv Newsletter in Under 60 Minutes",
    "description": "A quick 5-step checklist for freelancers to get their Beehiiv newsletter setup, branded, and ready to capture leads.",
    "step": [
      {
        "@type": "HowToStep",
        "name": "Pick Your Niche and Promise",
        "text": "Spend 2 minutes defining your newsletter's angle in one sentence: 'I help [audience] achieve [result] through [topic].'"
      },
      {
        "@type": "HowToStep",
        "name": "Create Publication and Basic Branding",
        "text": "Spend 3 minutes setting up your publication name, tagline, profile image, and a clean header inside Beehiiv."
      },
      {
        "@type": "HowToStep",
        "name": "Set Up a Subscribe Form",
        "text": "Spend 3 minutes creating an embedded subscribe form in Beehiiv and placing it on your website's homepage and blog posts."
      },
      {
        "@type": "HowToStep",
        "name": "Write a Welcome Email",
        "text": "Spend 2 minutes writing a welcome email that sets expectations and asks a simple question to drive replies."
      },
      {
        "@type": "HowToStep",
        "name": "Publish Your First 3 Issues",
        "text": "Draft your first three issues focusing on your story, your best practical tip, and a short resource list."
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
            <Badge className="bg-emerald-100 text-emerald-800">Setup in under 60 min</Badge>
            <Badge className="bg-blue-100 text-blue-800">Growth + monetization</Badge>
            <Badge className="bg-orange-100 text-orange-800">Freelancer focused</Badge>
          </div>

          <Card className="border-emerald-200/70 bg-emerald-50/80 p-6">
            <div className="flex flex-col gap-3 text-sm text-emerald-900">
              <div className="flex items-center gap-2 font-semibold">
                <Sparkles className="w-4 h-4" />
                Affiliate disclosure
              </div>
              <p>
                If you sign up using our Beehiiv link, SideStackers may earn a commission at no extra cost to you.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold">Audience perk:</p>
                  <p>14-day trial + 20% OFF for 3 months.</p>
                </div>
                <a href={AFFILIATE_LINK} rel="nofollow sponsored noopener noreferrer" target="_blank">
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    Start on Beehiiv
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </a>
              </div>
            </div>
          </Card>

          <div className="rounded-3xl border border-slate-200/70 bg-white/80 p-6 shadow-sm">
            <img
              src="/beehiiv2.png"
              alt="Beehiiv newsletter dashboard preview"
              className="w-full rounded-2xl border border-slate-200/70 object-cover"
              loading="lazy"
            />
          </div>

          <GetPaidKitPromo />

          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Beehiiv newsletter setup checklist (10 minutes)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-200 p-3 text-sm font-semibold text-slate-700">Step</th>
                    <th className="border border-slate-200 p-3 text-sm font-semibold text-slate-700">What to do</th>
                    <th className="border border-slate-200 p-3 text-sm font-semibold text-slate-700">Time</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-slate-600">
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-slate-700">1</td>
                    <td className="border border-slate-200 p-3">Pick your niche + promise (one sentence)</td>
                    <td className="border border-slate-200 p-3">2 min</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border border-slate-200 p-3 font-semibold text-slate-700">2</td>
                    <td className="border border-slate-200 p-3">Create publication + basic branding</td>
                    <td className="border border-slate-200 p-3">3 min</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 font-semibold text-slate-700">3</td>
                    <td className="border border-slate-200 p-3">Create an embedded subscribe form</td>
                    <td className="border border-slate-200 p-3">3 min</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="border border-slate-200 p-3 font-semibold text-slate-700">4</td>
                    <td className="border border-slate-200 p-3">Write a welcome email</td>
                    <td className="border border-slate-200 p-3">2 min</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">
            <div className="space-y-6">
              <p className="text-lg text-gray-700">
                A Beehiiv newsletter can be more than “writing emails.” For freelancers, it is one of the simplest ways to get consistent leads,
                build authority in your niche, and add a new income stream over time.
              </p>
              <p className="text-gray-700">
                This guide shows you exactly how to start a Beehiiv newsletter, what to write, how to grow it, and how to monetize it—without
                pretending it is instant money.
              </p>
            </div>
            <Card className="border-slate-200/70 bg-white/80 p-5">
              <h3 className="font-semibold text-gray-900 mb-3">Table of contents</h3>
              <ul className="space-y-2 text-sm text-emerald-700">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="hover:underline">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          </section>

          <section id="what-is-beehiiv" className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-900">What is a Beehiiv newsletter (and why freelancers should care)?</h2>
            <p className="text-gray-700">
              Beehiiv lets you publish emails and present them as web posts, which helps with SEO and sharing. It also offers subscribe forms you can
              embed directly on your website so visitors can join without leaving your site (see{' '}
              <a href={BEEHIIV_FORMS_URL} rel="nofollow noopener noreferrer" target="_blank" className="text-emerald-700 hover:underline">
                Beehiiv embed forms
              </a>
              ).
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>One newsletter can repeatedly send people to your services, portfolio, tools, or resources.</li>
              <li>You own the audience instead of relying only on Upwork or Fiverr algorithms.</li>
              <li>If you already publish SideStackers content, a newsletter is the natural next step.</li>
            </ul>
          </section>

          <section id="setup-under-60" className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">How to start a Beehiiv newsletter in under 60 minutes</h2>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Step 1 — Pick your newsletter angle (one sentence)</h3>
              <Card className="bg-white/80 border-slate-200/70 p-5">
                <p className="text-gray-700">“I help [audience] achieve [result] through [topic].”</p>
                <ul className="list-disc list-inside text-gray-700 mt-3 space-y-2">
                  <li>“I help freelance writers earn more by improving pitching and pricing.”</li>
                  <li>“I help freelance web devs get clients with simple content + systems.”</li>
                  <li>“I help new freelancers choose the right platforms and set rates.”</li>
                </ul>
              </Card>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Step 2 — Create your Beehiiv publication + basic branding</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Newsletter name</li>
                <li>Tagline</li>
                <li>Profile image or logo</li>
                <li>Clean header</li>
              </ul>
              <p className="text-sm text-gray-600">
                Check plan details on the{' '}
                <a href={BEEHIIV_PRICING_URL} rel="nofollow noopener noreferrer" target="_blank" className="text-emerald-700 hover:underline">
                  Beehiiv pricing page
                </a>
                .
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Step 3 — Set up a subscribe form (important)</h3>
              <p className="text-gray-700">
                Beehiiv supports embedded subscribe forms so you can collect emails directly on your website (see{' '}
                <a href={BEEHIIV_FORMS_URL} rel="nofollow noopener noreferrer" target="_blank" className="text-emerald-700 hover:underline">
                  the official guide
                </a>
                ). Do this immediately:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Create one embedded form</li>
                <li>Place it on your homepage and at the bottom of blog posts</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Step 4 — Create a welcome email (copy/paste template)</h3>
              <Card className="bg-slate-50 border-slate-200/70 p-5">
                <p className="font-semibold text-gray-900">Subject: Welcome — here’s what you’ll get (and a quick freebie)</p>
                <p className="text-gray-700 mt-2">Hi — thanks for joining. Each week I share:</p>
                <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                  <li>pricing tactics (so you charge more confidently)</li>
                  <li>platform insights (so you waste less time)</li>
                  <li>simple systems to grow income as a freelancer</li>
                </ul>
                <p className="text-gray-700 mt-3">
                  Quick question: what do you freelance as (writer/dev/design/other)? Reply and tell me.
                </p>
                <p className="text-gray-700 mt-2">(Then link one helpful resource on your site.)</p>
              </Card>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Step 5 — Publish your first 3 issues</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Your story + what you’ll send weekly</li>
                <li>Your best practical tip (pricing or platforms)</li>
                <li>A short “tool/resource” issue with your calculator or guide</li>
              </ul>
              <a href={AFFILIATE_LINK} rel="nofollow sponsored noopener noreferrer" target="_blank">
                <Button className="bg-emerald-600 hover:bg-emerald-700">
                  Start on Beehiiv
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </a>
              <p className="text-sm text-gray-600">Audience perk: 14-day trial + 20% OFF for 3 months.</p>
            </div>
          </section>

          <section id="what-to-write" className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">What to write (newsletter ideas that work for freelancers)</h2>
            <p className="text-gray-700">Use this 3-bucket system so you never run out of topics:</p>
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="border-slate-200/70 bg-white/80 p-5">
                <h3 className="font-semibold text-gray-900 mb-3">Bucket A — Pricing & money</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>how to set a minimum hourly rate</li>
                  <li>pricing mistakes that cost freelancers money</li>
                  <li>
                    platform fees explained (
                    <Link href="/blog/upwork-fiverr-freelancer-comparison" className="text-emerald-700 hover:underline">
                      Upwork vs Fiverr vs Freelancer
                    </Link>
                    )
                  </li>
                </ul>
              </Card>
              <Card className="border-slate-200/70 bg-white/80 p-5">
                <h3 className="font-semibold text-gray-900 mb-3">Bucket B — Getting clients</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>how to pitch (examples)</li>
                  <li>how to write a proposal that closes</li>
                  <li>portfolio improvements that raise conversion</li>
                </ul>
              </Card>
              <Card className="border-slate-200/70 bg-white/80 p-5">
                <h3 className="font-semibold text-gray-900 mb-3">Bucket C — Tools & systems</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>your favorite tools stack</li>
                  <li>what you automated this month</li>
                  <li>case study: how you streamlined X</li>
                </ul>
              </Card>
            </div>
            <p className="text-gray-700">
              Tip: Each issue should link to one related page on your site—like the{' '}
              <Link href="/freelance-rate-calculator" className="text-emerald-700 hover:underline">
                Freelance Rate Calculator
              </Link>{' '}
              or the{' '}
              <Link href="/blog/freelance-rate-calculator-post" className="text-emerald-700 hover:underline">
                pricing guide
              </Link>.
            </p>
          </section>

          <section id="growth-plan" className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">A simple 30-day growth plan (no fluff)</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Card className="border-slate-200/70 bg-white/80 p-5">
                <h3 className="font-semibold text-gray-900">Week 1</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Publish Issue #1 (intro + promise)</li>
                  <li>Add the subscribe form to your homepage + blog posts</li>
                </ul>
              </Card>
              <Card className="border-slate-200/70 bg-white/80 p-5">
                <h3 className="font-semibold text-gray-900">Week 2</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Publish Issue #2 (one useful pricing tip)</li>
                  <li>Share on X + LinkedIn with a short summary</li>
                </ul>
              </Card>
              <Card className="border-slate-200/70 bg-white/80 p-5">
                <h3 className="font-semibold text-gray-900">Week 3</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Publish Issue #3 (tool/resource issue)</li>
                  <li>Invite 3 freelancer friends to subscribe</li>
                </ul>
              </Card>
              <Card className="border-slate-200/70 bg-white/80 p-5">
                <h3 className="font-semibold text-gray-900">Week 4</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Publish Issue #4 (platform comparison or lessons learned)</li>
                  <li>Add a simple lead magnet (rate sheet, proposal template)</li>
                </ul>
              </Card>
            </div>
            <p className="text-gray-700">Consistency beats intensity.</p>
          </section>

          <section id="monetization" className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">How to monetize a Beehiiv newsletter (realistic options)</h2>
            <div className="space-y-4">
              <Card className="border-slate-200/70 bg-white/80 p-5">
                <h3 className="font-semibold text-gray-900 mb-2">Monetization path 1: Newsletter → clients</h3>
                <p className="text-gray-700">
                  Add a soft CTA in your footer: “Need help with [service]? Reply to this email.” This is the fastest path for freelancers.
                </p>
              </Card>
              <Card className="border-slate-200/70 bg-white/80 p-5">
                <h3 className="font-semibold text-gray-900 mb-2">Monetization path 2: Affiliate links</h3>
                <p className="text-gray-700">
                  Your Beehiiv vs Substack post can convert readers who are deciding between platforms.
                </p>
              </Card>
              <Card className="border-slate-200/70 bg-white/80 p-5">
                <h3 className="font-semibold text-gray-900 mb-2">Monetization path 3: Templates/products</h3>
                <p className="text-gray-700">Sell a small rate sheet, proposal template, or client intake checklist.</p>
              </Card>
              <Card className="border-slate-200/70 bg-white/80 p-5">
                <h3 className="font-semibold text-gray-900 mb-2">Monetization path 4: Sponsorships (later)</h3>
                <p className="text-gray-700">
                  Sponsorships become realistic once you have consistent opens and clicks. Beehiiv’s partner program can be upside, not guaranteed (see{' '}
                  <a href={BEEHIIV_PARTNERS_URL} rel="nofollow noopener noreferrer" target="_blank" className="text-emerald-700 hover:underline">
                    Beehiiv partner program
                  </a>
                  ).
                </p>
              </Card>
            </div>
            <a href={AFFILIATE_LINK} rel="nofollow sponsored noopener noreferrer" target="_blank">
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                Beehiiv signup
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </a>
            <p className="text-sm text-gray-600">Audience perk: 14-day trial + 20% OFF for 3 months.</p>
          </section>

          <section id="beehiiv-vs-substack" className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-900">Beehiiv vs Substack (quick decision)</h2>
            <p className="text-gray-700">
              If you haven’t read it yet, start here:{' '}
              <Link href="/blog/beehiiv-vs-substack" className="text-emerald-700 hover:underline">
                Beehiiv vs Substack (2026): Best newsletter for freelancers?
              </Link>
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>want growth tooling + flexibility → Beehiiv</li>
              <li>want simplest writer-first subscriptions → Substack</li>
            </ul>
            <p className="text-gray-700 mt-4">
              Still not sure? Compare the entire market in our <Link href="/blog/substack-alternatives" className="text-emerald-700 hover:underline">9 Best Substack Alternatives</Link> guide.
            </p>
          </section>

          <section id="faq" className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">FAQ: Beehiiv Newsletter</h2>
            <div className="grid gap-4">
              {faqs.map((faq) => (
                <Card key={faq.question} className="border-slate-200/70 bg-white/80 p-5">
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-700">{faq.answer}</p>
                </Card>
              ))}
            </div>
          </section>

          <section className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-2xl p-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-emerald-800">Ready to start?</h3>
              <p className="text-emerald-700">
                Try Beehiiv with a 14-day trial + 20% OFF for 3 months.
              </p>
            </div>
            <a href={AFFILIATE_LINK} rel="nofollow sponsored noopener noreferrer" target="_blank">
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                Start on Beehiiv
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </a>
          </section>
        </article>
      </PostShell>
    </>
  );
}
