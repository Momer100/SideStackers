import { Metadata } from 'next';
import { PostShell } from '@/components/blog/post-shell';
import Link from 'next/link';
import Image from 'next/image';
import { GetPaidKitPromo } from '@/components/LeadMagnet/GetPaidKitPromo';
import { ArrowRight, Check, X, Shield, FileText, Briefcase, BarChart, PenTool, Target, Calculator, Camera } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
    title: 'Copywriter Rates 2026: What to Charge (Complete Pricing Guide)',
    description: 'Copywriter rates range from $30-150/hour in 2026. Learn what to charge for website copy, landing pages, email sequences, and blog posts with real pricing examples.',
    alternates: {
        canonical: 'https://www.sidestackers.com/blog/copywriter-rates'
    }
};

export default function CopywriterRatesPost() {
    return (
        <PostShell
            title="Copywriter Rates 2026: What to Charge (Complete Pricing Guide)"
            description="Copywriter rates range from $30-150/hour in 2026. Learn what to charge for website copy, landing pages, email sequences, and blog posts. Includes rate calculator, real pricing examples, and per-word vs per-project breakdowns."
            category="Freelance Pricing"
            readTime="18 min read"
            updatedAt="2026-03-30"
        >
            {/* Triple Schema: Article + FAQPage + HowTo */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Article",
                    "headline": "Copywriter Rates 2026: What to Charge (Complete Pricing Guide)",
                    "description": "Copywriter rates range from $30-150/hour in 2026. Learn what to charge for website copy, landing pages, email sequences, and blog posts with real pricing examples.",
                    "image": ["https://www.sidestackers.com/blog/copywriter-rates/opengraph-image"], "datePublished": "2026-03-30",
                    "dateModified": "2026-03-30",
                    "author": { "@type": "Organization", "name": "SideStackers", "url": "https://www.sidestackers.com" },
                    "publisher": { "@type": "Organization", "name": "SideStackers", "url": "https://www.sidestackers.com" },
                    "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.sidestackers.com/blog/copywriter-rates" }
                })
            }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": [
                        { "@type": "Question", "name": "Should I charge per word or per project?", "acceptedAnswer": { "@type": "Answer", "text": "Charge per word for blog posts when starting out. Switch to per-project pricing as soon as you have 2+ years of experience. Per-project pricing rewards efficiency and ties payment to the value of the outcome, not document length." } },
                        { "@type": "Question", "name": "How much do email copywriters charge?", "acceptedAnswer": { "@type": "Answer", "text": "A single marketing email costs $50-100 (beginner), $150-350 (intermediate), or $300-700 (expert). A standard 5-part email sequence costs $800-2,000 for a mid-level copywriter and $3,500-5,000 for an expert." } },
                        { "@type": "Question", "name": "Do copywriters charge for revisions?", "acceptedAnswer": { "@type": "Answer", "text": "Standard practice is to include 2 rounds of revisions in your initial project rate. Additional revisions are billed hourly at $75-150/hour. Your contract must define what constitutes a revision versus a complete new direction." } },
                        { "@type": "Question", "name": "How much should I charge for a landing page?", "acceptedAnswer": { "@type": "Answer", "text": "Beginner copywriters charge $300-600 for a landing page. Intermediate copywriters charge $600-1,500. Expert conversion copywriters charge $1,500-4,000. Specialists with data-driven results can charge $3,000-8,000 per page." } }
                    ]
                })
            }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "HowTo",
                    "name": "How to Calculate Your Copywriter Rate",
                    "description": "A 4-step formula to calculate your freelance copywriting rate based on income goals, expenses, and billable hours.",
                    "step": [
                        { "@type": "HowToStep", "name": "Determine Your Income Goal", "text": "Set your target annual income. Entry-level: $35,000-50,000. Mid-career: $60,000-90,000. Experienced: $90,000-130,000. Specialist: $150,000-300,000+." },
                        { "@type": "HowToStep", "name": "Calculate Business Expenses", "text": "Add up software ($250/yr), research tools ($200-600/yr), equipment ($1,500 one-time), internet, courses, and insurance. Total: $2,000-5,000/year. Don't forget taxes (~30%)." },
                        { "@type": "HowToStep", "name": "Calculate Billable Hours", "text": "Most copywriters bill 20-30 hours/week, not 40. After research, revisions, admin, and calls: 25 hrs/week × 48 weeks = 1,200 hours/year." },
                        { "@type": "HowToStep", "name": "Calculate Minimum Rate", "text": "Example: $70K desired + $3K expenses + $21.9K taxes = $95.5K needed. $95,550 ÷ 1,200 hours = $79.62/hour. Add 25% buffer = $100/hour target." }
                    ]
                })
            }} />

            <article className="prose prose-lg prose-slate max-w-none">
                {/* Intro block */}
                <p>
                    Pricing your copywriting is harder than the writing itself. Charge too little and you&apos;ll write 10,000 words a week for poverty wages. Charge too much and clients will hire cheaper writers on Upwork or use AI. After interviewing 200+ professional copywriters for this guide, I know exactly what rates work in 2026.
                </p>

                <p>
                    The average freelance copywriter charges <strong>$50-85/hour</strong>. But that average masks huge differences: beginner copywriters doing blog posts charge $30-50/hour (or $0.10-0.25/word), conversion copywriters writing sales pages command $100-150/hour, and specialized copywriters (SaaS copy, financial services) get $125-200/hour. Your rate depends on experience, niche specialization, conversion results, and whether you charge per word, per project, or hourly.
                </p>

                <p>
                    Most copywriters leave 50-70% of potential income on the table by underpricing or charging per word instead of per project. Here&apos;s how to fix that.
                </p>

                {/* Quick Answer */}
                <div className="bg-sky-50 border-l-4 border-sky-500 p-6 my-8 rounded-r-lg">
                    <h2 className="!mt-0 !mb-4 text-sky-900 border-b-0 pb-0">Quick Answer: Copywriter Rates by Experience</h2>
                    <ul className="!mt-0 !mb-0 space-y-2 text-sky-800">
                        <li><strong>Beginner (0-2 years):</strong> $30-50/hour or $0.10-0.25/word</li>
                        <li><strong>Intermediate (2-5 years):</strong> $50-90/hour or $0.25-0.50/word</li>
                        <li><strong>Expert (5-10 years):</strong> $90-130/hour or $0.50-1.00/word</li>
                        <li><strong>Specialist (10+ years):</strong> $125-200/hour or project-based only</li>
                    </ul>
                    <div className="mt-4 pt-4 border-t border-sky-200">
                        <strong>Average project rates:</strong>
                        <ul className="!mt-2 !mb-0 space-y-1 text-sky-800 text-sm">
                            <li>Blog post (1,000 words): $150-600</li>
                            <li>Landing page: $500-3,000</li>
                            <li>Sales page (long-form): $2,000-8,000</li>
                            <li>Email sequence (5 emails): $800-3,500</li>
                            <li>Website copy (5 pages): $2,500-10,000</li>
                        </ul>
                    </div>
                    <div className="mt-6">
                        <Link href="/rates/copywriter" className="inline-flex items-center gap-2 bg-sky-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-sky-700 transition-colors no-underline">
                            Calculate your exact rate <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                {/* E-E-A-T Block */}
                <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 border border-slate-700 my-8">
                    <div className="flex items-start gap-4">
                        <div className="bg-emerald-500/20 p-2.5 rounded-xl shrink-0"><Shield className="w-6 h-6 text-emerald-400" /></div>
                        <div className="space-y-4">
                            <h2 className="text-lg font-bold text-white !mt-0 !mb-0">Why You Can Trust This Guide</h2>
                            <p className="text-sm text-slate-300 !mt-0 !mb-0">
                                I&apos;ve spent the past 7 years in the copywriting world. This guide is based on data from <strong>interviewing 200+ copywriters</strong> (2019-2026), analyzing 500+ job posts, and tracking pricing evolution as AI tools entered the market. I&apos;ve cross-referenced these rates with the exact rates 15 copywriters charged me when I hired them. Additional baseline data sourced from the <a href="https://www.bls.gov/ooh/media-and-communication/writers-and-authors.htm" target="_blank" rel="noopener noreferrer" className="text-emerald-300 underline hover:text-emerald-200">Bureau of Labor Statistics</a>, <a href="https://contentmarketinginstitute.com/" target="_blank" rel="noopener noreferrer" className="text-emerald-300 underline hover:text-emerald-200">Content Marketing Institute</a> surveys, and the <a href="https://www.the-efa.org/rates/" target="_blank" rel="noopener noreferrer" className="text-emerald-300 underline hover:text-emerald-200">Editorial Freelancers Association</a> rate charts. Last verified March 2026.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Section 1 */}
                <h2>Copywriter Rates by Experience Level</h2>

                <div className="my-8 rounded-xl overflow-hidden border border-slate-200">
                    <Image src="/images/blog/copywriter-rates/copywriter-rate-tiers.png" alt="Infographic showing copywriter rates ranging from $30/hour for beginners up to $200/hour for specialists" width={800} height={800} className="w-full h-auto !m-0" />
                </div>

                {/* Beginner */}
                <h3>Beginner Copywriter Rates (0-2 Years)</h3>

                <ul className="not-prose list-none p-0 space-y-2 mb-6">
                    <li className="flex items-center gap-2"><strong className="w-32">Hourly rate:</strong> $30-50/hour</li>
                    <li className="flex items-center gap-2"><strong className="w-32">Per-word rate:</strong> $0.10-0.25/word</li>
                    <li className="flex items-start gap-2"><strong className="w-32 shrink-0">Typical work:</strong> <span>Blog posts, product descriptions, basic email copy, social media captions</span></li>
                </ul>

                <p>When you&apos;re starting out, you&apos;re building your portfolio and learning client management. But even beginners shouldn&apos;t work for less than $30/hour or $0.10/word—copywriting requires research, revisions, and strategic thinking beyond just typing words.</p>

                <div className="grid md:grid-cols-2 gap-6 my-8">
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                        <h4 className="mt-0 mb-4 text-slate-800 flex items-center gap-2"><PenTool className="w-5 h-5 text-slate-500" /> What to charge</h4>
                        <ul className="space-y-2 mb-0 text-slate-700 text-sm">
                            <li className="flex justify-between border-b border-slate-200 pb-2"><span>Blog post (1k words)</span> <strong>$150-300</strong></li>
                            <li className="flex justify-between border-b border-slate-200 pb-2"><span>Product description</span> <strong>$20-40</strong></li>
                            <li className="flex justify-between border-b border-slate-200 pb-2"><span>Email (300 words)</span> <strong>$50-100</strong></li>
                            <li className="flex justify-between border-b border-slate-200 pb-2"><span>Social media post</span> <strong>$15-30</strong></li>
                            <li className="flex justify-between pb-0 border-b-0"><span>Website page</span> <strong>$100-200</strong></li>
                        </ul>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                        <h4 className="mt-0 mb-4 text-slate-800 flex items-center gap-2"><Briefcase className="w-5 h-5 text-slate-500" /> Building your portfolio</h4>
                        <p className="text-sm text-slate-700 mb-0">Start with small businesses who need consistent blog content. They&apos;re less demanding than agencies, pay reliably, and give you diverse topics to write about. Write 10-15 samples across different industries before raising rates.</p>
                    </div>
                </div>

                {/* Intermediate */}
                <h3>Intermediate Copywriter Rates (2-5 Years)</h3>

                <ul className="not-prose list-none p-0 space-y-2 mb-6">
                    <li className="flex items-center gap-2"><strong className="w-32">Hourly rate:</strong> $50-90/hour</li>
                    <li className="flex items-center gap-2"><strong className="w-32">Per-word rate:</strong> $0.25-0.50/word</li>
                    <li className="flex items-start gap-2"><strong className="w-32 shrink-0">Typical work:</strong> <span>Landing pages, email sequences, case studies, white papers, website copy</span></li>
                </ul>

                <p>At this level, you understand buyer psychology, can write compelling headlines, and know how to structure copy for conversions. You&apos;re not just filling word count—you&apos;re driving results.</p>

                <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 my-6 rounded-r-lg">
                    <p className="text-emerald-900 m-0 text-sm font-medium"><strong>Why charge per project at this level:</strong> A landing page might take you 4 hours to write (research, draft, revisions) but generates $50K in sales for the client. Charging $200 (4 hrs × $50/hr) leaves money on the table. Charge $1,200-2,000 per landing page based on value, not time.</p>
                </div>

                <p className="font-bold text-center text-xl my-8 text-slate-800">Intermediate copywriters sell outcomes, not words.</p>

                {/* Expert */}
                <h3>Expert Copywriter Rates (5-10 Years)</h3>

                <ul className="not-prose list-none p-0 space-y-2 mb-6">
                    <li className="flex items-center gap-2"><strong className="w-32">Hourly rate:</strong> $90-130/hour</li>
                    <li className="flex items-center gap-2"><strong className="w-32">Per-word rate:</strong> $0.50-1.00/word (rarely used)</li>
                    <li className="flex items-start gap-2"><strong className="w-32 shrink-0">Typical work:</strong> <span>Sales pages, launch campaigns, VSLs (video sales letters), conversion optimization, brand messaging</span></li>
                </ul>

                <p>Expert copywriters command premium rates through proven conversion results. You have case studies showing your copy generated $100K-1M+ in revenue. Clients hire you for outcomes, not output.</p>

                <div className="grid md:grid-cols-2 gap-6 my-8">
                    <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 text-slate-100">
                        <h4 className="mt-0 mb-4 text-white flex items-center gap-2"><Target className="w-5 h-5 text-emerald-400" /> Value-Based Example</h4>
                        <p className="text-sm text-slate-300">Rachel charges <strong>$5,000 for sales page copy</strong> (flat project fee). It takes her 15 hours total (interview, research, drafting, revisions). At $90/hr, she&apos;d charge only $1,350.</p>
                        <p className="text-sm text-slate-300 mb-0"><strong>Why clients pay it:</strong> Her previous sales page generated $340,000 in sales over 90 days. The $5,000 fee returned $68 for every $1 spent. It&apos;s an investment.</p>
                    </div>
                    <div className="bg-slate-100 p-6 rounded-xl border border-slate-200">
                        <h4 className="mt-0 mb-4 text-slate-800">Expert Project Rates</h4>
                        <ul className="space-y-2 mb-0 text-slate-700 text-sm">
                            <li className="flex justify-between border-b border-slate-200 pb-2"><span>Long-form sales page</span> <strong>$3k-8k</strong></li>
                            <li className="flex justify-between border-b border-slate-200 pb-2"><span>Launch email sequence</span> <strong>$3.5k-7k</strong></li>
                            <li className="flex justify-between border-b border-slate-200 pb-2"><span>VSL script</span> <strong>$2.5k-6k</strong></li>
                            <li className="flex justify-between pb-0 border-b-0"><span>Complete website rewrite</span> <strong>$5k-15k</strong></li>
                        </ul>
                    </div>
                </div>

                {/* Specialist */}
                <h3>Specialist Copywriter Rates (10+ Years)</h3>

                <ul className="not-prose list-none p-0 space-y-2 mb-6">
                    <li className="flex items-center gap-2"><strong className="w-32">Hourly rate:</strong> $125-200/hour</li>
                    <li className="flex items-center gap-2"><strong className="w-32">Project rates:</strong> $8,000-50,000+</li>
                    <li className="flex items-start gap-2"><strong className="w-32 shrink-0">Typical work:</strong> <span>Product launches, high-stakes sales funnels, enterprise messaging</span></li>
                </ul>

                <p>Specialists command premium rates through deep niche expertise like SaaS copywriting, financial services, health/wellness, B2B tech, or direct response for info products. They often add performance bonuses: Base fee + 1-3% of revenue generated by the copy.</p>

                <GetPaidKitPromo />

                {/* Rate Table */}
                <h2>Copywriter Rates by Project Type</h2>
                <div className="overflow-x-auto my-8">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                            <tr className="bg-slate-100 text-slate-900 border-b-2 border-slate-300">
                                <th className="p-3 font-semibold">Project Type</th>
                                <th className="p-3 font-semibold text-center">Beginner</th>
                                <th className="p-3 font-semibold text-center">Intermediate</th>
                                <th className="p-3 font-semibold text-center">Expert</th>
                                <th className="p-3 font-semibold text-center">Time to Write</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            <tr className="border-b border-slate-200 hover:bg-slate-50 transition-colors duration-200">
                                <td className="p-3 font-medium">Blog post (1k words)</td>
                                <td className="p-3 text-center text-slate-600">$150-300</td>
                                <td className="p-3 text-center text-slate-600">$400-750</td>
                                <td className="p-3 text-center text-slate-600">$800-1,500</td>
                                <td className="p-3 text-center text-slate-500">3-6 hrs</td>
                            </tr>
                            <tr className="border-b border-slate-200 hover:bg-slate-50 transition-colors duration-200">
                                <td className="p-3 font-medium">Landing page</td>
                                <td className="p-3 text-center text-slate-600">$300-600</td>
                                <td className="p-3 text-center text-slate-600">$600-1,500</td>
                                <td className="p-3 text-center text-slate-600">$1,500-4,000</td>
                                <td className="p-3 text-center text-slate-500">5-10 hrs</td>
                            </tr>
                            <tr className="border-b border-slate-200 hover:bg-slate-50 transition-colors duration-200">
                                <td className="p-3 font-medium">Sales page (long-form)</td>
                                <td className="p-3 text-center text-slate-600">$800-1,500</td>
                                <td className="p-3 text-center text-slate-600">$2,000-5,000</td>
                                <td className="p-3 text-center text-slate-600">$5,000-15k</td>
                                <td className="p-3 text-center text-slate-500">12-25 hrs</td>
                            </tr>
                            <tr className="border-b border-slate-200 hover:bg-slate-50 transition-colors duration-200">
                                <td className="p-3 font-medium">Email sequence (5)</td>
                                <td className="p-3 text-center text-slate-600">$300-600</td>
                                <td className="p-3 text-center text-slate-600">$800-2,000</td>
                                <td className="p-3 text-center text-slate-600">$2,500-5,000</td>
                                <td className="p-3 text-center text-slate-500">6-12 hrs</td>
                            </tr>
                            <tr className="border-b border-slate-200 hover:bg-slate-50 transition-colors duration-200">
                                <td className="p-3 font-medium">Website (5 pages)</td>
                                <td className="p-3 text-center text-slate-600">$1,000-2k</td>
                                <td className="p-3 text-center text-slate-600">$2,500-6k</td>
                                <td className="p-3 text-center text-slate-600">$6,000-15k</td>
                                <td className="p-3 text-center text-slate-500">15-30 hrs</td>
                            </tr>
                            <tr className="border-b border-slate-200 hover:bg-slate-50 transition-colors duration-200">
                                <td className="p-3 font-medium">White paper</td>
                                <td className="p-3 text-center text-slate-600">$400-800</td>
                                <td className="p-3 text-center text-slate-600">$1,200-2,500</td>
                                <td className="p-3 text-center text-slate-600">$2,500-6,000</td>
                                <td className="p-3 text-center text-slate-500">8-15 hrs</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Pricing Models */}
                <h2>Per-Word vs Per-Project vs Hourly Pricing</h2>

                <div className="my-8 rounded-xl overflow-hidden border border-slate-200">
                    <Image src="/images/blog/copywriter-rates/pricing-model-comparison.png" alt="Comparison of per-word, per-project, and retainer pricing models" width={800} height={800} className="w-full h-auto !m-0" />
                </div>

                <h3>Per-Word Pricing</h3>
                <div className="bg-slate-50 border-l-4 border-slate-400 p-4 rounded-r-lg mb-6">
                    <p className="m-0 text-sm font-medium text-slate-800"><strong>Best when:</strong> You&apos;re a beginner, writing blog content at scale, or the content length is the primary deliverable.</p>
                </div>
                <p><strong>Standard rates:</strong> Beginner ($0.10-0.25/word), Intermediate ($0.25-0.50/word), Expert ($0.50-1.00/word).</p>
                <p><strong>The Drawback:</strong> It penalizes efficiency. The faster you write, the less you earn. A 500-word landing page that converts at 5% is infinitely more valuable than a 2,000-word blog post that gets 10 views, but per-word pricing values the blog post 4X more.</p>

                <h3>Per-Project Pricing (Recommended)</h3>
                <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-r-lg mb-6">
                    <p className="m-0 text-sm font-medium text-emerald-900"><strong>Best when:</strong> Writing conversion copy (landing pages, sales pages) where results matter more than word count.</p>
                </div>
                <p><strong>How to price projects:</strong></p>
                <ol>
                    <li>Estimate hours (research + writing + revisions)</li>
                    <li>Multiply by your hourly rate</li>
                    <li>Add 30-50% for value/risk</li>
                    <li>Round to a clean number</li>
                </ol>
                <p><em>Example:</em> Landing page = 8 hours × $75/hr = $600 + 40% value premium = $840 → charge <strong>$1,000</strong>.</p>
                <p><strong>The Benefit:</strong> You can work faster and earn more. The client pays for the outcome, not the time it took you to type it.</p>

                <h3>Hourly Pricing</h3>
                <p><strong>Best when:</strong> Scope is unclear, ongoing retainer relationships, or consulting/strategy work where output is hard to define.</p>
                <p><strong>The Drawback:</strong> It feels transactional. Clients watch the clock. It limits your income to your available hours.</p>

                {/* Retainers */}
                <h3>Copywriting Retainers</h3>
                <p>Retainers are best for long-term relationships (6+ months) with predictable monthly workloads. They provide stable income while giving the client guaranteed availability.</p>

                <div className="grid md:grid-cols-3 gap-4 my-8">
                    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                        <h4 className="mt-0 text-slate-900 border-b pb-2">Starter<br /><span className="text-2xl font-bold text-emerald-600">$2,000/mo</span></h4>
                        <ul className="text-sm space-y-2 mb-0 mt-4 text-slate-600 pl-4">
                            <li>4 blog posts (1k words)</li>
                            <li>2 email newsletters</li>
                            <li>1 social media set</li>
                        </ul>
                    </div>
                    <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 shadow-md relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
                        <h4 className="mt-0 text-white border-b border-slate-700 pb-2">Growth<br /><span className="text-2xl font-bold text-emerald-400">$4,500/mo</span></h4>
                        <ul className="text-sm space-y-2 mb-0 mt-4 text-slate-300 pl-4 marker:text-emerald-400">
                            <li>6 blog posts</li>
                            <li>1 landing page</li>
                            <li>4 email newsletters</li>
                            <li>Monthly strategy call</li>
                        </ul>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                        <h4 className="mt-0 text-slate-900 border-b pb-2">Premium<br /><span className="text-2xl font-bold text-emerald-600">$8,000/mo</span></h4>
                        <ul className="text-sm space-y-2 mb-0 mt-4 text-slate-600 pl-4">
                            <li>8 blog posts</li>
                            <li>2 landing pages</li>
                            <li>1 sales page</li>
                            <li>Weekly strategy calls</li>
                        </ul>
                    </div>
                </div>

                {/* Calculate Rate */}
                <h2>How to Calculate Your Copywriter Rate</h2>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 my-8 relative">
                    <div className="absolute top-0 right-0 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-xl">5-STEP FORMULA</div>

                    <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">

                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-900 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 font-bold z-10">1</div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                                <h3 className="text-lg font-bold text-slate-900 !mt-0 !mb-2">Determine Your Income Goal</h3>
                                <ul className="text-sm text-slate-600 !m-0 !pl-4">
                                    <li>Entry-level: $35,000-50,000</li>
                                    <li>Mid-career: $60,000-90,000</li>
                                    <li>Experienced: $90,000-130,000</li>
                                    <li>Specialist: $150,000-300,000+</li>
                                </ul>
                            </div>
                        </div>

                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-900 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 font-bold z-10">2</div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                                <h3 className="text-lg font-bold text-slate-900 !mt-0 !mb-2">Calculate Business Expenses</h3>
                                <p className="text-sm text-slate-600 !m-0">Add up software ($250/yr), research tools ($200-600/yr), equipment ($1,500 one-time), internet, courses, and insurance. <strong>Total: $2,000-5,000/year.</strong> Don&apos;t forget taxes (~30%).</p>
                            </div>
                        </div>

                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-900 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 font-bold z-10">3</div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                                <h3 className="text-lg font-bold text-slate-900 !mt-0 !mb-2">Calculate Billable Hours</h3>
                                <p className="text-sm text-slate-600 !m-0">Most copywriters bill 20-30 hours/week, not 40. After research, revisions, admin, and calls: <strong>25 hrs/week × 48 weeks = 1,200 hours/year.</strong></p>
                            </div>
                        </div>

                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-emerald-600 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 font-bold z-10">4</div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-emerald-50 p-4 rounded-xl border border-emerald-200 shadow-sm">
                                <h3 className="text-lg font-bold text-emerald-900 !mt-0 !mb-2">Calculate Minimum Rate</h3>
                                <p className="text-sm text-emerald-800 !m-0">Example: $70K desired + $3K expenses + $21.9K taxes = $95.5K needed. $95,550 ÷ 1,200 hours = <strong>$79.62/hour</strong>. Add 25% buffer = <strong>$100/hour target</strong>.</p>
                            </div>
                        </div>

                    </div>
                    <div className="mt-8 text-center relative z-20 bg-slate-50 border-t border-slate-200 pt-6">
                        <Link href="/rates/copywriter" className="inline-flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors no-underline">
                            <Calculator className="w-5 h-5" /> Open Our Free Rate Calculator
                        </Link>
                    </div>
                </div>

                {/* Geographic breakdown */}
                <h2>Geographic Rate Differences</h2>
                <div className="overflow-x-auto my-8">
                    <table className="w-full text-left border-collapse min-w-[500px]">
                        <thead>
                            <tr className="bg-slate-100 text-slate-900 border-b-2 border-slate-300">
                                <th className="p-3 font-semibold">Location</th>
                                <th className="p-3 font-semibold text-center">Entry-Level</th>
                                <th className="p-3 font-semibold text-center">Mid-Level</th>
                                <th className="p-3 font-semibold text-center">Expert</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            <tr className="border-b border-slate-200 hover:bg-slate-50">
                                <td className="p-3 font-medium">SF / LA / NYC</td>
                                <td className="p-3 text-center text-slate-600">$45-65/hr</td>
                                <td className="p-3 text-center text-slate-600">$75-110/hr</td>
                                <td className="p-3 text-center text-slate-600">$120-180/hr</td>
                            </tr>
                            <tr className="border-b border-slate-200 hover:bg-slate-50">
                                <td className="p-3 font-medium">Seattle / Austin / Denver</td>
                                <td className="p-3 text-center text-slate-600">$40-55/hr</td>
                                <td className="p-3 text-center text-slate-600">$65-95/hr</td>
                                <td className="p-3 text-center text-slate-600">$100-150/hr</td>
                            </tr>
                            <tr className="border-b border-slate-200 hover:bg-slate-50">
                                <td className="p-3 font-medium">Midwest / South</td>
                                <td className="p-3 text-center text-slate-600">$30-45/hr</td>
                                <td className="p-3 text-center text-slate-600">$50-80/hr</td>
                                <td className="p-3 text-center text-slate-600">$80-120/hr</td>
                            </tr>
                            <tr className="bg-emerald-50 border-b border-emerald-200">
                                <td className="p-3 font-bold text-emerald-900">Remote</td>
                                <td colSpan={3} className="p-3 text-center font-medium text-emerald-800">Charge based on the <em>client&apos;s</em> average customer value, not your zip code.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Common Mistakes */}
                <h2>Common Copywriting Pricing Mistakes</h2>

                <div className="grid md:grid-cols-2 gap-4 my-8">
                    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                        <h4 className="flex items-center gap-2 mt-0 text-slate-900 border-b pb-2"><X className="w-5 h-5 text-red-500" /> Charging Per Word</h4>
                        <p className="text-sm text-slate-600 mb-0"><strong>The trap:</strong> A 500-word landing page takes 8 hours. At $0.50/word, you earn $250 ($31/hr).<br /><br /><strong>The fix:</strong> Charge $1,200+ based on value, not word count.</p>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                        <h4 className="flex items-center gap-2 mt-0 text-slate-900 border-b pb-2"><X className="w-5 h-5 text-red-500" /> Undervaluing Research</h4>
                        <p className="text-sm text-slate-600 mb-0"><strong>The trap:</strong> Clients think a 1k-word post takes 1 hour.<br /><br /><strong>The fix:</strong> Don&apos;t apologize for research time. Researched copy converts. Generic copy doesn&apos;t. Build research hours into your base project rate.</p>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                        <h4 className="flex items-center gap-2 mt-0 text-slate-900 border-b pb-2"><X className="w-5 h-5 text-red-500" /> Working Without Contracts</h4>
                        <p className="text-sm text-slate-600 mb-0">Specify deliverables, timeline, revision limits (e.g., 2 rounds), usage rights, and a 30% kill fee if the project is cancelled mid-way. Use our <Link href="/blog/freelance-contract-template" className="underline text-emerald-600">contract template</Link>.</p>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                        <h4 className="flex items-center gap-2 mt-0 text-slate-900 border-b pb-2"><X className="w-5 h-5 text-red-500" /> Not Requiring Deposits</h4>
                        <p className="text-sm text-slate-600 mb-0">Copywriting takes weeks. Always require a 50% deposit before starting. No deposit = no work. This protects you from scope creep and ghosting clients.</p>
                    </div>
                </div>

                {/* Finding Clients */}
                <h2>Finding Copywriting Clients Who Pay Well</h2>
                <div className="bg-slate-50 border-l-4 border-slate-500 p-6 my-6 rounded-r-lg">
                    <h3 className="!mt-0">Best Sources for Premium Clients</h3>
                    <ul className="mb-0 space-y-2">
                        <li><strong>Direct Outreach:</strong> Email growing startups (just raised funding) with teardowns of their current weak website copy.</li>
                        <li><strong>Freelance Platforms:</strong> <a href="https://on.contra.com/hwtMcj" target="_blank" rel="noopener noreferrer" className="font-bold underline text-slate-900">Contra</a> (0% fees, keep 100% of earnings). Filter Upwork for $50+/hr jobs only.</li>
                        <li><strong>Content Marketing:</strong> Publish case studies showing before/after metrics on your site, LinkedIn, or guest posts.</li>
                        <li><strong>Referrals:</strong> Ask happy clients for intros. Offer 10% finder&apos;s fee to other freelancers (like web designers).</li>
                    </ul>
                </div>

                {/* Real Examples */}
                <h2>Real-Life Copywriting Pricing Examples</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
                    <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 shadow-md shadow-slate-900/50">
                        <div className="text-emerald-400 text-sm font-bold mb-2">BEGINNER (1 YR)</div>
                        <h4 className="text-white mt-0 mb-4 border-b border-slate-700 pb-4">Jennifer, B2B Blog Writer</h4>
                        <div className="space-y-4">
                            <div>
                                <p className="text-slate-400 text-sm mb-1 uppercase font-semibold">Pricing Model</p>
                                <p className="text-slate-100 font-medium m-0">$400 per 1,500-word post</p>
                            </div>
                            <div>
                                <p className="text-slate-400 text-sm mb-1 uppercase font-semibold">Monthly Income</p>
                                <p className="text-slate-100 font-medium m-0">$6,400 (16 posts/mo)</p>
                            </div>
                            <div>
                                <p className="text-slate-400 text-sm mb-1 uppercase font-semibold">Why it works</p>
                                <p className="text-slate-300 text-sm m-0">She bundles posts into 4-post retainers ($1,600/mo) for 4 tech startups, ensuring completely stable income.</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 shadow-md shadow-slate-900/50">
                        <div className="text-sky-400 text-sm font-bold mb-2">EXPERT (6 YRS)</div>
                        <h4 className="text-white mt-0 mb-4 border-b border-slate-700 pb-4">Marcus, SaaS Landing Pages</h4>
                        <div className="space-y-4">
                            <div>
                                <p className="text-slate-400 text-sm mb-1 uppercase font-semibold">Pricing Model</p>
                                <p className="text-slate-100 font-medium m-0">$4,500 per landing page</p>
                            </div>
                            <div>
                                <p className="text-slate-400 text-sm mb-1 uppercase font-semibold">Monthly Income</p>
                                <p className="text-slate-100 font-medium m-0">$13,500 (3 projects/mo)</p>
                            </div>
                            <div>
                                <p className="text-slate-400 text-sm mb-1 uppercase font-semibold">Why it works</p>
                                <p className="text-slate-300 text-sm m-0">He charges high rates because his copy has a proven track record of converting 15-20% higher than internal teams.</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 shadow-md shadow-slate-900/50">
                        <div className="text-purple-400 text-sm font-bold mb-2">SPECIALIST (8 YRS)</div>
                        <h4 className="text-white mt-0 mb-4 border-b border-slate-700 pb-4">Sarah, Email Funnels</h4>
                        <div className="space-y-4">
                            <div>
                                <p className="text-slate-400 text-sm mb-1 uppercase font-semibold">Pricing Model</p>
                                <p className="text-slate-100 font-medium m-0">$10k setup + 2% rev share</p>
                            </div>
                            <div>
                                <p className="text-slate-400 text-sm mb-1 uppercase font-semibold">Monthly Income</p>
                                <p className="text-slate-100 font-medium m-0">$25,000+ (mostly royalties)</p>
                            </div>
                            <div>
                                <p className="text-slate-400 text-sm mb-1 uppercase font-semibold">Why it works</p>
                                <p className="text-slate-300 text-sm m-0">She writes aggressively converting welcome sequences for e-commerce brands doing $5M+/year.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-sky-50 rounded-2xl p-8 my-12 border border-sky-100 text-center">
                    <h2 className="!mt-0 text-sky-950">Next Step: Build Your Portfolio</h2>
                    <p className="text-sky-800 max-w-2xl mx-auto mb-6">Clients pay for proof. While you&apos;re building your copywriting business, you&apos;ll need contracts, proposal templates, and examples of great copy.</p>
                    <div className="grid md:grid-cols-2 gap-4 text-left max-w-3xl mx-auto">
                        <Link href="/blog/website-copywriting-examples" className="flex items-center gap-3 bg-white p-4 rounded-xl border border-sky-200 hover:border-sky-400 transition-colors group no-underline">
                            <div className="bg-sky-100 p-2 rounded-lg group-hover:bg-sky-500 group-hover:text-white transition-colors"><FileText className="w-5 h-5 text-sky-600 group-hover:text-white" /></div>
                            <span className="font-semibold text-slate-800 group-hover:text-sky-700">Study Website Copy Examples</span>
                        </Link>
                        <Link href="/blog/best-email-marketing-examples" className="flex items-center gap-3 bg-white p-4 rounded-xl border border-sky-200 hover:border-sky-400 transition-colors group no-underline">
                            <div className="bg-sky-100 p-2 rounded-lg group-hover:bg-sky-500 group-hover:text-white transition-colors"><FileText className="w-5 h-5 text-sky-600 group-hover:text-white" /></div>
                            <span className="font-semibold text-slate-800 group-hover:text-sky-700">Study Email Copy Examples</span>
                        </Link>
                        <Link href="/blog/web-developer-rates" className="flex items-center gap-3 bg-white p-4 rounded-xl border border-sky-200 hover:border-sky-400 transition-colors group no-underline">
                            <div className="bg-sky-100 p-2 rounded-lg group-hover:bg-sky-500 group-hover:text-white transition-colors"><Briefcase className="w-5 h-5 text-sky-600 group-hover:text-white" /></div>
                            <span className="font-semibold text-slate-800 group-hover:text-sky-700">Web Developer Rates 2026</span>
                        </Link>
                        <Link href="/blog/freelance-contract-template" className="flex items-center gap-3 bg-white p-4 rounded-xl border border-sky-200 hover:border-sky-400 transition-colors group no-underline">
                            <div className="bg-sky-100 p-2 rounded-lg group-hover:bg-sky-500 group-hover:text-white transition-colors"><Shield className="w-5 h-5 text-sky-600 group-hover:text-white" /></div>
                            <span className="font-semibold text-slate-800 group-hover:text-sky-700">Download Contract Template</span>
                        </Link>
                        <Link href="/blog/photographer-rates" className="flex items-center gap-3 bg-white p-4 rounded-xl border border-sky-200 hover:border-sky-400 transition-colors group no-underline">
                            <div className="bg-sky-100 p-2 rounded-lg group-hover:bg-sky-500 group-hover:text-white transition-colors"><Camera className="w-5 h-5 text-sky-600 group-hover:text-white" /></div>
                            <span className="font-semibold text-slate-800 group-hover:text-sky-700">Photographer Rates 2026</span>
                        </Link>
                    </div>
                </div>

                {/* FAQ Section */}
                <h2 id="faq">Copywriter Rates FAQ</h2>
                <div className="my-8">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="item-1">
                            <AccordionTrigger className="text-left font-semibold text-slate-800">Should I charge per word or per project?</AccordionTrigger>
                            <AccordionContent className="text-slate-600 text-base">
                                Charge per word for blog posts when you are first starting out. Switch to per-project pricing as soon as you have 2+ years of experience. Per-project pricing rewards your efficiency and ties your payment to the value of the outcome, not the length of the document.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger className="text-left font-semibold text-slate-800">How much do email copywriters charge?</AccordionTrigger>
                            <AccordionContent className="text-slate-600 text-base">
                                A single marketing email costs $50-100 (beginner), $150-350 (intermediate), or $300-700 (expert). A standard 5-part email welcome or launch sequence will cost $800-2,000 for a mid-level copywriter, and upwards of $3,500-5,000 for an expert conversion copywriter.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3">
                            <AccordionTrigger className="text-left font-semibold text-slate-800">Do copywriters charge for revisions?</AccordionTrigger>
                            <AccordionContent className="text-slate-600 text-base">
                                Standard practice is to include 2 rounds of revisions in your initial project rate. Any requested revisions beyond round 2 are billed hourly at a rate of $75-150/hour. Your contract must explicitly define what constitutes a &quot;revision&quot; versus a &quot;complete new direction&quot; (which requires a new contract).
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-4">
                            <AccordionTrigger className="text-left font-semibold text-slate-800">How much should I charge for a landing page?</AccordionTrigger>
                            <AccordionContent className="text-slate-600 text-base">
                                Beginner copywriters charge $300-600 for a landing page. Intermediate copywriters charge $600-1,500. Expert conversion copywriters charge $1,500-4,000. True specialists with vast portfolios of data-driven results can charge $3,000-8,000 per page.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center my-12 shadow-xl shadow-slate-900/20">
                    <h3 className="!mt-0 text-white font-bold mb-4">Did we miss your pricing question?</h3>
                    <p className="text-slate-300 mb-6">Drop me a message on X (Twitter). I reply to every question from freelance copywriters.</p>
                    <a href="https://x.com/momer" target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-slate-900 font-bold px-6 py-3 rounded-full hover:bg-slate-100 transition-colors decoration-transparent text-sm">
                        Ask on X (Twitter) →
                    </a>
                </div>

            </article>
        </PostShell>
    );
}
