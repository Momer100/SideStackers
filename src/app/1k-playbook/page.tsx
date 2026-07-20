import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Sparkles,
  CalendarDays,
  Mail,
  FileText,
  Calculator,
  Workflow,
  Check,
  ArrowRight,
  X,
  ShieldCheck,
  Flame,
  ChevronDown,
} from 'lucide-react';
import { GUMROAD_PRODUCTS, gumroadUrl } from '@/lib/promos';
import { CountdownText } from '@/components/LaunchOffer';

const { paidPlaybook, freeGuide } = GUMROAD_PRODUCTS;
const buyUrl = gumroadUrl(paidPlaybook.baseUrl, { medium: 'product', campaign: '1k-playbook' });
const freeGuideUrl = gumroadUrl(freeGuide.baseUrl, {
  medium: 'product',
  campaign: '1k-playbook-free-guide',
});

const savings = paidPlaybook.listPrice - paidPlaybook.price;

const ogImage = 'https://www.sidestackers.com/opengraph-image';

export const metadata: Metadata = {
  title: {
    absolute: 'How to Get Your First Freelance Client in 30 Days | $1K Playbook',
  },
  description:
    'The day-by-day system to land your first paying freelance client in 30 days. Scripts, proposal templates & pricing formulas. Start earning. $19 launch price.',
  alternates: {
    canonical: 'https://www.sidestackers.com/1k-playbook',
  },
  openGraph: {
    title: 'Make $1,000 in Your First 30 Days as a Freelancer',
    description:
      'The exact day-by-day playbook to land premium freelance clients. Scripts, templates, pricing formulas.',
    url: 'https://www.sidestackers.com/1k-playbook',
    siteName: 'SideStackers',
    type: 'website',
    images: [{ url: ogImage, width: 1200, height: 630, alt: 'The $1K Playbook' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Make $1,000 in Your First 30 Days as a Freelancer',
    description:
      'The exact day-by-day playbook to land premium freelance clients. Scripts, templates, pricing formulas.',
    images: [ogImage],
  },
};

const whatsInside = [
  {
    icon: CalendarDays,
    title: 'The 30-Day Plan',
    body: 'A day-by-day roadmap so you always know your next action. No more staring at a blank screen wondering what to do. Just open the plan and follow the step.',
  },
  {
    icon: Mail,
    title: 'Word-for-Word Outreach Scripts',
    body: 'Proven cold email and message scripts that get replies. Copy them, personalize them with your prospect’s details, and send. The exact words that turn a stranger into a conversation.',
  },
  {
    icon: FileText,
    title: 'Proposal Templates',
    body: 'The documents that turn an interested reply into a signed, paying project. Fill-in-the-blank proposals built to close — so you never lose a client because your proposal was weak or confusing.',
  },
  {
    icon: Calculator,
    title: 'Pricing Formulas',
    body: 'Exactly what to charge so you land premium clients, not people haggling over $5. Stop undercharging out of fear. These formulas give you a confident, defensible number every time.',
  },
  {
    icon: Workflow,
    title: 'The Full Client-Landing Framework',
    body: 'From first contact to signed client — the complete conversation mapped out. You’ll know what to say at every step, including how to handle “what’s your rate?” and “can you do it cheaper?”',
  },
];

const audience = [
  { label: 'Freelance writers', detail: 'content, copywriting, blogging, ghostwriting' },
  { label: 'Designers', detail: 'graphic design, UI/UX, branding, illustration' },
  { label: 'Developers', detail: 'web development, WordPress, front-end, full-stack' },
  { label: 'Marketers', detail: 'SEO, social media, paid ads, email marketing' },
  { label: 'Virtual assistants', detail: 'admin, operations, customer support' },
  { label: 'Consultants & coaches', detail: 'any expertise you sell by the project or hour' },
];

const notForYou = [
  'You want a “get rich quick” scheme (this is real work, done in the right order)',
  'You’re not willing to send outreach or put in 30 days of consistent action',
  'You expect clients to fall in your lap without any effort',
];

const valueStack = [
  'The 30-Day Day-by-Day Client-Landing Plan',
  'Word-for-Word Outreach Scripts',
  'Fill-in-the-Blank Proposal Templates',
  'Pricing Formulas for Premium Rates',
  'The Complete First-Contact-to-Signed-Client Framework',
];

const faqs = [
  {
    q: 'How do I get my first freelance client with no experience?',
    a: 'The fastest path is a system, not luck: pick one clear skill, create a simple sample of your work, then reach out directly to businesses that need that skill using personalized outreach — rather than only applying on crowded platforms. The $1K Playbook gives you the exact day-by-day version of this, including the outreach scripts and proposal templates that turn cold contacts into paying clients, even if you’ve never freelanced before.',
  },
  {
    q: 'How long does it take to land a freelance client?',
    a: 'It varies, but the biggest factor is having a consistent, structured approach instead of sending the occasional random pitch. The $1K Playbook is built as a 30-day plan precisely because consistent daily action over about a month is a realistic timeframe to land your first paying client when you follow proven steps. Some move faster, some slower — the plan keeps you moving instead of stalling.',
  },
  {
    q: 'What’s actually inside the $1K Playbook?',
    a: 'A day-by-day 30-day plan, word-for-word outreach scripts, fill-in-the-blank proposal templates, pricing formulas for setting premium rates, and the complete framework for taking a prospect from first contact to signed client. It’s a complete system, not a collection of tips.',
  },
  {
    q: 'Is this just for writers, or any freelancer?',
    a: 'Any freelancer selling a service — writers, designers, developers, marketers, virtual assistants, consultants, and coaches. The scripts and framework adapt to any service. The fundamentals of landing a client (positioning, targeted outreach, strong proposals, confident pricing) are the same across every freelance skill.',
  },
  {
    q: 'How much does it cost?',
    a: `$${paidPlaybook.price} — a limited-time launch price. When the launch ends it returns to $${paidPlaybook.listPrice}. That’s less than most freelancers charge for a single hour. If it helps you land even one client, it pays for itself many times over on the first project.`,
  },
  {
    q: 'Can I get a refund?',
    a: 'Yes — the playbook is delivered instantly through Gumroad, and refunds are available through Gumroad’s refund process if it’s not the right fit for you. You can go through the full system and decide for yourself.',
  },
  {
    q: 'Do I need to pay for expensive tools to use this?',
    a: 'No. The playbook focuses on the actions that land clients — outreach, proposals, and pricing — which don’t require paid software. You can start with free tools. (SideStackers also offers a free rate calculator and invoice generator to support you.)',
  },
  {
    q: 'Will this work in 2026 with AI and more competition?',
    a: 'Yes — arguably more than ever. AI has flooded inboxes with generic, low-effort pitches, which makes genuine, well-structured, personalized outreach stand out more, not less. The playbook teaches the personalized, systematic approach that consistently outperforms the spray-and-pray method most people use.',
  },
  {
    q: 'Is this a course or a download?',
    a: 'It’s an instant digital download delivered through Gumroad — no waiting, no drip-fed lessons. You get the complete playbook immediately and can start today.',
  },
  {
    q: 'What if I’ve already done a few freelance projects?',
    a: 'The playbook still helps by giving you a repeatable system to land clients consistently instead of relying on luck or occasional referrals. If you’ve been landing clients inconsistently, this turns client-getting into a process you can run any time you want more work.',
  },
];

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Make $1,000 in Your First 30 Days — The $1K Playbook',
  description:
    'The day-by-day system to land your first paying freelance client in 30 days. Includes word-for-word outreach scripts, proposal templates, and pricing formulas for freelancers.',
  brand: { '@type': 'Brand', name: 'SideStackers' },
  offers: {
    '@type': 'Offer',
    price: paidPlaybook.price.toFixed(2),
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    url: paidPlaybook.baseUrl,
  },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

function PriceTag({ align = 'center' }: { align?: 'center' | 'start' }) {
  return (
    <div className={`flex flex-wrap items-baseline gap-3 ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
      <span className="text-2xl font-medium text-slate-400 line-through">${paidPlaybook.listPrice}</span>
      <span className="text-4xl font-bold text-slate-900">${paidPlaybook.price}</span>
      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
        {`${paidPlaybook.discountLabel} · save $${savings}`}
      </span>
    </div>
  );
}

function BuyButton({
  label,
  size = 'lg',
  className = '',
}: {
  label: string;
  size?: 'lg' | 'default';
  className?: string;
}) {
  return (
    <a href={buyUrl} target="_blank" rel="noopener noreferrer" className="inline-block">
      <Button
        size={size}
        className={`bg-emerald-600 hover:bg-emerald-700 text-base shadow-lg shadow-emerald-500/20 ${className}`}
      >
        {label}
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </a>
  );
}

function LaunchBanner({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const styles =
    tone === 'dark'
      ? 'border-rose-400/40 bg-rose-500/15 text-rose-200'
      : 'border-rose-200 bg-rose-50 text-rose-700';
  return (
    <div
      className={`inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border px-4 py-1.5 text-sm font-semibold ${styles}`}
    >
      <span className="inline-flex items-center gap-1.5 motion-safe:animate-pulse">
        <Flame className="h-4 w-4 shrink-0" /> Limited-time launch
      </span>
      <span>
        &middot; ${paidPlaybook.price} now, then ${paidPlaybook.listPrice} &middot; ends in{' '}
        <CountdownText />
      </span>
    </div>
  );
}

export default function PlaybookPage() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 pb-24 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* SECTION 1: HERO */}
      <section className="relative px-4 pt-16 pb-14">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[560px] -translate-x-1/2 rounded-full bg-emerald-300/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-8 h-64 w-64 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="container relative z-10 mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            The $1K Playbook
          </div>
          <h1 className="mt-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
            Land Your First Paying Freelance Client in the Next 30 Days
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            The exact day-by-day system that takes you from &ldquo;I have skills but no clients&rdquo; to a
            signed, paying project &mdash; with word-for-word scripts, proposal templates, and pricing
            formulas. No guesswork. No waiting for referrals. No fighting for scraps on job boards.
          </p>
          <div className="mt-8">
            <PriceTag />
          </div>
          <div className="mt-5 flex justify-center">
            <LaunchBanner />
          </div>
          <div className="mt-6">
            <BuyButton label={`Get the $1K Playbook — $${paidPlaybook.price}`} className="px-8 py-6" />
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Instant download &middot; Works for writers, designers, developers &amp; any freelancer &middot;
            Refunds available through Gumroad
          </p>
          <p className="mt-4 text-sm font-medium text-slate-600">
            Every week without a system is another week of an empty calendar.
          </p>
        </div>
      </section>

      {/* SECTION 2: THE PROBLEM */}
      <section className="px-4 py-12">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Getting Your First Client Is the Hardest Part of Freelancing
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
            <p>
              You have a skill people will pay for. Writing, design, development, marketing, admin &mdash;
              whatever it is, businesses need it. So why is your calendar empty and your bank account
              waiting?
            </p>
            <p>
              Here&rsquo;s the honest truth every new freelancer runs into: the first client is the hardest
              to land. Not because you&rsquo;re not good enough, but because nobody teaches you the actual{' '}
              <em>system</em> for getting hired. So you end up:
            </p>
          </div>
          <ul className="mt-5 space-y-3">
            {[
              'Sending applications into the void on Upwork and Fiverr, competing against hundreds of people racing to the bottom on price',
              'Staring at a blank screen trying to write a pitch, with no idea what actually makes someone reply',
              'Undercharging because you’re terrified of scaring the client away — then resenting the work',
              'Waiting and hoping for referrals that may never come',
              'Reading endless free “tips” that never add up to a plan you can actually follow',
            ].map((point) => (
              <li key={point} className="flex gap-3 text-slate-600">
                <X className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-base leading-relaxed text-slate-600">
            Most people trying to start freelancing with no experience quit here &mdash; not because
            freelancing doesn&rsquo;t work, but because they never had a step-by-step path from zero to
            their first paycheck. That&rsquo;s exactly the gap this playbook closes.
          </p>
        </div>
      </section>

      {/* SECTION 3: THE SOLUTION */}
      <section className="px-4 py-12">
        <div className="container mx-auto max-w-3xl rounded-3xl border border-slate-200/70 bg-white/80 p-8 shadow-sm md:p-10">
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
            A Day-by-Day Plan From Zero to Your First $1,000
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
            <p>
              The $1K Playbook isn&rsquo;t another list of vague tips. It&rsquo;s a structured, day-by-day
              system that tells you exactly what to do each day for 30 days to land your first paying
              client &mdash; and build the foundation to keep landing more.
            </p>
            <p>
              Instead of guessing, you follow the plan. Each day has a clear action. By the end of 30
              days, you&rsquo;ve sent real pitches to real prospects using proven scripts, sent
              professional proposals that close, and priced your work so you attract premium clients
              instead of bargain-hunters.
            </p>
            <p>
              It&rsquo;s built on the same fundamentals that actually work in 2026: clear positioning,
              targeted outreach, genuine personalization, and confident pricing. The freelancers who win
              aren&rsquo;t the most talented &mdash; they&rsquo;re the ones who treat client-getting as a
              repeatable system. This gives you that system, done for you.
            </p>
          </div>
          <div className="mt-7">
            <BuyButton label="Start Landing Clients — Get the Playbook" />
          </div>
        </div>
      </section>

      {/* SECTION 4: WHAT'S INSIDE */}
      <section className="px-4 py-12">
        <div className="container mx-auto max-w-5xl">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 shadow-sm">
              What&rsquo;s inside
            </div>
            <h2 className="mt-4 text-2xl font-bold text-gray-900 md:text-3xl">
              What&rsquo;s Inside the $1K Playbook
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whatsInside.map(({ icon: Icon, title, body }) => (
              <Card
                key={title}
                className="group relative overflow-hidden border border-slate-200/70 bg-white/90 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <CardHeader className="space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 shadow-sm">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg">{title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-slate-600">
                    {body}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHO IT'S FOR */}
      <section className="px-4 py-12">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Who This Is For</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            The $1K Playbook works for any freelancer selling a service, including:
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audience.map(({ label, detail }) => (
              <div
                key={label}
                className="rounded-2xl border border-slate-200/70 bg-white/90 p-5 shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-600" />
                  <span className="font-semibold text-slate-900">{label}</span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-600">
            If you have a skill someone will pay for and you need your first (or next) client, this is
            built for you. It works whether you&rsquo;re starting freelancing with zero experience or
            you&rsquo;ve done a few projects and want a repeatable system to land clients consistently.
          </p>

          <div className="mt-8 rounded-2xl border border-amber-200/70 bg-amber-50/60 p-6">
            <h3 className="text-lg font-semibold text-slate-900">This is NOT for you if:</h3>
            <ul className="mt-4 space-y-3">
              {notForYou.map((item) => (
                <li key={item} className="flex gap-3 text-slate-700">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-slate-600">
              Honesty matters: this is a system that works if you work it. It removes the guesswork, not
              the effort.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 6: VALUE STACK & PRICE */}
      <section className="px-4 py-12">
        <div className="container mx-auto max-w-3xl rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-white via-emerald-50/50 to-sky-50/40 p-8 shadow-sm md:p-10">
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Everything You Get for ${paidPlaybook.price}</h2>
          <ul className="mt-6 space-y-3">
            {valueStack.map((item) => (
              <li key={item} className="flex items-center gap-3 text-slate-700">
                <Check className="h-5 w-5 shrink-0 text-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
            <p>
              One freelance client typically pays anywhere from a few hundred to a few thousand dollars.
              This playbook costs <strong className="text-slate-900">${paidPlaybook.price}</strong> &mdash;
              less than most freelancers charge for a single hour of work.
            </p>
            <p>
              Put another way: if this system helps you land just one client, it pays for itself many
              times over on the first project alone. Everything after that is profit you wouldn&rsquo;t
              have had otherwise.
            </p>
          </div>
          <div className="mt-7">
            <PriceTag align="start" />
          </div>
          <div className="mt-4">
            <LaunchBanner />
          </div>
          <div className="mt-6">
            <BuyButton label={`Get Instant Access — $${paidPlaybook.price}`} />
          </div>
        </div>
      </section>

      {/* SECTION 7: RISK REVERSAL */}
      <section className="px-4 py-12">
        <div className="container mx-auto max-w-3xl">
          <div className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white/90 p-6 shadow-sm md:p-8">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Try It Risk-Free</h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  The $1K Playbook is delivered instantly through Gumroad, and refunds are available
                  through Gumroad if it&rsquo;s not the right fit for you. That means you can get the full
                  system, go through the entire 30-day plan, and see the scripts, proposals, and pricing
                  formulas for yourself.
                </p>
                <p>
                  You&rsquo;re not locked in. Download it, use it, and if it&rsquo;s genuinely not for you,
                  Gumroad&rsquo;s refund process is there. The only thing you&rsquo;re risking is staying
                  stuck where you are right now.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: FAQ */}
      <section className="px-4 py-12">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Frequently Asked Questions</h2>
          <div className="mt-6 divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/70 bg-white/90 shadow-sm">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-emerald-600 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="pb-5 text-base leading-relaxed text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FREE RESOURCES / INTERNAL LINKS */}
      <section className="px-4 py-12">
        <div className="container mx-auto max-w-5xl">
          <div className="rounded-3xl border border-slate-200/70 bg-white/80 p-8 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">Free resources to go with it</h2>
            <p className="mt-2 text-sm text-slate-600">
              The playbook works alongside our free tools and guides &mdash; use them as you work the plan.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Link
                href="/freelance-rate-calculator"
                className="flex items-center justify-between rounded-xl border border-slate-200/70 bg-white px-4 py-3 text-sm font-semibold text-emerald-700 transition-colors hover:border-emerald-300 hover:text-emerald-800"
              >
                Free rate calculator
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/invoice-generator"
                className="flex items-center justify-between rounded-xl border border-slate-200/70 bg-white px-4 py-3 text-sm font-semibold text-emerald-700 transition-colors hover:border-emerald-300 hover:text-emerald-800"
              >
                Invoice generator
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/blog/cold-email-templates"
                className="flex items-center justify-between rounded-xl border border-slate-200/70 bg-white px-4 py-3 text-sm font-semibold text-emerald-700 transition-colors hover:border-emerald-300 hover:text-emerald-800"
              >
                Free cold email templates
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/blog/how-to-make-money-with-a-website"
                className="flex items-center justify-between rounded-xl border border-slate-200/70 bg-white px-4 py-3 text-sm font-semibold text-emerald-700 transition-colors hover:border-emerald-300 hover:text-emerald-800"
              >
                Make money with a website
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: FINAL CTA */}
      <section className="px-4 py-16">
        <div className="container relative z-10 mx-auto max-w-3xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 p-8 text-center shadow-xl md:p-12">
          <div className="pointer-events-none absolute -top-20 left-1/2 h-56 w-72 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="relative">
            <h2 className="text-2xl font-bold text-white md:text-3xl">Your First Client Is 30 Days Away</h2>
            <div className="mx-auto mt-5 max-w-2xl space-y-4 text-base leading-relaxed text-slate-300">
              <p>
                You already have the skill. What you&rsquo;ve been missing is the system for getting hired
                &mdash; the exact steps, the words that get replies, the proposals that close, and the
                pricing that pays. That&rsquo;s what the $1K Playbook gives you.
              </p>
              <p>
                You can keep guessing, keep sending pitches into the void, and keep waiting. Or you can
                follow a proven day-by-day plan and land your first paying client in the next 30 days.
              </p>
            </div>
            <div className="mt-6 flex justify-center">
              <LaunchBanner tone="dark" />
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <span className="text-lg font-medium text-slate-400 line-through">${paidPlaybook.listPrice}</span>
              <span className="text-3xl font-bold text-white">${paidPlaybook.price}</span>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                {`${paidPlaybook.discountLabel} · save $${savings}`}
              </span>
            </div>
            <div className="mt-6">
              <BuyButton label={`Get the $1K Playbook Now — $${paidPlaybook.price}`} className="px-8 py-6" />
            </div>
            <p className="mt-4 text-sm text-slate-400">
              Instant download &middot; For any freelance skill &middot; Refunds available through Gumroad
            </p>
            <p className="mt-6 text-sm text-slate-400">
              Not ready yet? Grab the free starter guide &mdash;{' '}
              <a
                href={freeGuideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
              >
                Your First $500 in 14 Days
              </a>{' '}
              &mdash; a 3-step playbook to land your first paying client at no cost.
            </p>
          </div>
        </div>
      </section>

      {/* STICKY MOBILE BUY BAR */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/95 px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
          <div className="flex items-baseline gap-2">
            <span className="text-sm text-slate-400 line-through">${paidPlaybook.listPrice}</span>
            <span className="text-xl font-bold text-slate-900">${paidPlaybook.price}</span>
          </div>
          <a href={buyUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
            <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
              Get it &mdash; ${paidPlaybook.price}
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
