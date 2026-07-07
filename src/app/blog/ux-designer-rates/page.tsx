import { Metadata } from 'next';
import { PostShell } from '@/components/blog/post-shell';
import Link from 'next/link';
import Image from 'next/image';
import { GetPaidKitPromo } from '@/components/LeadMagnet/GetPaidKitPromo';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
    Briefcase, FileText, Search, CreditCard, LayoutDashboard, MonitorPlay,
    Building2, Users, Rocket, Clock, ShieldCheck, Target, BarChart,
    PieChart, BrainCircuit, Activity, LineChart, Code, Smartphone, Calculator,
    ArrowRight, CheckCircle2, ChevronRight
} from 'lucide-react';

export const metadata: Metadata = {
    title: 'UX Designer Rates 2026: What to Charge (Complete Pricing Guide)',
    description: 'UX designer rates range from $60-200/hour in 2026. Learn what to charge for user research, wireframes, prototypes, and usability testing. Includes project pricing & real examples.',
    alternates: {
        canonical: 'https://www.sidestackers.com/blog/ux-designer-rates'
    }
};

export default function UXDesignerRatesPost() {
    return (
        <PostShell
            title="UX Designer Rates 2026: What to Charge (Complete Pricing Guide)"
            description="UX designer rates range from $60-200/hour in 2026. Learn exactly what to charge for user research, wireframes, prototypes, and usability testing with real income examples."
            category="Freelance Pricing"
            readTime="26 min read"
            updatedAt="2026-03-31"
        >
            {/* TRIPLE SCHEMA INJECTION (To be fully populated in next chunks) */}

            <article className="prose prose-lg prose-slate max-w-none">
                <p className="lead text-xl text-slate-600">
                    Setting UX design rates is challenging because clients often confuse UX with UI (visual design) or don&apos;t understand the research and testing process. A UX designer charging $3,000 for wireframes delivers fundamentally different value than a UI designer charging $3,000 for visual mockups—yet clients lump both into &quot;design work.&quot; This guide breaks down exactly what rates work in 2026, based on published UX job-post data and industry rate surveys.
                </p>

                <p>
                    The average freelance UX designer charges <strong>$90-140/hour</strong>. But that average hides massive variations: junior UX designers executing basic wireframes charge $60-90/hour, mid-level UX designers conducting research and testing command $90-130/hour, senior UX designers leading product strategy get $130-180/hour, and specialist UX designers (accessibility, AI/ML products, enterprise systems) charge $150-200+/hour.
                </p>

                <p>
                    Most UX designers leave 40-60% of potential income on the table by underpricing research work, not charging for iterations, or billing like UI designers instead of product strategists. Here&apos;s how to fix that.
                </p>

                {/* ─── QUICK ANSWER BOX ─── */}
                <div className="bg-sky-50 border-l-4 border-sky-500 p-6 my-8 rounded-r-xl shadow-sm">
                    <h2 className="text-xl font-bold text-sky-900 !mt-0 !mb-4 flex items-center gap-2">
                        <BrainCircuit className="w-5 h-5" /> Quick Answer: UX Rates by Experience
                    </h2>
                    <ul className="text-sky-800 space-y-2 !mb-0 font-medium">
                        <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" /><strong>Junior (0-2 years):</strong> $60-90/hour</li>
                        <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" /><strong>Mid-Level (2-5 years):</strong> $90-130/hour</li>
                        <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" /><strong>Senior (5-10 years):</strong> $130-180/hour</li>
                        <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" /><strong>Specialist (10+ years):</strong> $150-200+/hour</li>
                    </ul>

                    <h3 className="text-lg font-bold text-sky-900 !mt-6 !mb-3">Average Project Rates:</h3>
                    <ul className="text-sky-800 space-y-2 !mb-0 font-medium text-sm">
                        <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-500" /> UX Audit (existing product): $2,500-8,000</li>
                        <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-500" /> User Research (interviews + personas): $3,000-10,000</li>
                        <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-500" /> Complete UX Project: $10,000-50,000</li>
                    </ul>

                    <div className="mt-6">
                        <Link href="/rates/ux-designer" className="inline-flex items-center text-sm font-bold bg-sky-600 text-white px-4 py-2 rounded-lg hover:bg-sky-700 transition-colors no-underline">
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
                        SideStackers researches UX design pricing using published data covering UX professionals across SaaS, e-commerce, and enterprise applications.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6 mt-6">
                        <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
                            <h3 className="!mt-0 text-emerald-400 font-semibold text-lg flex items-center gap-2 mb-3">Our Research Base</h3>
                            <ul className="text-slate-300 text-sm space-y-2 !mb-0 !pl-0 list-none">
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> <strong>Published Rate Surveys:</strong> UX designers across 8 specialized niches.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> <strong>Public Job Posts:</strong> Rates analyzed across Toptal, Contra, Upwork.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> <strong>Published Proposals:</strong> Deliverable structures and pricing reviewed across public sources.</li>
                            </ul>
                        </div>
                        <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
                            <h3 className="!mt-0 text-emerald-400 font-semibold text-lg flex items-center gap-2 mb-3">What This Guide Compares</h3>
                            <ul className="text-slate-300 text-sm space-y-2 !mb-0 !pl-0 list-none">
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> Research-heavy vs UI-heavy pricing structures.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> Value-based vs hourly billing outcomes.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" /> How AI tools (Figma AI/ChatGPT) affected rates in 2026.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* ─── INFOGRAPHIC 1 ─── */}
                <figure className="my-10 relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/10 to-indigo-500/10 rounded-xl blur-2xl -z-10" />
                    <Image
                        src="/images/blog/ux-designer-rates/ux-designer-rate-tiers.png"
                        alt="UX Designer Rate Tiers 2026: Junior, Mid-Level, Senior, Specialist"
                        width={1200} height={1200}
                        className="rounded-xl border border-slate-200 shadow-xl m-0 w-full"
                    />
                    <figcaption className="text-center text-sm text-slate-500 mt-3 font-medium">
                        UX Designer hourly compensation scaling by experience level and research mastery.
                    </figcaption>
                </figure>

                <h2>UX Designer Rates by Experience Level</h2>
                <div className="overflow-x-auto my-8 border border-slate-200 rounded-xl">
                    <table className="w-full text-base">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="p-4 text-left font-bold text-slate-900 border-b border-slate-200">Level</th>
                                <th className="p-4 text-left font-bold text-slate-900 border-b border-slate-200">Experience</th>
                                <th className="p-4 text-left font-bold text-slate-900 border-b border-slate-200">Hourly Rate</th>
                                <th className="p-4 text-left font-bold text-slate-900 border-b border-slate-200">Project Range</th>
                                <th className="p-4 text-left font-bold text-slate-900 border-b border-slate-200">Annual Income</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                            <tr className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 font-semibold text-slate-900"><span className="inline-block px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-xs mb-1">Junior</span></td>
                                <td className="p-4 text-slate-600">0-2 years</td>
                                <td className="p-4 font-medium">$60-90/hr</td>
                                <td className="p-4">$3K-12K</td>
                                <td className="p-4 text-slate-600">$60K-90K</td>
                            </tr>
                            <tr className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 font-semibold text-slate-900"><span className="inline-block px-2 py-1 bg-sky-100 text-sky-700 rounded-md text-xs mb-1">Mid-Level</span></td>
                                <td className="p-4 text-slate-600">2-5 years</td>
                                <td className="p-4 font-medium">$90-130/hr</td>
                                <td className="p-4">$8K-30K</td>
                                <td className="p-4 text-slate-600">$90K-130K</td>
                            </tr>
                            <tr className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 font-semibold text-slate-900"><span className="inline-block px-2 py-1 bg-indigo-100 text-indigo-700 rounded-md text-xs mb-1">Senior</span></td>
                                <td className="p-4 text-slate-600">5-10 years</td>
                                <td className="p-4 font-bold text-indigo-600">$130-180/hr</td>
                                <td className="p-4">$20K-75K</td>
                                <td className="p-4 text-slate-600">$130K-180K</td>
                            </tr>
                            <tr className="hover:bg-slate-50 transition-colors">
                                <td className="p-4 font-semibold text-slate-900"><span className="inline-block px-2 py-1 bg-emerald-100 text-emerald-700 rounded-md text-xs mb-1">Specialist</span></td>
                                <td className="p-4 text-slate-600">10+ years</td>
                                <td className="p-4 font-bold text-emerald-600">$150-200/hr</td>
                                <td className="p-4 font-medium text-emerald-600">$40K-150K</td>
                                <td className="p-4 text-slate-600">$150K-250K+</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h3>Junior UX Designer Rates (0-2 Years)</h3>
                <p>When starting out, you&apos;re building case studies and learning UX research methodologies. But even juniors shouldn&apos;t work for less than <strong>$60/hour</strong>—UX design requires user research skills, information architecture expertise, and intensive design thinking software (Figma, Miro).</p>
                <ul className="grid md:grid-cols-2 gap-3 !pl-0 list-none my-6">
                    <li className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm"><strong className="text-slate-900 flex items-center gap-2 mb-1"><LayoutDashboard className="w-4 h-4 text-slate-400" /> Heuristic Evaluation</strong><span className="text-sky-600 font-mono font-bold">$1,500 - $3,000</span></li>
                    <li className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm"><strong className="text-slate-900 flex items-center gap-2 mb-1"><Target className="w-4 h-4 text-slate-400" /> User Flows (5-8 screens)</strong><span className="text-sky-600 font-mono font-bold">$1,200 - $2,500</span></li>
                    <li className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm"><strong className="text-slate-900 flex items-center gap-2 mb-1"><Code className="w-4 h-4 text-slate-400" /> Low-Fi Wireframes (10 scr)</strong><span className="text-sky-600 font-mono font-bold">$2,000 - $4,000</span></li>
                    <li className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm"><strong className="text-slate-900 flex items-center gap-2 mb-1"><Smartphone className="w-4 h-4 text-slate-400" /> Click-through Prototype</strong><span className="text-sky-600 font-mono font-bold">$1,500 - $3,500</span></li>
                </ul>
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg mb-8">
                    <p className="!m-0 text-red-900 text-sm"><strong>The Junior Trap:</strong> Don&apos;t sell yourself as a &quot;cheaper UI designer.&quot; UX and UI are different disciplines. UX = user research, information architecture, interaction design. UI = visual design, typography, color systems. Price for UX logic, not just mockups.</p>
                </div>

                <h3>Mid-Level UX Designer Rates (2-5 Years)</h3>
                <p>At this level, you can lead complete UX projects from research through testing. You know when to utilize qualitative vs quantitative research, can facilitate user interviews, create data-driven personas, and rigidly validate designs through testing.</p>
                <div className="bg-slate-900 rounded-xl p-6 my-6 text-slate-300">
                    <h4 className="!mt-0 text-white flex items-center gap-2"><Target className="w-5 h-5 text-sky-400" /> Why Charge Per Project, Not Hourly?</h4>
                    <p className="text-sm border-b border-slate-700/50 pb-4 mb-4">A &quot;simple&quot; checkout rebuild requires stakeholder interviews (4h), current flow testing (12h), competitive analysis (6h), persona creation (8h), user flows (6h), wireframes (16h), prototypes (10h), usability testing (14h), and iteration (12h). <strong>Total: 88 hours.</strong></p>
                    <p className="text-sm font-medium !m-0">At $100/hr, that&apos;s $8,800. But if a client sees "checkout redesign," they expect $2,500. Instead, quote a <strong>$12,000 Checkout Optimization Package</strong>. You sell the business outcome (more conversions), not the hourly deliverables.</p>
                </div>

                <h3>Senior UX Designer Rates (5-10 Years)</h3>
                <p>Senior UX designers charge <strong>$130-180/hour</strong>, commanding premium rates through proven methodologies, strategic thinking, and the ability to influence C-level product direction. You tie UX decisions directly to business retention and acquisition metrics.</p>
                <div className="grid md:grid-cols-2 gap-4 my-6">
                    <div className="bg-indigo-50 border border-indigo-100 p-5 rounded-xl">
                        <h4 className="!mt-0 text-indigo-900 text-lg">Design System Creation</h4>
                        <p className="font-mono text-2xl font-bold text-indigo-700 mb-2">$15K - $50K+</p>
                        <p className="text-sm text-indigo-800 !m-0">Building the single source of truth component library for enterprise dev teams.</p>
                    </div>
                    <div className="bg-indigo-50 border border-indigo-100 p-5 rounded-xl">
                        <h4 className="!mt-0 text-indigo-900 text-lg">UX Transformation</h4>
                        <p className="font-mono text-2xl font-bold text-indigo-700 mb-2">$20K - $60K</p>
                        <p className="text-sm text-indigo-800 !m-0">Complete overhaul of legacy enterprise software spanning massive product ecosystems.</p>
                    </div>
                </div>

                <h3>Specialist UX Designer Rates (10+ Years)</h3>
                <p>Specialists command rates of <strong>$150-200+/hour</strong> (or $40K-200K per project) through deep expertise in specific domains or heavy regulatory environments.</p>
                <ul className="grid md:grid-cols-3 gap-3 !pl-0 list-none my-6">
                    <li className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-sm"><strong className="text-slate-900 block mb-1">Healthcare (HIPAA)</strong><span className="text-emerald-600 font-mono font-bold">$140-200/hr</span></li>
                    <li className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-sm"><strong className="text-slate-900 block mb-1">Fintech (Regulatory)</strong><span className="text-emerald-600 font-mono font-bold">$150-200/hr</span></li>
                    <li className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-sm"><strong className="text-slate-900 block mb-1">Accessibility (WCAG)</strong><span className="text-emerald-600 font-mono font-bold">$130-180/hr</span></li>
                </ul>

                <figure className="my-10 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl blur-2xl -z-10" />
                    <Image
                        src="/images/blog/ux-designer-rates/ux-deliverable-pricing.png"
                        alt="UX Design Deliverables Pricing Matrix: User Research, Wireframes, Interactive Prototypes"
                        width={1200} height={1200}
                        className="rounded-xl border border-slate-200 shadow-xl m-0 w-full"
                    />
                </figure>

                <h2>UX Designer Rates by Deliverable</h2>
                <div className="overflow-x-auto my-8 border border-slate-200 rounded-xl">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-900 text-white">
                            <tr>
                                <th className="p-4 text-left font-bold border-b border-slate-800">Deliverable</th>
                                <th className="p-4 text-left font-bold border-b border-slate-800">Junior Rate</th>
                                <th className="p-4 text-left font-bold border-b border-slate-800">Senior Rate</th>
                                <th className="p-4 text-left font-bold border-b border-slate-800">Typical Timeline</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 bg-white">
                            <tr className="hover:bg-slate-50">
                                <td className="p-4 font-semibold text-slate-900"><div className="flex items-center gap-2"><Search className="w-4 h-4 text-slate-400" /> User Research (8-12 ints)</div></td>
                                <td className="p-4 font-mono">$3K-$5K</td>
                                <td className="p-4 font-mono font-bold text-sky-600">$10K-$20K</td>
                                <td className="p-4 text-slate-500">2-3 weeks</td>
                            </tr>
                            <tr className="hover:bg-slate-50">
                                <td className="p-4 font-semibold text-slate-900"><div className="flex items-center gap-2"><Users className="w-4 h-4 text-slate-400" /> Personas (3-5 types)</div></td>
                                <td className="p-4 font-mono">$1.5K-$3K</td>
                                <td className="p-4 font-mono font-bold text-sky-600">$5K-$10K</td>
                                <td className="p-4 text-slate-500">1-2 weeks</td>
                            </tr>
                            <tr className="hover:bg-slate-50">
                                <td className="p-4 font-semibold text-slate-900"><div className="flex items-center gap-2"><Code className="w-4 h-4 text-slate-400" /> Wireframes (20 screens)</div></td>
                                <td className="p-4 font-mono">$3K-$6K</td>
                                <td className="p-4 font-mono font-bold text-sky-600">$12K-$25K</td>
                                <td className="p-4 text-slate-500">2-3 weeks</td>
                            </tr>
                            <tr className="hover:bg-slate-50">
                                <td className="p-4 font-semibold text-slate-900"><div className="flex items-center gap-2"><Activity className="w-4 h-4 text-slate-400" /> Usability Testing (8-10 tests)</div></td>
                                <td className="p-4 font-mono">$2.5K-$4K</td>
                                <td className="p-4 font-mono font-bold text-sky-600">$8K-$15K</td>
                                <td className="p-4 text-slate-500">1-2 weeks</td>
                            </tr>
                            <tr className="hover:bg-slate-50 bg-slate-50/50">
                                <td className="p-4 font-bold text-slate-900"><div className="flex items-center gap-2"><Rocket className="w-4 h-4 text-emerald-500" /> Complete UX Project</div></td>
                                <td className="p-4 font-mono font-bold text-emerald-600">$10K-$20K</td>
                                <td className="p-4 font-mono font-bold text-emerald-600">$50K-$150K</td>
                                <td className="p-4 text-slate-500 font-medium">2-4 months</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="text-sm text-slate-500 italic mt-4">Note: These figures exclude visual UI design implementation and front-end development.</p>

                <hr className="my-12 border-slate-200" />

                <h2>How to Price UX Design: Hourly vs Project vs Retainer</h2>

                <div className="space-y-6 my-8">
                    <div className="bg-white border text-base border-slate-200 rounded-xl p-6 shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <Clock className="w-6 h-6 text-slate-400" />
                            <h3 className="!m-0">Hourly Pricing</h3>
                        </div>
                        <p className="text-slate-600"><strong>Best when:</strong> The scope is entirely unclear (&quot;Let&apos;s explore what users need&quot;), you&apos;re providing ongoing support to dev teams, or auditing complex legacy systems where time is unpredictable.</p>
                        <div className="bg-slate-50 p-4 rounded-lg mt-4 text-sm font-medium text-slate-700">
                            <strong>The flaw:</strong> It fundamentally penalizes efficiency. A senior designer who solves an architecture issue in 2 hours makes less than a junior who struggles with it for 12 hours. Always enforce a 15-20 hour minimum retainer if billing hourly.
                        </div>
                    </div>

                    <div className="bg-white border text-base border-slate-200 rounded-xl p-6 shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <Briefcase className="w-6 h-6 text-sky-500" />
                            <h3 className="!m-0 text-sky-900">Project-Based Pricing (Recommended)</h3>
                        </div>
                        <p className="text-slate-600"><strong>Best when:</strong> There are clear deliverables (wireframes, prototypes, research reports), a defined timeline, and the client wants budget predictability.</p>
                        <ul className="text-slate-700 text-sm mt-4 space-y-2">
                            <li>1. Estimate hours per phase internally (Research: 40h, Design: 60h, Testing: 20h).</li>
                            <li>2. Multiply by your hourly rate ($130 × 120h = $15,600).</li>
                            <li>3. Add a strict 30% buffer for inevitable feedback loops ($20,280).</li>
                            <li>4. Present to the client as: <strong>$20,000 Product Optimization Package</strong>.</li>
                        </ul>
                    </div>

                    <div className="bg-white border text-base border-slate-200 rounded-xl p-6 shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <ShieldCheck className="w-6 h-6 text-emerald-500" />
                            <h3 className="!m-0 text-emerald-900">Retainer Pricing (Fractional UX)</h3>
                        </div>
                        <p className="text-slate-600"><strong>Best when:</strong> Product teams are continuously shipping and need ongoing UX oversight, continuous user testing, or design system maintenance.</p>
                        <div className="grid md:grid-cols-2 gap-4 mt-4 text-sm">
                            <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100">
                                <strong className="text-emerald-900 block mb-1">UX Support ($5,000/mo)</strong>
                                <span className="text-emerald-800">~30 hours/month. Ad-hoc reviews, quick flows, async collaboration with devs.</span>
                            </div>
                            <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100">
                                <strong className="text-emerald-900 block mb-1">Fractional Head of UX ($15K+/mo)</strong>
                                <span className="text-emerald-800">~60 hours/month. Strategy, roadmap ownership, stakeholder management, research programs.</span>
                            </div>
                        </div>
                    </div>
                </div>

                <hr className="my-12 border-slate-200" />

                <h2>How to Calculate Your UX Designer Rate (The Formula)</h2>
                <div className="bg-slate-900 text-slate-300 rounded-2xl p-8 my-8 shadow-xl">
                    <p className="text-lg text-white mb-6">Stop guessing. To calculate exactly what you need to charge hourly to hit a specific six-figure goal, plug your numbers into this formula:</p>

                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold shrink-0">1</div>
                            <div>
                                <h4 className="!m-0 text-white font-bold">Determine Income Goal</h4>
                                <p className="text-sm mt-1 mb-0">Example: Mid-level target of <strong>$120,000</strong> pre-tax.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold shrink-0">2</div>
                            <div>
                                <h4 className="!m-0 text-white font-bold">Add Business Expenses & Taxes</h4>
                                <p className="text-sm mt-1 mb-0">Figma ($144), Miro ($120), UserTesting blocks ($1K), hardware ($2K), liability insurance ($800) = ~$4,000 overhead. Add ~30% for taxes ($38K). Gross required: <strong>~$162,000</strong>.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold shrink-0">3</div>
                            <div>
                                <h4 className="!m-0 text-white font-bold">Calculate Billable Hours</h4>
                                <p className="text-sm mt-1 mb-0">You don&apos;t bill 40 hours. After research synthesis, client meetings, testing setups, and admin—you bill maximum 25 hours/week. 25 hrs × 46 weeks (PTO) = <strong>1,150 billable hours/year</strong>.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold shrink-0">4</div>
                            <div>
                                <h4 className="!m-0 text-white font-bold">Compute Minimum Hourly</h4>
                                <p className="text-sm mt-1 mb-0 border-t border-slate-700/50 pt-3">
                                    $162,000 ÷ 1,150 hours = <strong>$140/hour</strong> baseline rate.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <hr className="my-12 border-slate-200" />

            </article>

            {/* ─── REAL UX DESIGNER EXPERIENCES ─── */}
            <div className="my-16">
                <h2 className="text-2xl font-bold text-slate-900 mb-8">UX Designer Rate Examples</h2>
                <p className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-lg p-3 mb-8"><strong>Note:</strong> These examples are composite profiles based on patterns observed across multiple UX designers in each specialty. Rates represent typical earnings at each level.</p>
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Sarah */}
                    <div className="bg-white border text-base border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col h-full">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 !m-0">Sarah</h3>
                                <p className="text-sky-600 font-medium !mt-1 !mb-0 text-sm">SaaS UX Designer (5 Yrs)</p>
                            </div>
                            <div className="bg-sky-50 px-3 py-1 rounded-full text-sky-700 font-mono text-sm font-bold border border-sky-100">$140/hr</div>
                        </div>
                        <ul className="text-sm text-slate-600 space-y-2 mb-4 !p-0 list-none fill-current">
                            <li className="flex items-center gap-2"><Briefcase className="w-4 h-4 text-slate-400 shrink-0" /> Target: B2B SaaS Dashboards</li>
                            <li className="flex items-center gap-2"><Target className="w-4 h-4 text-slate-400 shrink-0" /> Project Avg: $22,000</li>
                            <li className="flex items-center gap-2"><LineChart className="w-4 h-4 text-slate-400 shrink-0" /> Income: $264K - $308K/yr</li>
                        </ul>
                        <blockquote className="border-l-4 border-sky-400 pl-4 text-sm text-slate-700 italic flex-grow mt-2">
                            &quot;I niche into B2B SaaS because companies understand UX ROI. Better dashboard UX = higher activation, lower churn. I charge $20K-30K per project including research, design, and testing. Clients pay because I show before/after metrics.&quot;
                        </blockquote>
                    </div>

                    {/* Marcus */}
                    <div className="bg-white border text-base border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col h-full">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 !m-0">Marcus</h3>
                                <p className="text-emerald-600 font-medium !mt-1 !mb-0 text-sm">Healthcare UX Specialist (9 Yrs)</p>
                            </div>
                            <div className="bg-emerald-50 px-3 py-1 rounded-full text-emerald-700 font-mono text-sm font-bold border border-emerald-100">$175/hr</div>
                        </div>
                        <ul className="text-sm text-slate-600 space-y-2 mb-4 !p-0 list-none">
                            <li className="flex items-center gap-2"><Activity className="w-4 h-4 text-slate-400 shrink-0" /> Focus: HIPAA Compliant Apps</li>
                            <li className="flex items-center gap-2"><Target className="w-4 h-4 text-slate-400 shrink-0" /> Project Avg: $75,000</li>
                            <li className="flex items-center gap-2"><LineChart className="w-4 h-4 text-slate-400 shrink-0" /> Income: $320K/yr</li>
                        </ul>
                        <blockquote className="border-l-4 border-emerald-400 pl-4 text-sm text-slate-700 italic flex-grow mt-2">
                            &quot;Healthcare UX is complex: regulatory compliance, clinical workflows, patient privacy. I charge a premium because I deeply understand HIPAA and clinician mental models.&quot;
                        </blockquote>
                    </div>

                    {/* Jennifer */}
                    <div className="bg-white border text-base border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col h-full">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 !m-0">Jennifer</h3>
                                <p className="text-indigo-600 font-medium !mt-1 !mb-0 text-sm">Design System Expert (7 Yrs)</p>
                            </div>
                            <div className="bg-indigo-50 px-3 py-1 rounded-full text-indigo-700 font-mono text-sm font-bold border border-indigo-100">$40K-80K</div>
                        </div>
                        <ul className="text-sm text-slate-600 space-y-2 mb-4 !p-0 list-none">
                            <li className="flex items-center gap-2"><Code className="w-4 h-4 text-slate-400 shrink-0" /> Focus: Enterprise Design Systems</li>
                            <li className="flex items-center gap-2"><Target className="w-4 h-4 text-slate-400 shrink-0" /> Rate Model: Fixed Project Base</li>
                            <li className="flex items-center gap-2"><LineChart className="w-4 h-4 text-slate-400 shrink-0" /> Income: $280K/yr</li>
                        </ul>
                        <blockquote className="border-l-4 border-indigo-400 pl-4 text-sm text-slate-700 italic flex-grow mt-2">
                            &quot;I build design systems for companies with 5-20 product teams. A good design system saves 100s of hours/month in duplicate design work. Companies pay $60K+ because the ROI is immediate.&quot;
                        </blockquote>
                    </div>

                    {/* David */}
                    <div className="bg-white border text-base border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col h-full">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 !m-0">David</h3>
                                <p className="text-purple-600 font-medium !mt-1 !mb-0 text-sm">Fractional Head of UX (11 Yrs)</p>
                            </div>
                            <div className="bg-purple-50 px-3 py-1 rounded-full text-purple-700 font-mono text-sm font-bold border border-purple-100">$18K/mo</div>
                        </div>
                        <ul className="text-sm text-slate-600 space-y-2 mb-4 !p-0 list-none">
                            <li className="flex items-center gap-2"><Users className="w-4 h-4 text-slate-400 shrink-0" /> Focus: Fractional Leadership</li>
                            <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-slate-400 shrink-0" /> Workload: ~70 hours/mo (2 clients)</li>
                            <li className="flex items-center gap-2"><LineChart className="w-4 h-4 text-slate-400 shrink-0" /> Income: $432K/yr</li>
                        </ul>
                        <blockquote className="border-l-4 border-purple-400 pl-4 text-sm text-slate-700 italic flex-grow mt-2">
                            &quot;Companies can&apos;t afford a $250K/year full-time Head of UX, but $18K/month gets them 70% of the value at 40% of the cost. I run strategy, manage junior designers, and dictate the roadmap.&quot;
                        </blockquote>
                    </div>
                </div>
            </div>

            <article className="prose prose-lg prose-slate max-w-none">
                <hr className="my-12 border-slate-200" />
                <h2>Common UX Designer Pricing Mistakes</h2>

                <h3>1. Underpricing Research</h3>
                <p>Research is 40-50% of the UX workflow but is often given away for free. Don&apos;t say &quot;$5,000 for wireframes.&quot; Say &quot;$3,000 for qualitative user research, and $5,000 for the resulting information architecture and wireframing.&quot; Break it out.</p>

                <h3>2. Working Without Rigid UX Contracts</h3>
                <p>UX contracts must specify the exact amount of qualitative research (e.g., &quot;8 moderated user interviews&quot;), the revision limit (e.g., &quot;2 iteration rounds based on usability testing&quot;), and the specific exclusions (&quot;High-fidelity visual UI design is not included&quot;). Want a template? Grab our <Link href="/blog/freelance-contract-template">free freelance contract template</Link>.</p>

                <hr className="my-12 border-slate-200" />
            </article>

            <GetPaidKitPromo />

            <article className="prose prose-lg prose-slate max-w-none">
                <hr className="my-12 border-slate-200" />

                <h2>UX Designer Rate FAQ</h2>
                <Accordion type="single" collapsible className="w-full my-8">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-left font-bold text-slate-900 data-[state=open]:text-sky-600">How much should I charge for UX design?</AccordionTrigger>
                        <AccordionContent className="text-base text-slate-600">
                            Junior UX designers charge $60-90/hour. Mid-level UX designers charge $90-130/hour. Senior UX designers charge $130-180/hour. Specialists charge $150-200/hour. For flat projects, expect $10,000-$50,000 depending on the scope of research and complexity.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-left font-bold text-slate-900 data-[state=open]:text-sky-600">Do UX designers charge more than UI designers?</AccordionTrigger>
                        <AccordionContent className="text-base text-slate-600">
                            Generally, yes. UX designers typically charge 20-40% more than strict UI designers because UX directly handles behavioral research, user testing, and product strategy, whereas UI focuses primarily on visual design and aesthetic execution. UX: $90-180/hour. UI: $70-130/hour.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-left font-bold text-slate-900 data-[state=open]:text-sky-600">What should I charge for wireframes?</AccordionTrigger>
                        <AccordionContent className="text-base text-slate-600">
                            Wireframe pricing averages $100-200 per screen ($1,000-$4,000 for a 20-screen flow). However, wireframes should almost never be priced in a vacuum; they should be bundled into a larger UX project that includes the user research that informed those wireframes.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger className="text-left font-bold text-slate-900 data-[state=open]:text-sky-600">Should I charge hourly or per project for UX work?</AccordionTrigger>
                        <AccordionContent className="text-base text-slate-600">
                            Charge per project for defined scopes (checkout flow redesign, interactive prototypes, massive research studies). Use hourly billing for ongoing dev team support or inherently unpredictable audits. Project pricing rewards your efficiency.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-5">
                        <AccordionTrigger className="text-left font-bold text-slate-900 data-[state=open]:text-sky-600">How do I price mobile app UX vs web UX?</AccordionTrigger>
                        <AccordionContent className="text-base text-slate-600">
                            Mobile apps frequently cost 30-50% more to design than web applications due to strict platform constraints (iOS HIG + Material Design), restrictive screen real estate, and rigorous app store onboarding mandates.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>

                <h2 className="text-2xl font-bold mt-12 mb-6 text-slate-900">Related Pricing Guides</h2>
                <div className="grid md:grid-cols-2 gap-4 not-prose">
                    <Link href="/blog/web-developer-rates" className="group p-4 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50 transition-all flex items-center justify-between">
                        <div>
                            <span className="text-xs font-bold text-sky-600 mb-1 block uppercase tracking-wider">Engineering</span>
                            <strong className="text-slate-900 group-hover:text-sky-900 block">Web Developer Rates 2026</strong>
                        </div>
                        <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-sky-500 transition-colors" />
                    </Link>
                    <Link href="/blog/graphic-design-rates" className="group p-4 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 transition-all flex items-center justify-between">
                        <div>
                            <span className="text-xs font-bold text-emerald-600 mb-1 block uppercase tracking-wider">Design</span>
                            <strong className="text-slate-900 group-hover:text-emerald-900 block">Graphic Design Rates 2026</strong>
                        </div>
                        <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-500 transition-colors" />
                    </Link>
                    <Link href="/blog/copywriter-rates" className="group p-4 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 transition-all flex items-center justify-between">
                        <div>
                            <span className="text-xs font-bold text-indigo-600 mb-1 block uppercase tracking-wider">Writing</span>
                            <strong className="text-slate-900 group-hover:text-indigo-900 block">Copywriter Rates 2026</strong>
                        </div>
                        <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                    </Link>
                    <Link href="/blog/video-editing-rates" className="group p-4 rounded-xl border border-slate-200 hover:border-purple-300 hover:bg-purple-50 transition-all flex items-center justify-between">
                        <div>
                            <span className="text-xs font-bold text-purple-600 mb-1 block uppercase tracking-wider">Media</span>
                            <strong className="text-slate-900 group-hover:text-purple-900 block">Video Editing Rates 2026</strong>
                        </div>
                        <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-purple-500 transition-colors" />
                    </Link>
                </div>

            </article>

            {/* TRIPLE SCHEMA INJECTION */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Article",
                        "headline": "UX Designer Rates 2026: What to Charge (Complete Pricing Guide)",
                        "description": "UX designer rates range from $60-200/hour in 2026. Learn what to charge for user research, wireframes, prototypes, and usability testing.",
                        "author": {
                            "@type": "Person",
                            "name": "SideStackers"
                        },
                        "publisher": {
                            "@type": "Organization",
                            "name": "SideStackers",
                            "logo": {
                                "@type": "ImageObject",
                                "url": "https://www.sidestackers.com/sidestackers.png"
                            }
                        },
                        "image": ["https://www.sidestackers.com/blog/ux-designer-rates/opengraph-image"], "datePublished": "2026-03-31",
                        "dateModified": "2026-03-31"
                    })
                }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": [
                            {
                                "@type": "Question",
                                "name": "How much should I charge for UX design?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Junior UX designers charge $60-90/hour. Mid-level UX designers charge $90-130/hour. Senior UX designers charge $130-180/hour. Specialists charge $150-200/hour. For flat projects, expect $10,000-$50,000 depending on the scope of research and complexity."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Do UX designers charge more than UI designers?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Generally, yes. UX designers typically charge 20-40% more than strict UI designers because UX directly handles behavioral research, user testing, and product strategy, whereas UI focuses primarily on visual design and aesthetic execution."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "What should I charge for wireframes?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Wireframe pricing averages $100-200 per screen ($1,000-$4,000 for a 20-screen flow). However, wireframes should almost never be priced in a vacuum; they should be bundled into a larger UX project that includes the user research that informed those wireframes."
                                }
                            }
                        ]
                    })
                }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "HowTo",
                        "name": "How to Calculate Your UX Designer Rate",
                        "description": "A 4-step formula to calculate your minimum required hourly rate based on revenue targets and billable capacity.",
                        "step": [
                            {
                                "@type": "HowToStep",
                                "name": "Determine Income Goal",
                                "text": "Set a targeted pre-tax annual income goal."
                            },
                            {
                                "@type": "HowToStep",
                                "name": "Add Business Expenses & Taxes",
                                "text": "Calculate software (Figma), hardware, and expected self-employment taxes (30%)."
                            },
                            {
                                "@type": "HowToStep",
                                "name": "Calculate Billable Hours",
                                "text": "Take your max weekly billable hours (usually 25) and multiply by weeks worked."
                            },
                            {
                                "@type": "HowToStep",
                                "name": "Compute Minimum Hourly",
                                "text": "Divide your total required gross revenue by your total billable hours to find your baseline hourly rate."
                            }
                        ]
                    })
                }}
            />
        </PostShell>
    );
}
