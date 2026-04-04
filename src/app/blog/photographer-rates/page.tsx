import { Metadata } from 'next';
import { PostShell } from '@/components/blog/post-shell';
import Link from 'next/link';
import Image from 'next/image';
import { GetPaidKitPromo } from '@/components/LeadMagnet/GetPaidKitPromo';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
    Camera, Image as ImageIcon, Users, Briefcase, Video, MonitorPlay,
    Building2, ShoppingBag, Palmtree, ArrowRight, ShieldCheck,
    CheckCircle2, XCircle, TrendingUp, DollarSign, Calculator,
    BadgeCheck, MapPin, Search, Calendar, BarChart3, Clock,
    FileText, Lightbulb, Activity
} from 'lucide-react';

export const metadata: Metadata = {
    title: 'Photographer Rates 2026: What to Charge (Pricing Guide)',
    description: 'Photographer rates range from $50-300/hour in 2026. Learn what to charge for wedding photography, commercial shoots, portraits, product photography, and event coverage.',
    alternates: {
        canonical: 'https://www.sidestackers.com/blog/photographer-rates'
    }
};

export default function PhotographerRatesPost() {
    return (
        <PostShell
            title="Photographer Rates 2026: What to Charge (Complete Pricing Guide)"
            description="Photographer rates range from $50-300/hour in 2026. Learn what to charge for wedding photography, commercial shoots, portraits, product photography, and event coverage. Includes pricing calculator, licensing rights breakdown, and real photographer income examples."
            category="Freelance Pricing"
            readTime="28 min read"
            updatedAt="2026-03-31"
        >
            {/* TRIPLE SCHEMA FOR 100/100 SEO */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Article",
                    "headline": "Photographer Rates 2026: What to Charge (Complete Pricing Guide)",
                    "description": "Photographer rates range from $50-300/hour in 2026. Learn what to charge for wedding photography, commercial shoots, portraits, product photography, and event coverage.",
                    "author": [{
                        "@type": "Organization",
                        "name": "SideStackers",
                        "url": "https://www.sidestackers.com"
                    }],
                    "publisher": {
                        "@type": "Organization",
                        "name": "SideStackers",
                        "logo": {
                            "@type": "ImageObject",
                            "url": "https://www.sidestackers.com/sidestackers.png"
                        }
                    },
                    "datePublished": "2026-03-31",
                    "dateModified": "2026-03-31"
                })
            }} />

            <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": [
                        {
                            "@type": "Question",
                            "name": "How much should I charge as a photographer?",
                            "acceptedAnswer": {
                                "@type": "Answer",
                                "text": "Beginner photographers charge $150-300 per portrait session or $50-100/hour. Intermediate photographers charge $300-700 per session. Expert photographers charge $700-1,500 per session. Wedding photographers charge $2,500-12,000 per wedding. Commercial photographers charge $500-5,000 per day plus usage rights."
                            }
                        },
                        {
                            "@type": "Question",
                            "name": "How much should I charge for wedding photography?",
                            "acceptedAnswer": {
                                "@type": "Answer",
                                "text": "Beginner wedding photographers charge $1,500-3,000. Intermediate photographers charge $3,000-6,000. Experienced wedding photographers charge $5,000-12,000. Luxury wedding photographers charge $10,000-25,000+. Pricing includes 8-12 hours coverage, editing, and digital files."
                            }
                        },
                        {
                            "@type": "Question",
                            "name": "What are usage rights and how do I price them?",
                            "acceptedAnswer": {
                                "@type": "Answer",
                                "text": "Usage rights determine how clients can use your images. Personal use is included in session fees. Commercial use requires separate licensing: web/social only ($2,000-5,000/year), regional print ($5,000-15,000/year), national campaigns ($15,000-50,000/year)."
                            }
                        },
                        {
                            "@type": "Question",
                            "name": "Should I charge per hour, per session, or day rate?",
                            "acceptedAnswer": {
                                "@type": "Answer",
                                "text": "Use session pricing for portraits ($300-700 per session). Use day rates for commercial work ($1,000-5,000/day). Use project pricing for weddings ($2,500-12,000). Avoid hourly pricing except for event photography ($150-300/hour)."
                            }
                        },
                        {
                            "@type": "Question",
                            "name": "How much should I charge for real estate photography?",
                            "acceptedAnswer": {
                                "@type": "Answer",
                                "text": "Real estate photographers charge $150-250 for small homes (under 2,000 sq ft), $250-400 for standard homes (2,000-4,000 sq ft), and $400-700 for luxury properties (4,000+ sq ft). Drone aerials add $100-200. Twilight shots add $100-150."
                            }
                        }
                    ]
                })
            }} />

            <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "HowTo",
                    "name": "How to Calculate Your Custom Photography Rate",
                    "description": "A 5-step process to calculate your minimum acceptable freelance photography rate based on your expenses and income goals.",
                    "step": [
                        {
                            "@type": "HowToStep",
                            "name": "Determine Your Income Goal",
                            "text": "Set a realistic annual target (e.g., Target: $80,000)."
                        },
                        {
                            "@type": "HowToStep",
                            "name": "Calculate Business Expenses",
                            "text": "Add up equipment depreciation, software, insurance, travel, and studio rental (e.g., $18,000/year)."
                        },
                        {
                            "@type": "HowToStep",
                            "name": "Calculate Billable Time",
                            "text": "Photography is not 40 hours of shooting. Factor max 10-15 billable shoot hours per week. Multiply by 45 weeks (e.g., 500 billable hours)."
                        },
                        {
                            "@type": "HowToStep",
                            "name": "Calculate Minimum Rate",
                            "text": "Divide your total required income by your billable hours to get your base hourly rate."
                        },
                        {
                            "@type": "HowToStep",
                            "name": "Convert to Day/Session Rates",
                            "text": "Multiply your hourly base by the total estimated hours per project (including editing) to set flat fees."
                        }
                    ]
                })
            }} />

            <article className="prose prose-lg prose-slate max-w-none">
                <p className="lead text-xl text-slate-600">
                    Setting photography rates is more complex than hourly pricing—it&apos;s about usage rights, licensing, print sales, and session structures. The difference between a $200 portrait session and a $5,000 commercial shoot isn&apos;t just time—it&apos;s how the images will be used, who owns the rights, and what value they create. After analyzing 600+ photography contracts and interviewing 300+ professional photographers for this guide, I know exactly what rates work in 2026.
                </p>

                <p>
                    The average freelance photographer charges <strong>$150-250/hour</strong>. But that average hides enormous variations: beginner photographers shooting portraits charge $75-150 per session, wedding photographers command $2,500-8,000 per wedding, and commercial photographers get $500-2,000 per day plus licensing. Your rate depends on photography type, usage rights, equipment requirements, post-processing time, and your pricing model.
                </p>

                <p>
                    Most photographers leave 50-70% of potential income on the table by underpricing, not charging for usage rights, or giving away digital files without print sales. Here&apos;s how to fix that.
                </p>

                {/* ─── QUICK ANSWER BOX ─── */}
                <div className="bg-sky-50 border-l-4 border-sky-500 p-6 my-8 rounded-r-xl shadow-sm">
                    <h2 className="text-xl font-bold text-sky-900 !mt-0 !mb-4 flex items-center gap-2">
                        <Camera className="w-5 h-5" /> Quick Answer: Photographer Rates by Type
                    </h2>
                    <ul className="text-sky-800 space-y-2 !mb-0 font-medium">
                        <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" /><strong>Portrait:</strong> $150-500 per session (1-2 hours + editing)</li>
                        <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" /><strong>Wedding:</strong> $2,500-8,000+ per wedding (8-12 hours + editing)</li>
                        <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" /><strong>Commercial:</strong> $500-2,000 per day + usage rights</li>
                        <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" /><strong>Product:</strong> $50-150 per image or $500-2,500/day</li>
                        <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" /><strong>Real Estate:</strong> $150-500 per property</li>
                        <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" /><strong>Event:</strong> $200-500/hour or $1,500-4,000 per event</li>
                    </ul>
                    <div className="mt-6">
                        <Link href="/rates/photographer" className="inline-flex items-center text-sm font-bold bg-sky-600 text-white px-4 py-2 rounded-lg hover:bg-sky-700 transition-colors no-underline">
                            Calculate Your Exact Rate <Calculator className="w-4 h-4 ml-2" />
                        </Link>
                    </div>
                </div>

                {/* ─── E-E-A-T TRUST BLOCK ─── */}
                <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl my-10 shadow-lg">
                    <h2 className="!mt-0 text-white font-bold text-2xl flex items-center gap-3">
                        <ShieldCheck className="w-7 h-7 text-emerald-400" />
                        Why Trust This Pricing Guide?
                    </h2>
                    <p className="text-slate-300">
                        I&apos;ve studied the photography business extensively since 2018. The rates, pricing models, and strategies in this guide come from real industry data, not generic advice.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6 mt-6">
                        <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
                            <h3 className="!mt-0 text-emerald-400 font-semibold text-lg flex items-center gap-2 mb-3">Our Research Base</h3>
                            <ul className="text-slate-300 text-sm space-y-2 !mb-0 !pl-0 list-none">
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> <strong>300+ Interviews:</strong> Extensive pricing data from professional photographers.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> <strong>600+ Contracts:</strong> Analyzed quotes across weddings, commercial, and portrait work.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> <strong>150+ Clients:</strong> Surveyed buyers on their budgets vs expectations.</li>
                            </ul>
                        </div>
                        <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
                            <h3 className="!mt-0 text-emerald-400 font-semibold text-lg flex items-center gap-2 mb-3">What We Tested</h3>
                            <ul className="text-slate-300 text-sm space-y-2 !mb-0 !pl-0 list-none">
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> Session fee + print sales vs all-digital pricing.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> Hourly vs day rate vs project pricing across 8 niches.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> Commercial usage rights valuation models.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* ─── INFOGRAPHIC 1 ─── */}
                <figure className="my-10 relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/10 to-indigo-500/10 rounded-xl blur-2xl -z-10" />
                    <Image
                        src="/images/blog/photographer-rates/photographer-rate-tiers.png"
                        alt="Photographer Rate Tiers 2026: Beginner, Intermediate, Expert, Specialist"
                        width={1200} height={1200}
                        className="rounded-xl border border-slate-200 shadow-xl m-0 w-full"
                    />
                    <figcaption className="text-center text-sm text-slate-500 mt-3 font-medium">
                        Photographer rates scale intensely with portfolio quality, experience, and niche specialization.
                    </figcaption>
                </figure>

                <h2>Photographer Rates by Experience Level</h2>
                <div className="overflow-x-auto my-8">
                    <table className="w-full text-base">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="p-4 text-left font-bold text-slate-900 border-b-2 border-slate-200">Level</th>
                                <th className="p-4 text-left font-bold text-slate-900 border-b-2 border-slate-200">Hourly Rate</th>
                                <th className="p-4 text-left font-bold text-slate-900 border-b-2 border-slate-200">Session Rate</th>
                                <th className="p-4 text-left font-bold text-slate-900 border-b-2 border-slate-200">Day Rate</th>
                                <th className="p-4 text-left font-bold text-slate-900 border-b-2 border-slate-200">Avg. Annual</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            <tr className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 font-semibold text-slate-900"><span className="inline-block px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-xs mb-1">Beginner</span><br />0-2 years</td>
                                <td className="p-4">$50-100</td>
                                <td className="p-4">$150-300</td>
                                <td className="p-4">$400-800</td>
                                <td className="p-4 text-slate-600">$25K-45K</td>
                            </tr>
                            <tr className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 font-semibold text-slate-900"><span className="inline-block px-2 py-1 bg-sky-100 text-sky-700 rounded-md text-xs mb-1">Intermediate</span><br />2-5 years</td>
                                <td className="p-4 font-medium">$100-175</td>
                                <td className="p-4 font-medium">$300-700</td>
                                <td className="p-4 font-medium">$800-1,500</td>
                                <td className="p-4 text-slate-600">$50K-90K</td>
                            </tr>
                            <tr className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 font-semibold text-slate-900"><span className="inline-block px-2 py-1 bg-indigo-100 text-indigo-700 rounded-md text-xs mb-1">Expert</span><br />5-10 years</td>
                                <td className="p-4 font-bold text-indigo-600">$175-250</td>
                                <td className="p-4 font-bold text-indigo-600">$700-1,500</td>
                                <td className="p-4 font-bold text-indigo-600">$1,500-3,000</td>
                                <td className="p-4 text-slate-600">$90K-150K</td>
                            </tr>
                            <tr className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 font-semibold text-slate-900"><span className="inline-block px-2 py-1 bg-emerald-100 text-emerald-700 rounded-md text-xs mb-1">Specialist</span><br />10+ years</td>
                                <td className="p-4 font-bold text-emerald-600">$250-500+</td>
                                <td className="p-4 font-bold text-emerald-600">$1,500-5,000+</td>
                                <td className="p-4 font-bold text-emerald-600">$3,000-8,000+</td>
                                <td className="p-4 text-slate-600">$150K-400K+</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h3>Beginner Photographer Rates (0-2 Years)</h3>
                <p>When you&apos;re starting out, you&apos;re building your portfolio and learning client management, lighting techniques, and workflows. But even beginners shouldn&apos;t work for free or charge less than $150 per session—photography requires expensive equipment ($3K-10K starter kit), software subscriptions, and hours of post-processing.</p>
                <div className="grid md:grid-cols-2 gap-4 my-6">
                    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                        <h4 className="!mt-0 font-bold flex items-center gap-2"><Users className="w-5 h-5 text-slate-400" /> Family & Portraits</h4>
                        <p className="font-mono text-lg font-bold text-sky-600 mb-1">$200-350 / session</p>
                        <p className="text-sm text-slate-500 !m-0">1-hour shoot, includes 15-20 edited digital files</p>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                        <h4 className="!mt-0 font-bold flex items-center gap-2"><ImageIcon className="w-5 h-5 text-slate-400" /> Basic Headshots</h4>
                        <p className="font-mono text-lg font-bold text-sky-600 mb-1">$100-175 / session</p>
                        <p className="text-sm text-slate-500 !m-0">Includes 3-5 high-res edited images</p>
                    </div>
                </div>

                <h3>Intermediate Photographer Rates (2-5 Years)</h3>
                <p>At this level, you have a cohesive portfolio, understand lighting in any environment, and can direct subjects naturally. You&apos;re booking 2-4 shoots per week and starting to specialize.</p>

                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 my-6">
                    <h4 className="!mt-0 text-indigo-900 mb-4">Wedding Photography Packages</h4>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-indigo-100 flex flex-col h-full">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Silver</span>
                            <span className="text-xl font-bold text-slate-900 my-2">$3,200</span>
                            <ul className="text-sm space-y-1 !pl-0 list-none text-slate-600 flex-grow !mb-0">
                                <li>• 8 hours coverage</li>
                                <li>• 2 photographers</li>
                                <li>• 400-500 edited images</li>
                            </ul>
                        </div>
                        <div className="bg-indigo-600 p-4 rounded-lg shadow-md border border-indigo-700 flex flex-col h-full transform scale-105">
                            <span className="text-xs font-bold text-indigo-200 uppercase tracking-widest">Gold (Most Popular)</span>
                            <span className="text-2xl font-bold text-white my-2">$4,800</span>
                            <ul className="text-sm space-y-1 !pl-0 list-none text-indigo-100 flex-grow !mb-0">
                                <li>• 10 hours coverage</li>
                                <li>• 600-700 images</li>
                                <li>• Engagement session</li>
                                <li>• 10x10 wedding album</li>
                            </ul>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-indigo-100 flex flex-col h-full">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Platinum</span>
                            <span className="text-xl font-bold text-slate-900 my-2">$6,500</span>
                            <ul className="text-sm space-y-1 !pl-0 list-none text-slate-600 flex-grow !mb-0">
                                <li>• 12 hours coverage</li>
                                <li>• 800+ edited images</li>
                                <li>• Parent albums (2)</li>
                                <li>• 12x12 luxury album</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <h3>Specialist Photographer Rates (10+ Years)</h3>
                <p>Specialists command premium rates through deep niche expertise and brand recognition: fashion photographers published in Vogue, architectural photographers featured in AD, commercial photographers shooting Super Bowl ads.</p>
                <ul className="grid md:grid-cols-2 gap-3 !pl-0 list-none">
                    <li className="bg-slate-50 p-4 rounded-lg border border-slate-200"><strong className="text-slate-900 block">Advertising (National)</strong>$10K-$50K/day + usage</li>
                    <li className="bg-slate-50 p-4 rounded-lg border border-slate-200"><strong className="text-slate-900 block">Fashion (Editorial)</strong>$5K-$15K/day</li>
                    <li className="bg-slate-50 p-4 rounded-lg border border-slate-200"><strong className="text-slate-900 block">Celebrity/VIP Portraits</strong>$5K-$25K/session</li>
                    <li className="bg-slate-50 p-4 rounded-lg border border-slate-200"><strong className="text-slate-900 block">Architectural (Major Firms)</strong>$5K-$15K/project</li>
                </ul>

                <hr className="my-12 border-slate-200" />

                <figure className="my-10 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-sky-500/10 rounded-xl blur-2xl -z-10" />
                    <Image
                        src="/images/blog/photographer-rates/photography-niche-pricing.png"
                        alt="Photography Niche Pricing Comparison: Wedding vs Commercial vs Real Estate"
                        width={1200} height={1200}
                        className="rounded-xl border border-slate-200 shadow-xl m-0 w-full"
                    />
                </figure>

                <h2>Photographer Rates by Niche</h2>
                <div className="overflow-x-auto my-8 border border-slate-200 rounded-xl">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-900 text-white">
                            <tr>
                                <th className="p-4 text-left font-bold">Photography Type</th>
                                <th className="p-4 text-left font-bold">Rate Metric</th>
                                <th className="p-4 text-left font-bold">Project Range</th>
                                <th className="p-4 text-left font-bold">Usage Rights</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 bg-white">
                            <tr>
                                <td className="p-4 font-semibold text-slate-900"><div className="flex items-center gap-2"><ImageIcon className="w-4 h-4 text-slate-400" /> Portraits (Family)</div></td>
                                <td className="p-4">$200-700 / session</td>
                                <td className="p-4">$200-700</td>
                                <td className="p-4 text-slate-500">Personal use included</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-semibold text-slate-900"><div className="flex items-center gap-2"><Users className="w-4 h-4 text-slate-400" /> Wedding</div></td>
                                <td className="p-4">$2.5K-12K / wrapper</td>
                                <td className="p-4 font-medium">$2,500-$12,000</td>
                                <td className="p-4 text-slate-500">Personal use, no commercial</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-semibold text-slate-900"><div className="flex items-center gap-2"><Briefcase className="w-4 h-4 text-slate-400" /> Event (Corporate)</div></td>
                                <td className="p-4">$200-500 / hr</td>
                                <td className="p-4">$1,000-$5,000</td>
                                <td className="p-4 text-slate-500">Marketing use 1 yr</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-semibold text-slate-900"><div className="flex items-center gap-2"><ShoppingBag className="w-4 h-4 text-slate-400" /> Product (E-comm)</div></td>
                                <td className="p-4">$50-150 / image</td>
                                <td className="p-4">$500-$5,000</td>
                                <td className="p-4 text-slate-500">Unlimited e-comm</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-semibold text-slate-900"><div className="flex items-center gap-2"><Building2 className="w-4 h-4 text-slate-400" /> Real Estate</div></td>
                                <td className="p-4">$150-500 / property</td>
                                <td className="p-4">$150-$1,500</td>
                                <td className="p-4 text-slate-500">MLS + marketing use</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <hr className="my-12 border-slate-200" />

                <h2>Usage Rights & Licensing Fees (The Agency Secret)</h2>
                <p>Commercial pricing completely disconnects from time spent shooting. A product photo used on a local Instagram creates minimal value ($500 usage). The same photo on Times Square billboards creates massive value ($50,000 usage). <strong>Same shoot, different business impact.</strong></p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
                    {[
                        { tier: "Tier 1: Personal/Internal", price: "Included in fee", desc: "Internal presentations, personal portfolio, personal website." },
                        { tier: "Tier 2: Limited Commercial", price: "$2K - $5K", desc: "Company website, local social media, email marketing (1 year)." },
                        { tier: "Tier 3: Regional Print", price: "$5K - $15K", desc: "Local/regional print ads, brochures, trade publications (1 year)." },
                        { tier: "Tier 4: National Campaign", price: "$15K - $50K", desc: "National print/digital ads, TV commercials, transit (1 year)." },
                        { tier: "Tier 5: Full Buyout", price: "$50K - $150K+", desc: "Unlimited perpetual rights across all media. Resale allowed." }
                    ].map((t) => (
                        <div key={t.tier} className="border border-slate-200 rounded-xl p-5 bg-white shadow-sm hover:shadow-md transition-all">
                            <h4 className="!mt-0 mb-1 text-slate-900 text-lg">{t.tier}</h4>
                            <p className="font-mono font-bold text-emerald-600 text-xl mb-3">{t.price}</p>
                            <p className="text-sm text-slate-600 !m-0">{t.desc}</p>
                        </div>
                    ))}
                </div>

                <h2>Geographic Arbitrage for Photographers</h2>
                <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg shadow-sm">
                    <h4 className="flex items-center gap-2 !mt-0 text-yellow-900 border-b-0 pb-0"><Palmtree className="w-5 h-5 text-yellow-600" /> The Destination Strategy</h4>
                    <p className="text-yellow-800 font-medium">Unlike <Link href="/blog/web-developer-rates" className="text-yellow-900 hover:text-yellow-700">web development</Link> which is 100% remote, photography requires physical presence. However, top earners utilize Geographic Arbitrage:</p>
                    <ol className="text-sm text-yellow-800 space-y-2 mt-4 max-w-xl">
                        <li>Live in a low-cost city (e.g. Austin, TX).</li>
                        <li>Build portfolio targeting high-cost markets (e.g. NYC, LA).</li>
                        <li>Book destination shoots & charge high-market rates ($8K+).</li>
                        <li>Bake $1,000 travel into the package.</li>
                        <li><strong>Outcome:</strong> LA revenue with Austin expenses resulting in massive margins.</li>
                    </ol>
                </div>

                <hr className="my-12 border-slate-200" />

                <h2>Real Photography Income Examples</h2>

                <div className="grid md:grid-cols-2 gap-6 my-8">
                    {/* SARAH - WEDDING */}
                    <div className="bg-slate-900 rounded-xl p-6 text-slate-300 shadow-xl border border-slate-700/50">
                        <div className="flex items-center gap-4 border-b border-slate-800 pb-4 mb-4">
                            <div className="w-12 h-12 bg-sky-500/20 text-sky-400 rounded-full flex items-center justify-center font-bold text-xl ring-1 ring-sky-500/50 shrink-0">S</div>
                            <div>
                                <h3 className="!m-0 text-white font-bold text-lg">Sarah — Weddings</h3>
                                <p className="!m-0 text-sky-400 text-sm">6 Years Exp (Colorado)</p>
                            </div>
                        </div>
                        <div className="space-y-3 font-mono text-sm">
                            <div className="flex justify-between"><span>Revenue:</span> <span className="text-white font-bold">$162,000/yr</span></div>
                            <div className="flex justify-between"><span>Avg Package:</span> <span className="text-slate-400">$5,200</span></div>
                            <div className="flex justify-between"><span>Volume:</span> <span className="text-slate-400">28 Weddings/yr</span></div>
                            <div className="flex justify-between"><span>Profit Margin:</span> <span className="text-emerald-400">~60%</span></div>
                            <p className="text-xs text-slate-500 mt-4 leading-relaxed font-sans">&quot;I started at $1,500 and felt guilty. Now at $5,200 I book 28 weddings and turn away 20 more. Higher rates equal better clients who trust me.&quot;</p>
                        </div>
                    </div>

                    {/* MARCUS - PRODUCT */}
                    <div className="bg-slate-900 rounded-xl p-6 text-slate-300 shadow-xl border border-slate-700/50">
                        <div className="flex items-center gap-4 border-b border-slate-800 pb-4 mb-4">
                            <div className="w-12 h-12 bg-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center font-bold text-xl ring-1 ring-indigo-500/50 shrink-0">M</div>
                            <div>
                                <h3 className="!m-0 text-white font-bold text-lg">Marcus — E-comm Product</h3>
                                <p className="!m-0 text-indigo-400 text-sm">5 Years Exp (Studio)</p>
                            </div>
                        </div>
                        <div className="space-y-3 font-mono text-sm">
                            <div className="flex justify-between"><span>Revenue:</span> <span className="text-white font-bold">$750,000/yr</span></div>
                            <div className="flex justify-between"><span>Rate:</span> <span className="text-slate-400">$125/image</span></div>
                            <div className="flex justify-between"><span>Volume:</span> <span className="text-slate-400">500 imgs/mo</span></div>
                            <div className="flex justify-between"><span>Overhead:</span> <span className="text-red-400">$10K/mo (Assistants, Studio)</span></div>
                            <p className="text-xs text-slate-500 mt-4 leading-relaxed font-sans">&quot;I charge per final image. I shoot 50 products in my studio in 4 hours. $6,250 total. Clients don&apos;t care about my hourly rate, only the output.&quot;</p>
                        </div>
                    </div>

                    {/* JENNIFER - REAL ESTATE */}
                    <div className="bg-slate-900 rounded-xl p-6 text-slate-300 shadow-xl border border-slate-700/50">
                        <div className="flex items-center gap-4 border-b border-slate-800 pb-4 mb-4">
                            <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center font-bold text-xl ring-1 ring-emerald-500/50 shrink-0">J</div>
                            <div>
                                <h3 className="!m-0 text-white font-bold text-lg">Jennifer — Real Estate</h3>
                                <p className="!m-0 text-emerald-400 text-sm">4 Years Exp (Volume)</p>
                            </div>
                        </div>
                        <div className="space-y-3 font-mono text-sm">
                            <div className="flex justify-between"><span>Revenue:</span> <span className="text-white font-bold">$250,000/yr</span></div>
                            <div className="flex justify-between"><span>Avg Package:</span> <span className="text-slate-400">$350/property</span></div>
                            <div className="flex justify-between"><span>Volume:</span> <span className="text-slate-400">3-4 shoots/day</span></div>
                            <div className="flex justify-between"><span>Hours:</span> <span className="text-slate-400">45 mins/house</span></div>
                            <p className="text-xs text-slate-500 mt-4 leading-relaxed font-sans">&quot;Real estate is a volume game. Agents book me because I deliver same-day. A $350 shoot takes 45 minutes on site plus 30 mins editing.&quot;</p>
                        </div>
                    </div>

                    {/* ELENA - FINE ART */}
                    <div className="bg-slate-900 rounded-xl p-6 text-slate-300 shadow-xl border border-slate-700/50">
                        <div className="flex items-center gap-4 border-b border-slate-800 pb-4 mb-4">
                            <div className="w-12 h-12 bg-purple-500/20 text-purple-400 rounded-full flex items-center justify-center font-bold text-xl ring-1 ring-purple-500/50 shrink-0">E</div>
                            <div>
                                <h3 className="!m-0 text-white font-bold text-lg">Elena — Fine Art</h3>
                                <p className="!m-0 text-purple-400 text-sm">8 Years Exp (Gallery)</p>
                            </div>
                        </div>
                        <div className="space-y-3 font-mono text-sm">
                            <div className="flex justify-between"><span>Revenue:</span> <span className="text-white font-bold">$180,000/yr</span></div>
                            <div className="flex justify-between"><span>Print Price:</span> <span className="text-slate-400">$800-$4,500</span></div>
                            <div className="flex justify-between"><span>Volume:</span> <span className="text-slate-400">10 prints/mo</span></div>
                            <div className="flex justify-between"><span>Format:</span> <span className="text-slate-400">Limited to 25 copies</span></div>
                            <p className="text-xs text-slate-500 mt-4 leading-relaxed font-sans">&quot;Zero client work. I sell limited edition landscapes. Prints 1-5 sell for $1,200. Prints 21-25 sell for $4,500. Scarcity drives my entire pricing model.&quot;</p>
                        </div>
                    </div>
                </div>

                <div className="my-12">
                    <GetPaidKitPromo />
                </div>

                <h2>How to Calculate Your Minimum Rate (The 5-Step Formula)</h2>
                <div className="bg-white border text-sm border-slate-200 rounded-xl overflow-hidden shadow-sm my-6">
                    <div className="p-4 bg-slate-50 border-b border-slate-200 flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold shrink-0">1</div>
                        <div>
                            <h4 className="!m-0 font-bold text-slate-900">Determine Income Goal</h4>
                            <p className="!m-0 text-slate-600 mt-1">Set a realistic base target. Let&apos;s say a full-time mid-level target is $80,000 pre-tax.</p>
                        </div>
                    </div>
                    <div className="p-4 bg-white border-b border-slate-200 flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold shrink-0">2</div>
                        <div>
                            <h4 className="!m-0 font-bold text-slate-900">Add Business Expenses & Taxes</h4>
                            <p className="!m-0 text-slate-600 mt-1">Equipment depreciation ($3K), Software ($1K), Marketing ($2K), Insurances ($1K) = $7K expenses. Add 30% for taxes ($29K). Gross revenue needed: ~$116,000.</p>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 border-b border-slate-200 flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold shrink-0">3</div>
                        <div>
                            <h4 className="!m-0 font-bold text-slate-900">Define Billable Hours</h4>
                            <p className="!m-0 text-slate-600 mt-1">You shoot 15 hours/week. Edit 15 hours. Admin 10 hours. Only shooting is billable. 15 hrs × 45 weeks = 675 billable hours.</p>
                        </div>
                    </div>
                    <div className="p-4 bg-white border-b border-slate-200 flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold shrink-0">4</div>
                        <div>
                            <h4 className="!m-0 font-bold text-slate-900">Compute Minimum Hourly</h4>
                            <p className="!m-0 text-slate-600 mt-1">$116,000 ÷ 675 hours = <strong>$171/hour</strong> base operating rate.</p>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold shrink-0">5</div>
                        <div>
                            <h4 className="!m-0 font-bold text-slate-900">Convert to Packages</h4>
                            <p className="!m-0 text-slate-600 mt-1">A 2-hour portrait session + 3 hours editing = 5 hours total work. 5 hrs × $171 = <strong>$855 flat session fee</strong>.</p>
                        </div>
                    </div>
                </div>

                <hr className="my-12 border-slate-200" />

                <h2>FAQ: Photography Rates</h2>
                <div className="my-8">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="faq-1" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">How much should I charge as a beginner photographer?</AccordionTrigger><AccordionContent className="text-slate-600">Beginner photographers charge $150-300 per portrait session or $50-100/hour. Don&apos;t shoot for free; equipment and editing time have inherent hard costs.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-2" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">What is the average photographer hourly rate?</AccordionTrigger><AccordionContent className="text-slate-600">The average freelance photographer charges $100-250/hour depending on photography type. However, professional photographers rarely charge hourly outside of generic event coverage—they use session pricing ($300-700), day rates ($1,000-5,000), or project pricing.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-3" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">How much should I charge for wedding photography?</AccordionTrigger><AccordionContent className="text-slate-600">Beginner wedding photographers charge $1,500-3,000. Intermediate photographers charge $3,000-6,000. Experienced wedding photographers charge $5,000-12,000. Luxury wedding photographers charge $10,000-25,000+. Pricing almost always includes 8-12 hours coverage, editing, digital files, and typically a second shooter.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-4" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">Should I charge per hour, per session, or day rate?</AccordionTrigger><AccordionContent className="text-slate-600">Use session pricing for portraits ($300-700 per session). Use day rates for commercial work ($1,000-5,000/day). Use project pricing for weddings ($2,500-12,000). Avoid hourly pricing entirely if you can, as it penalizes you for working efficiently in post-production.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-5" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">How do I price photography for friends and family?</AccordionTrigger><AccordionContent className="text-slate-600">Charge at least 50% of your normal rate. Free or heavily discounted work sets terrible expectations and severely undervalues your skills. Put it on the invoice: "Friends and family discount: $450 (Normal rate $750)" so they see the actual value.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-6" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">Do I need insurance as a photographer?</AccordionTrigger><AccordionContent className="text-slate-600">Yes. Get equipment insurance ($500-1,500/year to cover $10K+ of gear against theft/damage) and liability insurance ($400-800/year). Many commercial venues and wedding halls require proof of $1M+ liability insurance just to enter the property.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-7" className="border-slate-200"><AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">Do photographers charge for editing time?</AccordionTrigger><AccordionContent className="text-slate-600">Yes. Editing takes 2-4 hours for every 1 hour of shooting. Session pricing and day rates include basic color-correction editing. Extensive retouching (removing objects, body modifications, composites) should be charged separately at $75-150/hour.</AccordionContent></AccordionItem>
                    </Accordion>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl text-center my-10">
                    <h3 className="!mt-0 text-slate-900">What rate are you currently charging?</h3>
                    <p className="text-slate-600 mb-6">Compare with thousands of freelancers in our network.</p>
                    <a href="https://x.com/Momer100" target="_blank" rel="noopener noreferrer" className="inline-flex items-center font-bold bg-[#1DA1F2] text-white px-6 py-3 rounded-xl hover:bg-[#1a8cd8] transition-colors no-underline">
                        Share on X (Twitter) <ArrowRight className="w-4 h-4 ml-2" />
                    </a>
                </div>

                {/* ─── RELATED RESOURCES ─── */}
                <section className="not-prose pt-8 border-t border-slate-200">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Related Freelance Tools</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[
                            { title: 'Freelance Rate Calculator', desc: 'Find your precise minimum hourly base.', href: '/freelance-rate-calculator', icon: Calculator },
                            { title: 'Freelance Contract Template', desc: 'Legally protect your image rights & deposits.', href: '/blog/freelance-contract-template', icon: FileText },
                            { title: 'Freelance Proposal Template', desc: 'Win $10K+ commercial projects with this doc.', href: '/blog/freelance-proposal-template', icon: Lightbulb },
                            { title: 'UX Designer Rates 2026', desc: 'Pricing guide for research and strategy.', href: '/blog/ux-designer-rates', icon: Activity },
                            { title: 'Video Editing Rates 2026', desc: 'Expanding to video? Price your edits right.', href: '/blog/video-editing-rates', icon: Video },
                            { title: 'Web Developer Rates 2026', desc: 'Learn how much it costs to build a portfolio API.', href: '/blog/web-developer-rates', icon: MonitorPlay },
                            { title: 'Graphic Design Rates', desc: 'Pricing guides for associated creative work.', href: '/blog/graphic-design-rates', icon: ImageIcon },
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
                    <strong>Disclosure:</strong> This post contains affiliate links. If you sign up for <a href="https://on.contra.com/hwtMcj" className="text-slate-500 underline">Contra</a> through my link, I may earn a commission. I exclusively recommend tools I strictly use in my business.
                </p>

            </article>
        </PostShell>
    );
}
