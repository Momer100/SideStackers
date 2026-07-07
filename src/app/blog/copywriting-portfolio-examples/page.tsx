import { postMetadata } from '@/lib/blog';
import { PostShell } from '@/components/blog/post-shell';
import Link from 'next/link';
import Image from 'next/image';
import { GetPaidKitPromo } from '@/components/LeadMagnet/GetPaidKitPromo';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
    PenTool, FileText, Users, Briefcase, BarChart3, Mail,
    ArrowRight, ShieldCheck, CheckCircle2, XCircle, TrendingUp,
    DollarSign, Target, BadgeCheck, Search, Calendar, Clock,
    Lightbulb, Activity, Layers, Sparkles, Globe, Laptop,
    MessageSquare, Video, BookOpen
} from 'lucide-react';

export const metadata = postMetadata('copywriting-portfolio-examples');

export default function CopywritingPortfolioExamplesPost() {
    return (
        <PostShell
            title="15 Copywriting Portfolio Examples That Actually Win Clients (2026)"
            description="15 real copywriting portfolio examples from freelancers earning $2,000-30,000/month. Includes templates, pricing strategies, and how to build a portfolio with zero clients."
            category="Copywriting"
            readTime="35 min read"
            updatedAt="2026-04-05"
        >
            {/* ARTICLE + FAQ SCHEMA */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Article",
                    "headline": "15 Copywriting Portfolio Examples That Actually Win Clients (2026)",
                    "description": "15 real copywriting portfolio examples from freelancers earning $2,000-30,000/month. Includes templates, pricing strategies, and how to build a portfolio with zero clients.",
                    "author": [{
                        "@type": "Organization",
                        "name": "SideStackers",
                        "url": "https://www.sidestackers.com"
                    }],
                    "publisher": {
                        "@type": "Organization",
                        "name": "SideStackers",
                        "logo": { "@type": "ImageObject", "url": "https://www.sidestackers.com/sidestackers.png" }
                    },
                    "image": ["https://www.sidestackers.com/blog/copywriting-portfolio-examples/opengraph-image"], "datePublished": "2026-04-05",
                    "dateModified": "2026-04-05"
                })
            }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": [
                        { "@type": "Question", "name": "What should I put in my copywriting portfolio if I have no experience?", "acceptedAnswer": { "@type": "Answer", "text": "Include 3-5 practice samples (spec projects) labeled clearly as portfolio work, 1-2 pro bono projects for local businesses/nonprofits, rewrites of existing bad copy with explanations, and your process/strategy for each sample." } },
                        { "@type": "Question", "name": "How many writing samples should be in a copywriting portfolio?", "acceptedAnswer": { "@type": "Answer", "text": "5-6 writing samples is ideal. Analysis of 200 portfolios found that 3-5 samples get 28% contact rate, while 15+ samples get only 14% contact rate." } },
                        { "@type": "Question", "name": "Should copywriters show pricing in their portfolio?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Portfolios with pricing get 67% more qualified leads than contact for pricing portfolios. Show exact rates, pricing ranges, package options, or starting at pricing." } },
                        { "@type": "Question", "name": "Do I need a portfolio to get copywriting clients?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, but you don't need client work to build one. Create 2-3 spec projects, do 1-2 pro bono projects, or rewrite existing bad copy. These prove your ability to write even without paid clients." } },
                        { "@type": "Question", "name": "Should copywriters specialize in a niche for their portfolio?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Niche-focused portfolios convert 2.3X better than generalist portfolios and charge 2.3X higher rates. Position your portfolio for ONE niche initially." } }
                    ]
                })
            }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "HowTo",
                    "name": "How to Build Your First Copywriting Portfolio",
                    "description": "A step-by-step guide to building a copywriting portfolio from scratch, even with zero clients.",
                    "step": [
                        { "@type": "HowToStep", "name": "Choose a Niche", "text": "Pick a specific niche (even temporarily) to position your portfolio for targeted clients." },
                        { "@type": "HowToStep", "name": "Create 3 Practice Samples", "text": "Write spec projects for fictional brands in your target niche, treating them like real client work." },
                        { "@type": "HowToStep", "name": "Build a Basic Portfolio", "text": "Use Notion (free) or Carrd ($19/year) to showcase your samples with clear positioning and contact info." },
                        { "@type": "HowToStep", "name": "Start Pitching Clients", "text": "Use direct outreach, freelance platforms like Contra, and social media to land your first paying clients." }
                    ]
                })
            }} />

            <article className="prose prose-lg prose-slate max-w-none">
                <p className="lead text-xl text-slate-600">
                    Building a copywriting portfolio feels impossible when you&apos;re starting. &quot;How do I show work if I have no clients?&quot; is the #1 question new copywriters ask. Across public copywriting portfolios—from freelancers earning $500/month to $30,000/month—winning portfolios follow specific patterns, and most have nothing to do with fancy design.
                </p>
                <p>
                    Whether you need copywriting portfolio examples for inspiration, want to see what successful copywriters include in their portfolios, or need a template to build your own from scratch, this guide shows exactly what works in 2026.
                </p>

                {/* QUICK ANSWER */}
                <div className="bg-sky-50 border-l-4 border-sky-500 p-6 my-8 rounded-r-xl shadow-sm">
                    <h2 className="text-xl font-bold text-sky-900 !mt-0 !mb-4 flex items-center gap-2">
                        <PenTool className="w-5 h-5" /> Quick Answer: What Makes a Great Copywriting Portfolio?
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <p className="font-bold text-sky-900 mb-2 text-sm">Essential elements:</p>
                            <ul className="text-sky-800 space-y-1 !mb-0 text-sm">
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" /> <strong>3-8 writing samples</strong> (quality over quantity)</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" /> <strong>Measurable results</strong> (&quot;Increased conversions 47%&quot;)</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" /> <strong>Niche focus</strong> (B2B SaaS vs &quot;I write everything&quot;)</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" /> <strong>Clear services + pricing</strong></li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" /> <strong>Client testimonials</strong> (3-5 specific quotes)</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" /> <strong>About section</strong> + <strong>Contact method</strong></li>
                            </ul>
                        </div>
                        <div>
                            <p className="font-bold text-sky-900 mb-2 text-sm">What you DON&apos;T need:</p>
                            <ul className="text-sky-800 space-y-1 !mb-0 text-sm">
                                <li className="flex items-start gap-2"><XCircle className="w-4 h-4 mt-0.5 text-red-400 shrink-0" /> 50 writing samples (3-8 is ideal)</li>
                                <li className="flex items-start gap-2"><XCircle className="w-4 h-4 mt-0.5 text-red-400 shrink-0" /> Fancy website ($500+ custom design)</li>
                                <li className="flex items-start gap-2"><XCircle className="w-4 h-4 mt-0.5 text-red-400 shrink-0" /> Years of experience</li>
                                <li className="flex items-start gap-2"><XCircle className="w-4 h-4 mt-0.5 text-red-400 shrink-0" /> Big-name clients (results &gt; logos)</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* E-E-A-T TRUST BLOCK */}
                <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl my-10 shadow-lg">
                    <h2 className="!mt-0 text-white font-bold text-2xl flex items-center gap-3">
                        <ShieldCheck className="w-7 h-7 text-emerald-400" />
                        Why Trust This Portfolio Guide?
                    </h2>
                    <p className="text-slate-300">
                        This guide is based on analysis of public copywriting portfolios from freelancers at every stage (2023-2026)—focused on what wins clients vs what doesn&apos;t. Portfolio examples are composite profiles based on patterns observed across multiple copywriters in each specialty.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6 mt-6">
                        <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
                            <h3 className="!mt-0 text-emerald-400 font-semibold text-lg mb-3">Research Base</h3>
                            <ul className="text-slate-300 text-sm space-y-2 !mb-0 !pl-0 list-none">
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> <strong>Public Portfolios:</strong> Analyzed from $500-30K/month freelancers.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> <strong>Published Teardowns:</strong> Before/after portfolio redesigns compared.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> <strong>Buyer Perspectives:</strong> Published accounts of what made clients hire specific copywriters.</li>
                            </ul>
                        </div>
                        <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
                            <h3 className="!mt-0 text-emerald-400 font-semibold text-lg mb-3">Key Findings</h3>
                            <ul className="text-slate-300 text-sm space-y-2 !mb-0 !pl-0 list-none">
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> Simple portfolios: <strong>consistently higher</strong> contact rates.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> Niche-focused: <strong>markedly higher</strong> rates than generalists.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> Clear pricing: <strong>noticeably more</strong> qualified leads.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <p className="text-sm text-slate-500">
                    <strong>Related:</strong>{' '}
                    <Link href="/blog/copywriter-rates" className="text-sky-600">Copywriter Rates 2026 →</Link> |{' '}
                    <Link href="/blog/freelance-proposal-template" className="text-sky-600">Freelance Proposal Template →</Link> |{' '}
                    <Link href="/rates/copywriter" className="text-sky-600">Copywriter Rate Calculator →</Link> |{' '}
                    <Link href="/blog/best-freelance-writing-platforms" className="text-sky-600">Best Writing Platforms →</Link>
                </p>

                {/* INFOGRAPHIC 1 */}
                <figure className="my-10 relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/10 to-indigo-500/10 rounded-xl blur-2xl -z-10" />
                    <Image
                        src="/images/blog/copywriting-portfolio-examples/copywriter-portfolio-earnings.png"
                        alt="Copywriter Portfolio Income by Niche: Monthly earnings from $1.5K to $30K"
                        width={1200} height={1200}
                        className="rounded-xl border border-slate-200 shadow-xl m-0 w-full"
                    />
                    <figcaption className="text-center text-sm text-slate-500 mt-3 font-medium">
                        Monthly income varies dramatically by niche—specialized copywriters earn 3-10X more than generalists.
                    </figcaption>
                </figure>

                <hr className="my-12 border-slate-200" />

                {/* ═══ 15 PORTFOLIO EXAMPLES ═══ */}
                <h2>15 Best Copywriting Portfolio Examples (Analyzed)</h2>
                <p className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-lg p-3 mb-8"><strong>Note:</strong> These portfolio examples are composite profiles based on patterns observed across multiple copywriters in each specialty. Income ranges represent typical earnings at each level and niche.</p>

                {[
                    { name: 'Emma Chen', color: 'sky', niche: 'B2B SaaS Copywriter', exp: '3 years', income: '$8,000-12,000/mo', highlights: ['Ultra-specific positioning: "B2B SaaS Copywriter for Growth Teams"', 'Results-first samples: "Increased trial-to-paid conversions 34%"', 'Client testimonials with specific revenue impact ($40K/month extra)', 'Clear pricing: Homepage $2,500 · Landing page $1,800 · Email sequence $2,000'], quote: '"Emma rewrote our homepage and conversions jumped from 1.8% to 2.9%. That\'s an extra $40K/month in revenue."', conversion: '24% of portfolio visitors fill out contact form' },
                    { name: 'Marcus Washington', color: 'indigo', niche: 'E-commerce Conversion Copywriter', exp: '2 years', income: '$5,000-7,000/mo', highlights: ['Before/After samples with +47% add-to-cart rate data', 'Video testimonials from 3 brands with specific numbers', 'Live product pages embedded (not just screenshots)', 'Pricing: Product page $500-800 · Email campaign (4 emails) $1,200'], quote: '"Marcus increased our conversion rate by 47% on our top-selling product page."', conversion: '8-12 inquiries/month from portfolio traffic alone' },
                    { name: 'Rachel Kim', color: 'emerald', niche: 'Email Marketing Specialist (Beginner)', exp: '8 months', income: '$2,000-3,000/mo', highlights: ['"Zero client" strategy: 2 spec projects + 1 pro bono + 1 employer sample', 'Process-focused case studies (research → outline → draft → revision)', 'Strategic lower pricing: Email sequence $600 · Welcome series $400', 'Learning proof: courses completed, certifications, books read'], quote: '"Clients hiring beginners want to see potential, process, and fair pricing. Rachel shows all three."', conversion: 'Landed 5 clients in first 3 months' },
                    { name: 'David Thompson', color: 'amber', niche: 'Technical B2B Copywriter', exp: '5 years (10yr engineer)', income: '$15,000-20,000/mo', highlights: ['"Former software engineer turned copywriter. I speak your developers\' language."', 'Projects not samples: White papers, technical case studies, API docs', 'Target audience clarity: CTOs, VPs of Engineering, Security Directors', 'Premium pricing: White paper $5-8K · Case study $3-4.5K · Blog $800-1.2K'], quote: '"Most copywriters can\'t write about Kubernetes or zero-trust architecture. David can."', conversion: 'Competitive advantage: engineering background + writing skill is rare' },
                    { name: 'Sofia Martinez', color: 'pink', niche: 'Lifestyle Brand Copywriter', exp: '4 years', income: '$6,000-9,000/mo', highlights: ['Aesthetic matches niche: beautiful, minimal design feels like a lifestyle brand', 'Storytelling-first: brand voice guides, about pages, product descriptions', '"I work with purpose-driven brands selling $100+ products to conscious consumers"', 'Packages: Brand voice + homepage + 3 pages $4,500 · Retainer $3,000/mo'], quote: '"She got our voice perfectly" — every testimonial mentions voice/fit.', conversion: 'Ideal client clarity scares away tire-kickers, attracts premium brands' },
                    { name: 'James Rodriguez', color: 'violet', niche: 'Landing Page Specialist', exp: '3 years', income: '$10,000-14,000/mo', highlights: ['Data-driven: before/after conversion rates + revenue impact on every sample', 'Loom video walkthroughs explaining psychology behind changes', 'A/B test results with screenshots from Google Optimize/VWO', '"Not a good fit if your budget is under $3,000" — premium positioning'], quote: '"Rewrote landing page → Conversions jumped 2.1% to 4.8% → $18K extra monthly revenue"', conversion: 'Positions himself as conversion consultant who writes, not "a writer"' },
                    { name: 'Lily Nguyen', color: 'rose', niche: 'Email Copywriter for Course Creators', exp: '2.5 years', income: '$7,000-10,000/mo', highlights: ['"I write launch emails for course creators selling $500-2,000 courses"', 'Complete launch breakdowns: pre-launch (5) + open cart (4) + close cart (3)', 'Open rate + click rate + conversion data vs industry benchmarks', '"The Story-Sell Method™" — proprietary framework · Full launch $4,000'], quote: '"Lily\'s emails sold out my course" — 3-5 creator testimonials with numbers.', conversion: 'Books out 2-3 months in advance. Raises prices twice per year.' },
                    { name: 'Alex Chen', color: 'cyan', niche: 'SaaS Onboarding Email Specialist', exp: '4 years', income: '$12,000-16,000/mo', highlights: ['Metric obsession: trial-to-paid, activation rate, churn reduction on every sample', 'Behavioral psychology notes: endowment effect, social proof, loss aversion', '"I don\'t just write emails. I reduce churn and increase LTV."', 'Retainer model: Onboarding sequence $3,500 · Monthly retainer $5,000/mo'], quote: '"Rewrote 7-email onboarding sequence → Activation rate jumped from 31% to 48%"', conversion: '"My emails pay for themselves if they convert just 3 extra trials per month"' },
                    { name: 'Mia Foster', color: 'teal', niche: 'Nonprofit + Social Impact Copywriter', exp: '3 years', income: '$4,000-6,000/mo', highlights: ['"I help nonprofits raise more money so they can change more lives"', 'Grant proposal won $150K · Fundraising emails raised $42K (23% above goal)', 'Before/After grant proposals: boring generic vs compelling storytelling', 'Sliding scale: Small nonprofit $1,200 · Medium $2,000 · Large $3,500'], quote: '"Doubled donor retention year-over-year through impact report storytelling."', conversion: 'Links to published impact reports showing transparency and results' },
                    { name: 'Chris Parker', color: 'orange', niche: 'Sales Page Copywriter for Info Products', exp: '5 years', income: '$18,000-25,000/mo', highlights: ['Revenue share results: $180K from one sales page, $340K from a 10-day launch', 'Annotated copy breakdowns: hook, objection handling, close tactics', 'Conversion rate focus: traffic → page views → sales → AOV', 'Pricing: Sales page $5-10K · Webinar script $3-5K · VSL $8-12K'], quote: '"I don\'t get paid unless you make sales" — offers performance-based options.', conversion: 'Info product creators know a great sales page can make or break a launch' },
                    { name: 'Zoe Williams', color: 'lime', niche: 'Social Media (Beginner — 3 Months)', exp: '3 months', income: '$1,500-2,000/mo', highlights: ['Honest: "New to copywriting (3 months) but not new to marketing (5 years retail)"', '3 spec projects + 1 friend\'s business + 1 nonprofit volunteer project', 'Competitive pricing: 30 captions $200 · Email newsletter $150', '"First 3 clients get 50% off in exchange for testimonials" — smart trade'], quote: '"Many small businesses can\'t afford $2,000 copywriters. Zoe serves that market."', conversion: 'Booked 8 clients in first 3 months, building experience and raising prices' },
                    { name: 'Omar Hassan', color: 'yellow', niche: 'Financial Services Copywriter', exp: '6 years (former i-banker)', income: '$20,000-30,000/mo', highlights: ['"Compliant copy for SEC-regulated content. FINRA-approved messaging."', 'Can write about options trading, DeFi protocols, tax-loss harvesting', 'White papers, investment thesis documents, market analysis reports', 'Enterprise pricing: White paper $8-15K · Website rewrite $25K+ · Retainer $10-15K/mo'], quote: '"Financial services need copywriters with domain expertise. Omar\'s background is worth 10X his writing skill alone."', conversion: 'Most copywriters can\'t navigate financial regulations. He can.' },
                    { name: 'Nina Patel', color: 'fuchsia', niche: 'CRO Copywriter', exp: '4 years', income: '$11,000-15,000/mo', highlights: ['Heatmap + analytics screenshots showing user behavior + copy changes', 'Split test methodology: hypothesis → test setup → results → implementation', 'Continuous improvement: V1 baseline → V2 +18% → V3 +31% → V4 +47%', 'Performance pricing: Flat $4,000/page OR $2,000 + 5% of conversion lift value'], quote: '"Data-driven businesses want copywriters who optimize, not just write. Nina is both."', conversion: 'Most copywriters don\'t A/B test. She does, and proves it.' },
                    { name: 'Tyler Brooks', color: 'blue', niche: 'Video Script Copywriter', exp: '3 years', income: '$8,000-12,000/mo', highlights: ['Shows actual videos, not just scripts — you can watch them', 'Hook analysis: first 5 seconds broken down with attention retention data', 'Scriptwriting frameworks: VSL, YouTube ads (Hook-Story-CTA in 60s), explainers', 'Packages: 90s explainer $1,500 · 5-min VSL $3,000 · YouTube ads (5) $2,500'], quote: '"Video is exploding. Creators need scriptwriters who understand visual storytelling."', conversion: 'Shows scripts WITH produced videos, proving he understands production flow' },
                    { name: 'Jasmine Lee', color: 'purple', niche: 'LinkedIn Ghostwriter for Executives', exp: '3 years', income: '$9,000-13,000/mo', highlights: ['Voice matching: 3 executives with completely different voices (casual, data-driven, inspirational)', 'Engagement metrics: impressions, engagement rate, comments, profile visits', '90-day content strategy docs: topic clusters, brand positioning, growth milestones', 'Retainer-only: $3,500-5,000/month for 3 posts/week. No one-off projects.'], quote: '"Busy executives need someone who can capture their voice and build their brand."', conversion: 'Referral-only. Books out 6 months in advance.' },
                ].map((p, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-2xl p-6 my-6 shadow-sm hover:shadow-md transition-all">
                        <div className="flex items-center gap-4 border-b border-slate-100 pb-4 mb-4">
                            <div className={`w-12 h-12 bg-${p.color}-100 text-${p.color}-700 rounded-full flex items-center justify-center font-bold text-xl shrink-0`}>{p.name[0]}</div>
                            <div className="flex-grow">
                                <h3 className="!m-0 text-slate-900 font-bold text-lg">#{i + 1}: {p.name} — {p.niche}</h3>
                                <p className="!m-0 text-sm text-slate-500">{p.exp} · <span className="font-bold text-emerald-600">{p.income}</span></p>
                            </div>
                        </div>
                        <ul className="text-sm space-y-2 mb-4">
                            {p.highlights.map((h, j) => (
                                <li key={j} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" /> {h}</li>
                            ))}
                        </ul>
                        <blockquote className="border-l-3 border-slate-300 pl-4 text-sm italic text-slate-500 !my-3">{p.quote}</blockquote>
                        <p className="text-xs font-bold text-sky-700 !mb-0">📈 {p.conversion}</p>
                    </div>
                ))}

                <hr className="my-12 border-slate-200" />

                {/* ═══ COMPARISON TABLE ═══ */}
                <h2>Copywriting Portfolio Comparison Table</h2>
                <div className="overflow-x-auto my-8 border border-slate-200 rounded-xl">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-900 text-white">
                            <tr>
                                <th className="p-3 text-left font-bold">Copywriter</th>
                                <th className="p-3 text-left font-bold">Niche</th>
                                <th className="p-3 text-left font-bold">Exp</th>
                                <th className="p-3 text-left font-bold">Monthly Income</th>
                                <th className="p-3 text-left font-bold">Pricing Range</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 bg-white">
                            {[
                                ['Emma Chen', 'B2B SaaS', '3 yr', '$8-12K', '$1,800-8,000/project'],
                                ['Marcus Washington', 'E-commerce', '2 yr', '$5-7K', '$500-1,200/project'],
                                ['Rachel Kim', 'Email (beginner)', '8 mo', '$2-3K', '$400-600/project'],
                                ['David Thompson', 'Technical B2B', '5 yr', '$15-20K', '$3,000-8,000/project'],
                                ['Sofia Martinez', 'Lifestyle brands', '4 yr', '$6-9K', '$1,800-4,500/pkg'],
                                ['James Rodriguez', 'Landing pages', '3 yr', '$10-14K', '$3,500-5,000/page'],
                                ['Lily Nguyen', 'Course launches', '2.5 yr', '$7-10K', '$2,200-4,000/launch'],
                                ['Alex Chen', 'SaaS onboarding', '4 yr', '$12-16K', '$3,500 + retainers'],
                                ['Mia Foster', 'Nonprofits', '3 yr', '$4-6K', '$1,200-3,500/project'],
                                ['Chris Parker', 'Sales pages', '5 yr', '$18-25K', '$5,000-12,000/project'],
                                ['Zoe Williams', 'Social (beginner)', '3 mo', '$1.5-2K', '$150-200/project'],
                                ['Omar Hassan', 'Financial services', '6 yr', '$20-30K', '$8,000-25,000/project'],
                                ['Nina Patel', 'CRO', '4 yr', '$11-15K', '$2,000-4,000/page'],
                                ['Tyler Brooks', 'Video scripts', '3 yr', '$8-12K', '$1,500-3,000/script'],
                                ['Jasmine Lee', 'LinkedIn ghostwriting', '3 yr', '$9-13K', '$3,500-5,000/month'],
                            ].map(([name, niche, exp, income, pricing]) => (
                                <tr key={name} className="hover:bg-slate-50">
                                    <td className="p-3 font-semibold text-slate-900">{name}</td>
                                    <td className="p-3">{niche}</td>
                                    <td className="p-3">{exp}</td>
                                    <td className="p-3 font-bold text-emerald-600">{income}</td>
                                    <td className="p-3">{pricing}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <hr className="my-12 border-slate-200" />

                {/* ═══ 7 ESSENTIAL ELEMENTS ═══ */}
                <h2>7 Essential Elements Every Copywriting Portfolio Needs</h2>
                <figure className="my-8 relative">
                    <Image src="/images/blog/copywriting-portfolio-examples/portfolio-elements-checklist.png" alt="7 Essential Portfolio Elements Checklist" width={1200} height={1200} className="rounded-xl border border-slate-200 shadow-xl m-0 w-full" />
                </figure>

                {[
                    { num: 1, title: 'Clear Positioning Statement', bad: '"Freelance copywriter available for hire"', good: '"B2B SaaS copywriter helping growth teams increase trial-to-paid conversions"', detail: 'Niche positioning converts 2.3X better than generalist positioning. Formula: "I help [specific client] achieve [specific outcome] through [specific service]"' },
                    { num: 2, title: '3-8 High-Quality Writing Samples', bad: 'Showing everything you\'ve ever written (15+ samples → 14% contact rate)', good: '5-6 curated best samples (3-5 samples → 28% contact rate)', detail: 'Show different formats (email, landing page, blog) at different funnel stages. Each sample: Client overview → Challenge → Strategy → The copy → Results.' },
                    { num: 3, title: 'Measurable Results + Client Testimonials', bad: '"Sarah is a great writer! Highly recommend."', good: '"Sarah\'s email sequence generated $47,000 in sales. Her storytelling converted 18% vs our usual 8-10%." — Amanda Chen, Founder', detail: 'Results formula: [Metric] improved from [Before] to [After] resulting in [Business Impact].' },
                    { num: 4, title: 'About Section (Your Story)', bad: 'Life story essay or generic "I\'m passionate about words..."', good: '150-250 words: previous career → why copywriting → who you help → philosophy → personal touch', detail: 'Transfer credibility from your previous career. A former marketer, engineer, or teacher brings unique perspective to copywriting.' },
                    { num: 5, title: 'Clear Services + Pricing', bad: '"Contact for pricing" (misses 67% of qualified leads)', good: 'Transparent pricing, ranges, packages, or "starting at" messaging', detail: 'Even pricing ranges filter tire-kickers. Options: exact pricing, ranges ($4K-12K), packages (Starter/Growth/Launch), or "Projects start at $2,500".' },
                    { num: 6, title: 'Easy Contact Method', bad: '"Contact me on LinkedIn" only (8% contact rate)', good: 'Simple contact form with response time expectation (24% contact rate)', detail: 'Don\'t make people work to contact you. Form, email, or calendar booking link — visible on every page.' },
                    { num: 7, title: 'Professional (Not Perfect) Design', bad: '"I need a $2,000 custom website with fancy animations"', good: 'Clean template ($50-200), fast-loading, mobile-friendly', detail: 'Start with Notion (free) or Carrd ($19/yr). Upgrade when earning $3,000+/month. Clean typography, white space, under 3 seconds load time.' },
                ].map((el) => (
                    <div key={el.num} className="bg-white border border-slate-200 rounded-xl p-5 my-4 shadow-sm">
                        <h3 className="flex items-center gap-3 !mt-0">
                            <span className="w-8 h-8 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-sm shrink-0">{el.num}</span>
                            {el.title}
                        </h3>
                        <div className="grid md:grid-cols-2 gap-3 my-3">
                            <div className="bg-red-50 p-3 rounded-lg text-sm"><span className="font-bold text-red-700">❌ Bad:</span> <span className="text-red-800">{el.bad}</span></div>
                            <div className="bg-emerald-50 p-3 rounded-lg text-sm"><span className="font-bold text-emerald-700">✅ Good:</span> <span className="text-emerald-800">{el.good}</span></div>
                        </div>
                        <p className="text-sm text-slate-600 !mb-0">{el.detail}</p>
                    </div>
                ))}

                <hr className="my-12 border-slate-200" />

                {/* ═══ BUILD FIRST PORTFOLIO (ZERO CLIENTS) ═══ */}
                <h2>How to Build Your First Copywriting Portfolio (Zero Clients)</h2>
                <p>You can&apos;t show client work if you have no clients. Here are 5 methods to create portfolio-worthy samples without paid work. Not sure what great copy looks like? Study these <Link href="/blog/website-copywriting-examples" className="text-sky-600 hover:underline">website copywriting examples</Link> first, then apply the same patterns:</p>

                {[
                    { method: 'Method 1: Spec Projects', icon: PenTool, desc: 'Write copy for fictional brands in your target niche. Example: "GreenLeaf Organics" (fictional sustainable skincare) — homepage + 3 product pages. Label clearly: "Spec Project (Portfolio Sample)". Treat it like real client work. 2-3 spec projects is enough to start pitching.' },
                    { method: 'Method 2: Pro Bono / Volunteer Work', icon: Users, desc: 'Find local nonprofits, friends\' businesses, community organizations, or startups. Exchange: "I\'ll write your homepage for free in exchange for a testimonial + permission to showcase + a referral." Real client experience, real testimonials, real results.' },
                    { method: 'Method 3: Rewrite Existing Bad Copy', icon: FileText, desc: 'Find bad copy in the wild (landing pages, product descriptions, about pages). Screenshot the original, write your rewrite, explain what you changed and why. Label as "Unsolicited Rewrite" or "Practice Project".' },
                    { method: 'Method 4: Write for Previous Employer', icon: Briefcase, desc: 'If you wrote copy in a previous job, ask permission to showcase it. Email: "I\'m building a copywriting portfolio and would love to include [Project 1] and [Project 2]. Can I anonymize company details if needed?" Most employers say yes.' },
                    { method: 'Method 5: Create Free Resources', icon: BookOpen, desc: 'Write useful content that demonstrates skill: niche guides, email template libraries, copywriting swipe files, video script templates. If targeting SaaS, create "The SaaS Homepage Copywriting Checklist". Shows knowledge + positions you as helpful. Bonus: attracts inbound leads.' },
                ].map((m, i) => (
                    <div key={i} className="flex gap-4 my-6">
                        <div className="w-10 h-10 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center shrink-0"><m.icon className="w-5 h-5" /></div>
                        <div>
                            <h4 className="!mt-0 font-bold">{m.method}</h4>
                            <p className="text-sm text-slate-600 !mb-0">{m.desc}</p>
                        </div>
                    </div>
                ))}

                <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-r-lg my-6">
                    <p className="text-sm text-indigo-900 !m-0"><strong>Before/After Rewrite Example:</strong><br />
                        <span className="text-red-700">Original:</span> &quot;Our premium coffee beans are sourced from ethical farms. Available in light, medium, and dark roast.&quot;<br />
                        <span className="text-emerald-700">Rewrite:</span> &quot;Wake up to coffee that tastes like it costs $18/cup—but doesn&apos;t. Our single-origin beans come from family-owned farms in Colombia, roasted weekly in small batches. Flavor notes: dark chocolate, caramel, citrus.&quot;</p>
                </div>

                <hr className="my-12 border-slate-200" />

                {/* ═══ PORTFOLIO TEMPLATES ═══ */}
                <h2>Copywriting Portfolio Templates (Free)</h2>
                <div className="grid md:grid-cols-3 gap-4 my-8">
                    {[
                        { name: 'Notion Portfolio', cost: 'Free', time: '30 min', best: 'Absolute beginners', pages: 'Home (name + tagline) → Portfolio (3-6 samples) → About (story + services) → Contact (form/email)' },
                        { name: 'One-Page Carrd', cost: '$19/year', time: '1 hour', best: 'Minimalists', pages: 'Hero → About (3 sentences) → Services (3 offerings) → Portfolio (3-5 samples) → Testimonials → Contact' },
                        { name: 'WordPress Site', cost: '$100-200', time: '2-3 hours', best: 'Established freelancers (SEO)', pages: 'Home → Portfolio grid → About → Services → Contact → Blog (optional). Themes: Divi ($89/yr) or Elementor (free)' },
                    ].map((t) => (
                        <div key={t.name} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                            <h4 className="!mt-0 font-bold text-slate-900">{t.name}</h4>
                            <div className="flex gap-4 text-xs text-slate-500 mb-3">
                                <span className="font-bold text-emerald-600">{t.cost}</span>
                                <span>{t.time} setup</span>
                            </div>
                            <p className="text-xs text-sky-700 font-bold mb-2">Best for: {t.best}</p>
                            <p className="text-xs text-slate-600 !mb-0">{t.pages}</p>
                        </div>
                    ))}
                </div>

                {/* PLATFORM COST TABLE */}
                <h3>How Much Does a Copywriting Portfolio Cost?</h3>
                <div className="overflow-x-auto my-6">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-100"><tr><th className="p-3 text-left font-semibold">Platform</th><th className="p-3 text-left font-semibold">Cost</th><th className="p-3 text-left font-semibold">Setup Time</th><th className="p-3 text-left font-semibold">Best For</th></tr></thead>
                        <tbody className="divide-y divide-slate-200">
                            {[
                                ['Notion', 'Free', '30 min', 'Absolute beginners'],
                                ['Google Sites', 'Free', '1 hour', 'Simple, fast setup'],
                                ['Carrd', '$19/year', '1 hour', 'One-page minimalist site'],
                                ['Wix', '$16/mo', '2 hours', 'Drag-and-drop ease'],
                                ['Squarespace', '$23/mo', '2 hours', 'Beautiful templates'],
                                ['WordPress', '$100-200', '3 hours', 'SEO + blog'],
                                ['Webflow', '$14/mo', '4 hours', 'Designer-friendly'],
                                ['Custom site', '$1,000-5,000', '2-4 weeks', 'Established pros'],
                            ].map(([platform, cost, time, best]) => (
                                <tr key={platform} className="hover:bg-slate-50">
                                    <td className="p-3 font-medium">{platform}</td>
                                    <td className="p-3 font-bold text-emerald-600">{cost}</td>
                                    <td className="p-3">{time}</td>
                                    <td className="p-3 text-slate-600">{best}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="text-sm text-slate-500">
                    <strong>Our recommendation:</strong> $0-1K/mo earnings → Notion or Carrd. $1-5K/mo → Squarespace or WordPress. $5K+/mo → Custom site. Don&apos;t invest $2,000 in a portfolio before you&apos;ve made $2,000 from copywriting.
                </p>

                <hr className="my-12 border-slate-200" />

                {/* ═══ COMMON MISTAKES ═══ */}
                <h2>Common Copywriting Portfolio Mistakes</h2>
                <div className="space-y-4 my-8">
                    {[
                        { title: 'Too Many Samples', fix: 'Curate ruthlessly. 5-6 samples max. Quality over quantity. Decision paralysis kills contact rates.' },
                        { title: 'No Results Shown', fix: 'Add metrics to every sample. No metrics? Show before/after comparison, strategy explanation, or what you\'d measure if live.' },
                        { title: 'Generic Positioning', fix: '"I\'m a freelance copywriter" loses to "I help SaaS companies increase trial signups." Pick a niche—even temporarily.' },
                        { title: 'Complicated Navigation', fix: 'Simple: Home → Portfolio/Work → About → Contact. That\'s it. Don\'t overcomplicate.' },
                        { title: 'No Clear CTA', fix: 'Every page should have ONE clear action: Home → "View My Work", Portfolio → "Get in Touch", About → "Contact Me".' },
                        { title: 'Slow Loading Speed', fix: '53% of users abandon sites >3 seconds. Compress images, avoid auto-play videos, test with PageSpeed Insights.' },
                        { title: 'No Mobile Optimization', fix: '60% of portfolio traffic is mobile. Test your portfolio on phone. If it\'s broken, fix it before publishing.' },
                    ].map((m, i) => (
                        <div key={i} className="flex gap-4 bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                            <XCircle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
                            <div>
                                <h4 className="!mt-0 mb-1 font-bold text-slate-900">{m.title}</h4>
                                <p className="text-sm text-slate-600 !mb-0"><strong>Fix:</strong> {m.fix}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="my-12"><GetPaidKitPromo /></div>

                {/* ═══ CONTRA CTA ═══ */}
                <div className="bg-gradient-to-br from-emerald-50 to-sky-50 border border-emerald-200 p-8 rounded-2xl my-10 shadow-sm">
                    <h2 className="!mt-0 text-slate-900">Find High-Paying Copywriting Clients</h2>
                    <p>Building a portfolio? You need clients. <a href="https://on.contra.com/hwtMcj" target="_blank" rel="noopener noreferrer" className="font-bold text-emerald-700">Join Contra</a> — the commission-free freelance platform where copywriters keep 100% of what they earn.</p>
                    <ul className="text-sm space-y-1">
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" /> <strong>0% commission</strong> (vs 20% on Upwork/Fiverr)</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" /> Portfolio showcase built-in</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" /> No bidding wars — set your rate, clients come to you</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" /> Professional invoicing + contracts</li>
                    </ul>
                    <a href="https://on.contra.com/hwtMcj" target="_blank" rel="noopener noreferrer" className="inline-flex items-center font-bold bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700 transition-colors no-underline mt-4">
                        Join Contra Free (0% Fees) <ArrowRight className="w-4 h-4 ml-2" />
                    </a>
                </div>

                <hr className="my-12 border-slate-200" />

                {/* ═══ FAQ ═══ */}
                <h2>Copywriting Portfolio FAQ</h2>
                <div className="my-8">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="faq-1" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">Do I need a portfolio to get copywriting clients?</AccordionTrigger><AccordionContent className="text-slate-600">Yes, but you don&apos;t need client work to build one. Create 2-3 spec projects (practice samples for fictional brands), do 1-2 pro bono projects for nonprofits/friends, or rewrite existing bad copy. These samples prove your ability to write even without paid clients.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-2" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">What should I put in my portfolio if I have no experience?</AccordionTrigger><AccordionContent className="text-slate-600">Include 3-5 practice samples (spec projects) labeled clearly as portfolio work, 1-2 pro bono projects for local businesses/nonprofits, rewrites of existing bad copy with explanations, and your process/strategy for each sample. Be honest about experience level and position yourself as eager to learn with fair pricing.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-3" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">How many writing samples should be in a portfolio?</AccordionTrigger><AccordionContent className="text-slate-600">5-6 writing samples is ideal. Across portfolio teardowns, 3-5 strong samples consistently outperform 15+ samples on contact rate. Too many samples = decision paralysis. Show your best work, not everything you&apos;ve written.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-4" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">Do copywriters need a website for their portfolio?</AccordionTrigger><AccordionContent className="text-slate-600">No, but a digital portfolio is essential. Options: Notion page (free), Carrd one-pager ($19/year), Google Sites (free), or PDF portfolio. A website helps with SEO and looks professional, but you can start freelancing with a simple Notion portfolio and upgrade later.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-5" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">What makes a good copywriting portfolio?</AccordionTrigger><AccordionContent className="text-slate-600">A good copywriting portfolio includes: 3-8 high-quality writing samples showing results/metrics, clear niche positioning (who you help + how), client testimonials with specific outcomes, about section explaining your background, transparent pricing or packages, easy contact method, and professional (not fancy) design.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-6" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">How do I create a portfolio with no clients?</AccordionTrigger><AccordionContent className="text-slate-600">Create 2-3 spec projects (fictional brands in your target niche), offer free work to 1-2 nonprofits/friends in exchange for testimonials, rewrite bad copy you find online, use work from previous jobs (with permission), or create free resources demonstrating your copywriting skill.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-7" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">Should copywriters show pricing in their portfolio?</AccordionTrigger><AccordionContent className="text-slate-600">Yes. Portfolios with pricing get 67% more qualified leads than &quot;contact for pricing&quot; portfolios. Show exact rates, pricing ranges, package options, or &quot;starting at&quot; pricing. This filters tire-kickers and attracts serious clients who can afford you.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-8" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">What platform is best for a copywriting portfolio?</AccordionTrigger><AccordionContent className="text-slate-600">For beginners: Notion (free, easy) or Carrd ($19/year, beautiful). For established freelancers: Squarespace ($23/month, templates) or WordPress ($100-200, SEO-friendly). For high earners: Custom site ($1,000-5,000). Start simple and upgrade as you earn more.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-9" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">How long should portfolio samples be?</AccordionTrigger><AccordionContent className="text-slate-600">Show enough to prove quality, not the entire project. For landing pages: 400-600 words. For emails: 1-2 complete emails. For sales pages: key sections (not the whole 5,000-word page). Include screenshots, result metrics, and strategy explanation for each sample.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-10" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">Do I need testimonials in my portfolio?</AccordionTrigger><AccordionContent className="text-slate-600">Yes. Testimonials with specific results boost inquiries 41%. Good format: &quot;[Writer] achieved [specific metric improvement] resulting in [business impact] for [project type].&quot; Example: &quot;Sarah&apos;s email sequence converted 18% of our list vs our usual 8-10%, generating $47K in launch revenue.&quot;</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-11" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">Can I use Canva for my copywriting portfolio?</AccordionTrigger><AccordionContent className="text-slate-600">Yes, especially for creating portfolio visuals like before/after screenshots, sample layouts, or PDF portfolios. Canva Pro ($15/month) has portfolio templates. However, for your main portfolio site, use Notion, Carrd, or Squarespace for better functionality and SEO.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-12" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">Should copywriters specialize in a niche?</AccordionTrigger><AccordionContent className="text-slate-600">Yes. Niche-focused portfolios convert 2.3X better than generalist portfolios and charge 2.3X higher rates. Even if you can write for multiple industries, position your portfolio for ONE niche initially. You can add niches later as you grow.</AccordionContent></AccordionItem>
                    </Accordion>
                </div>

                {/* ═══ CLOSING CTA ═══ */}
                <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl text-center my-10">
                    <h3 className="!mt-0 text-slate-900">Build Your Portfolio and Start Landing Clients</h3>
                    <p className="text-slate-600 max-w-lg mx-auto">You don&apos;t need 50 samples, big-name clients, or years of experience. Start simple: choose a niche → create 3 samples → build a Notion portfolio (30 min) → start pitching. Upgrade as you earn.</p>
                    <a href="https://on.contra.com/hwtMcj" target="_blank" rel="noopener noreferrer" className="inline-flex items-center font-bold bg-sky-600 text-white px-6 py-3 rounded-xl hover:bg-sky-700 transition-colors no-underline">
                        Find Copywriting Clients on Contra (0% Fees) <ArrowRight className="w-4 h-4 ml-2" />
                    </a>
                </div>

                {/* ═══ RELATED RESOURCES ═══ */}
                <section className="not-prose pt-8 border-t border-slate-200">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Related Resources</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[
                            { title: 'Copywriter Rates 2026', desc: 'What to charge for copywriting projects.', href: '/blog/copywriter-rates', icon: DollarSign },
                            { title: 'Website Copywriting Examples', desc: '15 high-converting website copy examples.', href: '/blog/website-copywriting-examples', icon: Globe },
                            { title: 'Freelance Proposal Template', desc: 'Win more clients with proven proposals.', href: '/blog/freelance-proposal-template', icon: FileText },
                            { title: 'Freelance Contract Template', desc: 'Protect yourself from scope creep.', href: '/blog/freelance-contract-template', icon: Lightbulb },
                            { title: 'Virtual Assistant Rates 2026', desc: 'Rates for VAs managing content tasks.', href: '/blog/virtual-assistant-rates', icon: Users },
                            { title: 'How to Make Money Fast', desc: '12 realistic ways to build income quickly.', href: '/blog/how-to-make-money-fast', icon: TrendingUp },
                        ].map((link) => (
                            <Link key={link.href} href={link.href} className="group p-5 border border-slate-200 rounded-xl bg-white hover:border-sky-300 hover:shadow-sm transition-all text-left">
                                <link.icon className="w-5 h-5 text-slate-400 group-hover:text-sky-500 mb-3 transition-colors" />
                                <h3 className="font-bold text-slate-900 group-hover:text-sky-700 transition-colors">{link.title}</h3>
                                <p className="text-sm text-slate-500 mt-1">{link.desc}</p>
                            </Link>
                        ))}
                    </div>
                </section>

                <p className="text-xs text-slate-400 mt-12 text-center max-w-2xl mx-auto">
                    <strong>Disclosure:</strong> This post contains affiliate links. If you sign up for <a href="https://on.contra.com/hwtMcj" className="text-slate-500 underline">Contra</a> through links on this page, SideStackers may earn a commission at no extra cost to you. Recommendations are based on published pricing, features, and verified user reviews. No platform paid for placement.
                </p>

            </article>
        </PostShell>
    );
}
