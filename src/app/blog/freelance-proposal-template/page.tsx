import { postMetadata } from '@/lib/blog';
import { PostShell } from '@/components/blog/post-shell';
import Link from 'next/link';
import { GetPaidKitPromo } from '@/components/LeadMagnet/GetPaidKitPromo';
import { ArrowRight, Check, X, Target, MessageSquare, ListChecks, Clock, DollarSign, Award, ShieldCheck, ArrowRightCircle, Palette, Code, Pen, Video, BarChart3, Users, HelpCircle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const metadata = postMetadata('freelance-proposal-template');

const proposalSections = [
    {
        num: 1, title: "Opening: Show You Listened", icon: MessageSquare,
        why: "Uses their name, references specific conversation details, shows understanding of their challenge, and creates curiosity about the solution.",
        bad: "Dear Hiring Manager,\n\nI am a professional graphic designer with 5 years of experience.\nI have worked with many clients and delivered quality work on time.",
        good: "Hi Sarah,\n\nThanks for sharing your vision for the rebrand—I love that you want to attract premium clients while keeping the approachable vibe that made you successful.\n\nThe challenge of \"looking more professional without losing personality\" is exactly what I solved for [similar client]. Let me show you how we can do the same for your brand."
    },
    {
        num: 2, title: "Understanding Their Challenge", icon: Target,
        why: "Shows you listened (they feel heard), frames the problem in their words (builds trust), quantifies the cost (creates urgency), and asks for confirmation (collaborative, not presumptuous).",
        bad: "I understand you need a new website.\n\nI can make you a great one.",
        good: "CURRENT SITUATION\nYou currently get leads through referrals, which is great for quality but unpredictable for growth. Your current website is 4 years old and doesn't reflect the premium positioning you're moving toward.\n\nTHE PROBLEM\nProspects can't tell from your site that you work with $5M+ companies. They're comparing you to $500 Fiverr designers.\n\nTHE GOAL\nYou need a website that pre-qualifies leads and positions you as the premium option, so prospects arrive ready to pay $8K+.\n\nCONFIRMATION\nDid I capture that correctly?"
    },
    {
        num: 3, title: "Your Approach & Solution", icon: ListChecks,
        why: "Demonstrates strategic thinking (not just execution), provides clear phases so they know what to expect, tailors reasoning to their specific situation, and includes social proof from a similar client.",
        bad: "I will design your website using best practices.\nIt will look great and be mobile-friendly.",
        good: "HIGH-LEVEL STRATEGY\nMy approach is to position you as the \"premium automation partner\" through authority-driven messaging that speaks directly to $10M+ e-commerce brands.\n\nPROCESS OVERVIEW\nPhase 1: Strategy & Research (Week 1)\n- Competitor analysis of 5 top agencies\n- Interview with you and 2 past clients\n\nPhase 2: Homepage & Service Pages (Weeks 2-3)\n- Homepage copy (1,200 words)\n- 3 service pages (800 words each)\n\nPhase 3: Case Studies & Polish (Week 4)\n- 2 case studies (1,000 words each)\n- Final revisions + SEO optimization"
    },
    {
        num: 4, title: "Deliverables (Be Specific)", icon: ListChecks,
        why: "Checkboxes make it scannable, formats specified prevent confusion, 'Not included' prevents scope creep, and revision limits are clear upfront.",
        bad: "I will design a professional logo for your brand.",
        good: "WHAT YOU'LL RECEIVE\n\n☐ Primary Logo Design\n  - 3 initial concepts, 2 revision rounds\n  - Vector (AI, EPS, SVG) and raster (PNG, JPG)\n  - Full-color, black, white, reversed versions\n\n☐ Brand Style Guide (12-page PDF)\n  - Color palette with HEX/RGB/CMYK codes\n  - Typography system with usage guidelines\n\nWHAT'S NOT INCLUDED:\n✗ Website design or development\n✗ Marketing collateral (brochures, flyers)\n✗ Printing services\n\nREVISIONS: 2 rounds for logo, 1 for other items.\nAdditional revisions: $200/round."
    },
    {
        num: 5, title: "Timeline & Process", icon: Clock,
        why: "Specific dates (not vague '4-6 weeks'), clear milestones showing what to expect when, client responsibilities stated upfront, and a flexibility clause protecting you from client delays.",
        bad: "The project will take approximately 4-6 weeks.",
        good: "PROJECT TIMELINE\nStart Date: March 15, 2026 (upon deposit)\nEnd Date: April 26, 2026 | Total: 6 weeks\n\nWeek 1-2: Design & Content Structure\n- Sitemap, wireframes, homepage mockup\n- Deliverable: Full design mockup in Figma\n\nWeek 3-4: Development\n- Homepage + internal pages build\n- Deliverable: Staging site for review\n\nWeek 5-6: Launch & Training\n- Testing, DNS config, 1hr training session\n- Deliverable: Live site + training recording\n\nYOUR RESPONSIBILITIES:\n• Provide all content by March 22\n• Respond to approvals within 3 business days\n\nDelays in feedback extend the timeline accordingly."
    },
    {
        num: 6, title: "Investment & Payment (3 Tiers)", icon: DollarSign,
        why: "Gives clients control (not take-it-or-leave-it), middle option looks like best value (most choose it), high tier makes middle seem reasonable, and average sale price increases vs a single price.",
        bad: "Total cost: $3,000.\n\nPayment due upon completion.",
        good: "ESSENTIAL PACKAGE — $2,400\n• Homepage + about page + 1 service page\n• 2 revision rounds | 3-week timeline\nBest For: Startups validating messaging\n\nRECOMMENDED PACKAGE ⭐ — $4,200\nEverything in Essential, plus:\n• 2 additional service pages\n• Email welcome sequence (3 emails)\n• SEO keyword optimization\nBest For: Established businesses\n\nPREMIUM PACKAGE — $7,500\nEverything in Recommended, plus:\n• 2 fully written case studies\n• 10 blog post outlines\n• Unlimited revisions for 30 days\nBest For: Companies with launch deadlines\n\nPAYMENT: 50% deposit | 30% midpoint | 20% final"
    },
    {
        num: 7, title: "Why Me (Social Proof)", icon: Award,
        why: "Specific numbers (200+ videos, 100K subs), recognizable name-drops build credibility, clear differentiation from competitors, measurable results (52% increase), and testimonials quote specific benefits.",
        bad: "I have 10 years of experience and have worked with 500 clients.\nI deliver quality work on time.",
        good: "RELEVANT EXPERIENCE\nI've edited 200+ YouTube videos for tech channels with 100K-1M subscribers.\n\nRESULTS\n• TechDaily: View duration increased 52% in 30 days\n• GadgetFlow: CTR increased from 4.2% to 7.8%\n• ReviewHub: First video to hit 100K views in 48 hours\n\nTESTIMONIAL\n\"My watch time went up 40% in the first month. Insane ROI.\"\n— Jake Morrison, TechDaily (450K subscribers)"
    },
    {
        num: 8, title: "Next Steps (Make It Easy)", icon: ArrowRightCircle,
        why: "Clear single action (just reply 'yes'), specific next steps so they know what happens, removes friction (no complicated process), scarcity creates urgency (holding date), and friendly close (excitement, not pressure).",
        bad: "Let me know if you're interested.\nI look forward to hearing from you.",
        good: "If you'd like to move forward:\n\n1. Reply \"Yes, let's do the Recommended Package\"\n2. I'll send the contract and invoice ($2,100 deposit)\n3. Once deposit clears, I'll send the questionnaire\n4. We kick off March 15 with our strategy call\n\nQuestions? Just reply or grab a 15-min call: [calendly link]\n\nI'm holding March 15 for you until March 8, after which I'll need to open the slot to other projects.\n\nLooking forward to helping you land those $8K+ clients!"
    },
];

const mistakes = [
    { title: "Generic Opening", bad: "\"Dear Hiring Manager, I am interested in your project.\"", good: "\"Hi Sarah, thanks for sharing your vision for attracting premium clients while keeping your approachable vibe—I love that balance.\"", fix: "Reference specific details from your conversation. Show you listened." },
    { title: "Leading With Your Experience", bad: "\"I have 10 years of experience and have worked with 500 clients...\"", good: "\"The challenge you're facing—looking professional without losing personality—is exactly what I solved for [similar client]. Here's how...\"", fix: "Start with their problem, not your resume." },
    { title: "Vague Deliverables", bad: "\"I will design a professional logo for your brand.\"", good: "\"☐ Primary Logo Design — 3 concepts, 2 revision rounds, Vector + Raster formats, Full-color + black + white + reversed versions\"", fix: "Be painfully specific. What exactly do they get?" },
    { title: "Single Price Point", bad: "\"Total cost: $3,000\"", good: "\"Essential: $2,000 (core) | Recommended: $3,000 (core + extras) ⭐ | Premium: $5,000 (comprehensive)\"", fix: "Three tiers give options and increase average sale." },
    { title: "No Social Proof", bad: "No testimonials, no past results, just \"I'm experienced.\"", good: "\"Recent Results: Client A — 45% increase in conversions in 30 days. Testimonial: 'Revenue up 40% since the rebrand. Worth every penny.' — John Smith, CEO\"", fix: "Show proof, don't just claim expertise." },
];

const industryTips = [
    { title: "For Graphic Designers", icon: Palette, focus: ["Visual brand strategy (not just \"design a logo\")", "Brand application examples (cards, social, etc.)", "Revision rounds (critical for design)", "File formats (specify everything)", "Print vs digital considerations"], unique: ["Brand mood board or inspiration", "Competitive visual analysis", "Style direction options"] },
    { title: "For Web Developers", icon: Code, focus: ["Technical specifications (platforms, browsers)", "Responsive design across devices", "Content population (who does it?)", "Hosting and domain (who handles?)", "Ongoing maintenance (included or separate?)"], unique: ["Site architecture/sitemap", "Technology stack explanation", "Performance benchmarks", "SEO technical setup"] },
    { title: "For Copywriters", icon: Pen, focus: ["Word counts (be specific)", "Tone and voice guidelines", "SEO keyword integration", "Revision process (structural vs copy tweaks)", "Usage rights (where can they use it?)"], unique: ["Content strategy overview", "Competitor messaging analysis", "SEO keyword research (if included)", "Content calendar (for ongoing work)"] },
    { title: "For Video Editors", icon: Video, focus: ["Raw footage requirements", "Editing style (fast-cut, cinematic, etc.)", "Revisions (major vs minor)", "Music licensing (who provides?)", "Delivery formats and resolutions"], unique: ["Editing style references", "Turnaround per video", "Storage duration (raw footage)", "Rush delivery options"] },
];

const pricingFormula = {
    formula: "(Hours Estimated × Hourly Rate) × 1.5 = Base Price",
    tiers: [
        { name: "Essential", multiplier: "Base × 0.7", desc: "simplified scope" },
        { name: "Recommended", multiplier: "Base × 1.0", desc: "full scope" },
        { name: "Premium", multiplier: "Base × 1.5", desc: "expanded scope" },
    ],
    example: { hours: 30, rate: 75, base: 3375, essential: 2400, recommended: 3400, premium: 5000 }
};

const proposalStats = [
    { label: "Target Close Rate", value: "60%+" },
    { label: "Typical Proposal Value", value: "$2K-8K" },
    { label: "Decision Window", value: "3-7 days" },
    { label: "Middle Tier Wins", value: "60-70%" },
];

export default function FreelanceProposalTemplatePost() {
    return (
        <PostShell title="Freelance Proposal Template (Win More Clients in 2026)" description="Download our free freelance proposal template and learn how to write proposals that close 60%+ of leads. Includes winning examples, pricing strategies, and objection-handling techniques." category="Freelance Guides" readTime="30 min read" updatedAt="2026-03-15">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", "headline": "Freelance Proposal Template (Win More Clients in 2026)", "datePublished": "2026-03-15", "dateModified": "2026-03-15", "author": { "@type": "Organization", "name": "SideStackers" }, "publisher": { "@type": "Organization", "name": "SideStackers", "logo": { "@type": "ImageObject", "url": "https://www.sidestackers.com/sidestackers.png" } }, "image": ["https://www.sidestackers.com/blog/freelance-proposal-template/opengraph-image"] }) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                        { "@type": "Question", "name": "How long should a freelance proposal be?", "acceptedAnswer": { "@type": "Answer", "text": "1,500-2,500 words (3-5 pages) for most projects. Simple projects (logo, single webpage): 1,000-1,500 words. Medium projects (branding, 5-page site): 1,500-2,500 words. Complex projects (full rebrand, web app): 2,500-4,000 words. Long enough to address objections, short enough to read in 10 minutes." } },
                        { "@type": "Question", "name": "Should I send a PDF or email proposal?", "acceptedAnswer": { "@type": "Answer", "text": "Both work. Email is easy to read on mobile and feels personal—best for ongoing clients and simple projects. PDFs look professional and are easy to forward—best for new clients and large companies. Proposal software like PandaDoc ($20-50/mo) is trackable and looks amazing—best for serious freelancers. Use email for repeat clients, PandaDoc for new ones." } },
                        { "@type": "Question", "name": "How many pricing tiers should I offer?", "acceptedAnswer": { "@type": "Answer", "text": "Three tiers is optimal. One tier feels take-it-or-leave-it (lower close rate). Two tiers feels like an upsell. Three tiers creates the Goldilocks effect where the middle looks best. Four+ tiers causes decision paralysis. Pricing psychology shows 60-70% choose the middle tier, 20-25% choose low, and 10-15% choose high." } },
                        { "@type": "Question", "name": "Should I include a discount in my proposal?", "acceptedAnswer": { "@type": "Answer", "text": "Generally, no. Discounts devalue your work, train clients to negotiate, reduce profit margins, and make you look desperate. Exceptions: first-time client discount (for a testimonial), volume/retainer discount, referral discount, and quick-decision bonus. Better alternatives are adding value (bonus deliverables), offering payment plans, or charging a rush fee for urgency." } },
                        { "@type": "Question", "name": "What if they say it's too expensive?", "acceptedAnswer": { "@type": "Answer", "text": "You have four options: (1) Reduce scope—'I can bring it to $X by removing Y.' (2) Payment plan—'I can break it into 3 monthly payments of $X.' (3) Show ROI—'This $X investment will generate $Y in results. Even half that puts you ahead.' (4) Walk away gracefully. Never drop your price without also reducing scope. That trains clients to always negotiate." } },
                        { "@type": "Question", "name": "How do I handle multiple decision-makers?", "acceptedAnswer": { "@type": "Answer", "text": "Add a section to your proposal acknowledging all stakeholders. Include 3 options at different price points, an FAQ section anticipating their questions, and offer to present via Zoom. Set a firm decision deadline. Pro tip: ask during discovery who else is involved and try to get all stakeholders on the discovery call if possible." } },
                    ]
                })
            }} />

            <article className="prose prose-lg prose-slate max-w-none">
                <p>Most freelancers close maybe 15% of the proposals they send. The ones who master the structure below routinely close 60%+. The difference isn&apos;t skills—it&apos;s learning exactly what clients need to see before they say yes.</p>
                <p>A great freelance proposal isn&apos;t just a price quote. It&apos;s a sales document that proves you understand the problem, demonstrates you can solve it, and makes saying &quot;yes&quot; the obvious next step. The difference between a 15% close rate and a 60% close rate is often just following a proven structure.</p>
                <p>This guide gives you the exact proposal template, breaks down what makes proposals win or lose, and shows you real examples from successful freelancers. No guesswork—just a framework that converts. Once the client says yes, follow it with a solid <Link href="/blog/freelance-contract-template" className="text-sky-600 hover:underline">freelance contract</Link>, run your <Link href="/blog/client-onboarding-checklist" className="text-sky-600 hover:underline">client onboarding checklist</Link>, and send the deposit invoice with our <Link href="/invoice-generator" className="text-sky-600 hover:underline">free invoice generator</Link>.</p>

                {/* Quick Answer */}
                <div className="bg-sky-50 border-l-4 border-sky-500 p-6 my-8 rounded-r-lg">
                    <h2 className="!mt-0 !mb-4 text-sky-900 border-b-0 pb-0">Quick Answer: What Every Winning Proposal Needs</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <p className="!mt-0 !mb-2 font-bold text-sky-800">Essential elements (in order):</p>
                            <ol className="!mt-0 !mb-0 space-y-1 text-sky-800 text-sm">
                                <li><strong>Personalized opening</strong> — Shows you listened</li>
                                <li><strong>Problem summary</strong> — Prove you understand their pain</li>
                                <li><strong>Your solution</strong> — Specific approach, not vague promises</li>
                                <li><strong>Deliverables</strong> — Exactly what they get</li>
                                <li><strong>Timeline</strong> — When they get it</li>
                                <li><strong>Pricing</strong> — Clear options (3 tiers works best)</li>
                                <li><strong>Why you</strong> — Relevant experience, social proof</li>
                                <li><strong>Next steps</strong> — Make saying yes easy</li>
                            </ol>
                        </div>
                        <div>
                            <p className="!mt-0 !mb-2 font-bold text-sky-800">What kills proposals:</p>
                            <ul className="!mt-0 !mb-0 space-y-1 text-sky-800 text-sm">
                                <li className="flex items-start gap-2"><X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /> Generic &quot;Dear Client&quot; openings</li>
                                <li className="flex items-start gap-2"><X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /> Talking about yourself before their problem</li>
                                <li className="flex items-start gap-2"><X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /> Vague deliverables (&quot;quality work&quot;)</li>
                                <li className="flex items-start gap-2"><X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /> Single price (no options)</li>
                                <li className="flex items-start gap-2"><X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /> No testimonials or portfolio</li>
                                <li className="flex items-start gap-2"><X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /> Unclear next steps</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Benchmark stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-10">
                    {proposalStats.map((stat) => (
                        <div key={stat.label} className="bg-white border border-slate-200 rounded-xl p-4 text-center shadow-sm">
                            <p className="!m-0 text-3xl font-black text-violet-700">{stat.value}</p>
                            <p className="!m-0 text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>

                <figure className="my-10">
                    <img src="/images/proposal-structure-infographic.png" alt="The Winning Freelance Proposal Structure infographic showing 8 steps: Personalized Opening, Problem Summary, Your Solution, Deliverables, Timeline, 3-Tier Pricing, Social Proof, Next Steps" className="w-full max-w-2xl mx-auto rounded-xl border border-slate-200 shadow-sm" />
                    <figcaption className="text-center text-sm text-slate-500 mt-3">The 8-section structure behind 60%+ close rates.</figcaption>
                </figure>

                {/* 8 Proposal Sections */}
                <h2>The 8-Section Proposal Structure That Closes 60%+ of Leads</h2>
                <p className="mb-8">Here is the exact section-by-section breakdown found in winning proposals. Each includes a bad example showing what most freelancers do wrong, and a good example showing what closes deals.</p>

                <div className="space-y-8 my-8">
                    {proposalSections.map((sec) => {
                        const Icon = sec.icon;
                        return (
                            <div key={sec.num} className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="!m-0 text-xl font-bold text-slate-900">Section {sec.num}: {sec.title}</h3>
                                    </div>
                                </div>
                                <div className="grid md:grid-cols-2 gap-4 mb-4">
                                    <div className="border-l-4 border-red-400 rounded-r-lg bg-red-50 p-4">
                                        <p className="!m-0 text-xs font-bold text-red-700 uppercase mb-2">Bad Example</p>
                                        <pre className="!m-0 text-sm text-red-900 font-mono whitespace-pre-wrap bg-transparent p-0">{sec.bad}</pre>
                                    </div>
                                    <div className="border-l-4 border-emerald-400 rounded-r-lg bg-emerald-50 p-4">
                                        <p className="!m-0 text-xs font-bold text-emerald-700 uppercase mb-2">Good Example</p>
                                        <pre className="!m-0 text-sm text-emerald-900 font-mono whitespace-pre-wrap bg-transparent p-0">{sec.good}</pre>
                                    </div>
                                </div>
                                <p className="!m-0 text-sm text-slate-500 italic"><strong>Why the good version works: </strong>{sec.why}</p>
                            </div>
                        );
                    })}
                </div>

                <hr className="my-10 border-slate-200 border-t-2" />

                {/* Common Mistakes */}
                <h2>5 Common Proposal Mistakes (And How to Fix Them)</h2>
                <div className="space-y-6 my-8">
                    {mistakes.map((m) => (
                        <div key={m.title} className="p-6 rounded-xl border border-slate-200 bg-slate-50">
                            <h3 className="!mt-0 !mb-4 text-lg font-bold text-slate-900">{m.title}</h3>
                            <div className="grid md:grid-cols-2 gap-4 mb-3">
                                <div className="bg-white border-l-4 border-red-500 rounded-r-lg p-4 shadow-sm">
                                    <p className="!m-0 text-xs font-bold text-red-700 uppercase mb-1">The Mistake</p>
                                    <p className="!m-0 text-sm text-slate-600">{m.bad}</p>
                                </div>
                                <div className="bg-white border-l-4 border-emerald-500 rounded-r-lg p-4 shadow-sm">
                                    <p className="!m-0 text-xs font-bold text-emerald-700 uppercase mb-1">The Fix</p>
                                    <p className="!m-0 text-sm text-slate-900 font-medium">{m.good}</p>
                                </div>
                            </div>
                            <p className="!m-0 text-sm text-slate-500 italic"><strong>Why: </strong>{m.fix}</p>
                        </div>
                    ))}
                </div>

                {/* Industry-Specific Tips */}
                <h2>Proposal Templates by Industry</h2>
                <p>Every freelance field has unique proposal elements. Here&apos;s what to emphasize based on your specialty.</p>
                <div className="grid md:grid-cols-2 gap-6 my-8">
                    {industryTips.map((ind) => {
                        const Icon = ind.icon;
                        return (
                            <div key={ind.title} className="p-5 rounded-xl border border-slate-200 bg-white">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-lg bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="!m-0 text-lg font-bold text-slate-900">{ind.title}</h3>
                                </div>
                                <p className="!mt-0 !mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Focus on:</p>
                                <ul className="!mt-0 !mb-3 text-sm text-slate-600 space-y-1 list-disc pl-4">
                                    {ind.focus.map((f) => <li key={f}>{f}</li>)}
                                </ul>
                                <p className="!mt-0 !mb-2 text-xs font-bold text-violet-600 uppercase tracking-wider">Unique sections to add:</p>
                                <ul className="!mt-0 !mb-0 text-sm text-violet-700 space-y-1 list-disc pl-4">
                                    {ind.unique.map((u) => <li key={u}>{u}</li>)}
                                </ul>
                            </div>
                        );
                    })}
                </div>

                <hr className="my-10 border-slate-200 border-t-2" />

                {/* Pricing Formula */}
                <h2>How to Price Your Proposals</h2>

                <div className="bg-slate-900 rounded-2xl p-6 my-8">
                    <h3 className="!mt-0 text-white text-xl font-bold mb-4">The Pricing Formula</h3>
                    <div className="bg-slate-800 rounded-lg p-4 mb-6">
                        <pre className="!m-0 text-emerald-400 font-mono text-lg whitespace-pre-wrap bg-transparent p-0">{pricingFormula.formula}</pre>
                    </div>
                    <div className="grid md:grid-cols-3 gap-3 mb-6">
                        {pricingFormula.tiers.map((tier) => (
                            <div key={tier.name} className={`p-3 rounded-lg ${tier.name === "Recommended" ? "bg-violet-600 ring-2 ring-violet-400" : "bg-slate-800"}`}>
                                <p className="!m-0 text-sm font-bold text-white">{tier.name}</p>
                                <p className="!m-0 text-xs text-slate-300 font-mono">{tier.multiplier}</p>
                                <p className="!m-0 text-xs text-slate-400 mt-1">({tier.desc})</p>
                            </div>
                        ))}
                    </div>
                    <div className="bg-slate-800 rounded-lg p-4">
                        <p className="!m-0 text-sm font-bold text-slate-400 uppercase mb-2">Example: Web Designer</p>
                        <p className="!m-0 text-sm text-slate-300">30 hours × $75/hr × 1.5 = <strong className="text-white">$3,375 base</strong></p>
                        <div className="flex flex-wrap gap-3 mt-3">
                            <span className="text-xs bg-slate-700 text-slate-200 px-3 py-1 rounded-full">Essential: $2,400</span>
                            <span className="text-xs bg-violet-600 text-white px-3 py-1 rounded-full">Recommended: $3,400 ⭐</span>
                            <span className="text-xs bg-slate-700 text-slate-200 px-3 py-1 rounded-full">Premium: $5,000</span>
                        </div>
                    </div>
                </div>

                {/* Value-Based Pricing */}
                <h3>Value-Based Pricing (For Experienced Freelancers)</h3>
                <p>For experienced freelancers, charge based on value delivered, not hours worked.</p>
                <div className="bg-amber-50 border-l-4 border-amber-500 p-5 my-6 rounded-r-lg">
                    <p className="!mt-0 font-bold text-amber-900">Questions to determine value pricing:</p>
                    <ul className="!mb-2 text-sm text-amber-800 space-y-1">
                        <li>What&apos;s this worth to the client? (revenue increase, cost savings)</li>
                        <li>What would they pay an agency? (you can charge 50-70% of that)</li>
                        <li>What&apos;s the alternative cost? (hiring full-time, doing it themselves)</li>
                    </ul>
                    <p className="!mb-0 text-sm text-amber-800"><strong>Example:</strong> A rebrand that helps them charge 30% more. Current revenue: $500K/year → After rebrand: $650K. Value created: $150K/year. Your fee: $8,000 (5% of first-year value). This is why an $8,000 rebrand makes sense even though it&apos;s &quot;just a logo and website.&quot;</p>
                </div>

                <hr className="my-10 border-slate-200 border-t-2" />

                {/* When to Send / Follow Up */}
                <h2>When to Send Proposals & How to Follow Up</h2>

                <div className="grid md:grid-cols-2 gap-6 my-8">
                    <div className="bg-white p-5 rounded-xl border border-slate-200">
                        <h3 className="!mt-0 text-lg font-bold text-slate-900 flex items-center gap-2"><Clock className="w-5 h-5 text-violet-600" /> Send Within 24 Hours</h3>
                        <ul className="!mb-0 text-sm text-slate-600 space-y-1">
                            <li>They&apos;re still excited from the call</li>
                            <li>You&apos;re top of mind</li>
                            <li>Competitors haven&apos;t sent theirs yet</li>
                            <li>Shows you&apos;re organized and professional</li>
                        </ul>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-slate-200">
                        <h3 className="!mt-0 text-lg font-bold text-slate-900 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-violet-600" /> A Proven Process</h3>
                        <ol className="!mb-0 text-sm text-slate-600 space-y-1">
                            <li>Discovery call (30-45 minutes)</li>
                            <li>Send proposal same day or next morning</li>
                            <li>Follow up at day 3 if no response</li>
                            <li>Final follow-up at day 7</li>
                        </ol>
                    </div>
                </div>

                <h3>Follow-Up Email Templates</h3>
                <div className="grid md:grid-cols-2 gap-4 my-6">
                    <div className="bg-slate-900 rounded-lg p-4">
                        <p className="!m-0 text-xs font-bold text-violet-400 uppercase mb-2">Day 3 Follow-Up</p>
                        <pre className="!m-0 text-sm text-slate-300 font-mono whitespace-pre-wrap bg-transparent p-0">{`Subject: Checking in on [Project] proposal

Hi [Name],

Just wanted to check if you had questions about the proposal I sent on [day]. Happy to hop on a quick call if anything needs clarification.

I'm still holding [start date] for you through [deadline].

Let me know!
[Your Name]`}</pre>
                    </div>
                    <div className="bg-slate-900 rounded-lg p-4">
                        <p className="!m-0 text-xs font-bold text-amber-400 uppercase mb-2">Day 7 Final Follow-Up</p>
                        <pre className="!m-0 text-sm text-slate-300 font-mono whitespace-pre-wrap bg-transparent p-0">{`Subject: Last call for [Start Date]

Hi [Name],

Quick note—I need to release [start date] by end of day tomorrow to take on other projects.

If you'd still like to move forward, just reply "Yes, let's do this" and I'll get everything set up.

If timing isn't right, totally understand!

[Your Name]`}</pre>
                    </div>
                </div>

                {/* Proposal Tools */}
                <h2>Proposal Tools & Resources</h2>
                <div className="overflow-x-auto my-8">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b-2 border-slate-200">
                                <th className="text-left p-3 font-bold text-slate-900">Tool</th>
                                <th className="text-left p-3 font-bold text-slate-900">Price</th>
                                <th className="text-left p-3 font-bold text-slate-900">Best For</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors duration-200"><td className="p-3 font-medium">PandaDoc</td><td className="p-3">$19-49/mo</td><td className="p-3">Templates, e-signature, tracking</td></tr>
                            <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors duration-200"><td className="p-3 font-medium">Proposify</td><td className="p-3">$19-49/mo</td><td className="p-3">Beautiful templates, analytics</td></tr>
                            <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors duration-200"><td className="p-3 font-medium">Better Proposals</td><td className="p-3">$19/mo</td><td className="p-3">Simple, clean interface</td></tr>
                            <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors duration-200"><td className="p-3 font-medium">Qwilr</td><td className="p-3">$35/mo</td><td className="p-3">Web-based, interactive proposals</td></tr>
                            <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors duration-200"><td className="p-3 font-medium">Google Docs</td><td className="p-3">Free</td><td className="p-3">Basic but works</td></tr>
                            <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors duration-200"><td className="p-3 font-medium">Canva</td><td className="p-3">Free / $13/mo</td><td className="p-3">Design custom proposal PDFs</td></tr>
                        </tbody>
                    </table>
                </div>

                {/* What to track */}
                <h3>What to Track</h3>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 my-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <p className="!mt-0 !mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Analytics to Monitor</p>
                            <ul className="!mb-0 text-sm text-slate-600 space-y-1 list-disc pl-4">
                                <li>Open rate (did they view it?)</li>
                                <li>Time spent (PandaDoc shows this)</li>
                                <li>Which sections they read most</li>
                                <li>Close rate by package tier</li>
                            </ul>
                        </div>
                        <div>
                            <p className="!mt-0 !mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Questions to Answer</p>
                            <ul className="!mb-0 text-sm text-slate-600 space-y-1 list-disc pl-4">
                                <li>Which pricing tier wins most?</li>
                                <li>What&apos;s your average proposal value?</li>
                                <li>How long from send to close?</li>
                                <li>What&apos;s your overall close rate?</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Get Paid Kit CTA */}
                <div className="mt-16 mb-8">
                    <h2 className="text-center">Start Winning More Proposals Today</h2>
                    <p className="text-center text-slate-600 mb-6">A great proposal isn&apos;t just information—it&apos;s persuasion. It proves you understand the problem, demonstrates you can solve it, and makes saying &quot;yes&quot; easy.</p>
                    <GetPaidKitPromo />
                </div>

                {/* FAQ */}
                <h2 className="border-b border-slate-200 pb-4 mt-16">Freelance Proposal FAQ</h2>
                <div className="my-8 max-w-3xl mx-auto">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="faq-1" className="border-slate-200"><AccordionTrigger className="text-left text-lg font-bold hover:text-violet-600 transition-colors">How long should a freelance proposal be?</AccordionTrigger><AccordionContent className="text-slate-600 text-base leading-relaxed">1,500-2,500 words (3-5 pages) for most projects. Simple projects (logo, single webpage): 1,000-1,500 words. Medium projects (branding, 5-page site): 1,500-2,500 words. Complex projects (full rebrand, web app): 2,500-4,000 words. Rule of thumb: long enough to address common objections, short enough to read in 10 minutes.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-2" className="border-slate-200"><AccordionTrigger className="text-left text-lg font-bold hover:text-violet-600 transition-colors">Should I send a PDF or email proposal?</AccordionTrigger><AccordionContent className="text-slate-600 text-base leading-relaxed">Both work depending on the client. Email (text only) is easy to read on mobile and feels personal—best for ongoing clients and simple, quick projects. PDFs look professional and are easy to forward—best for new clients, complex projects, and large companies. Proposal software like PandaDoc ($20-50/mo) combines the best of both: trackable, e-signable, professional, and mobile-friendly. A good approach: text email for repeat clients, PandaDoc for new ones.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-3" className="border-slate-200"><AccordionTrigger className="text-left text-lg font-bold hover:text-violet-600 transition-colors">How many pricing tiers should I offer?</AccordionTrigger><AccordionContent className="text-slate-600 text-base leading-relaxed">Three tiers is optimal. One tier: take-it-or-leave-it (lower close rate). Two tiers: feels like an upsell, not genuine options. Three tiers: creates the Goldilocks effect where the middle option looks like the best value. Four or more tiers cause decision paralysis. Pricing psychology shows 60-70% of clients choose the middle tier, 20-25% choose the low tier, and 10-15% choose the high tier. Your average sale price increases compared to offering a single price.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-4" className="border-slate-200"><AccordionTrigger className="text-left text-lg font-bold hover:text-violet-600 transition-colors">Should I include a discount in my proposal?</AccordionTrigger><AccordionContent className="text-slate-600 text-base leading-relaxed">Generally, no. Discounts devalue your work, train clients to negotiate every time, reduce your profit margin, and can make you look desperate. Exceptions when discounts work: first-time client discount (to get a testimonial), volume/retainer discount, referral discount, or a quick-decision bonus (&quot;10% off if we start this week&quot;). Better alternatives: add value with bonus deliverables, offer a payment plan for the same price, or charge a rush fee for urgency.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-5" className="border-slate-200"><AccordionTrigger className="text-left text-lg font-bold hover:text-violet-600 transition-colors">What if they say &quot;it&apos;s too expensive&quot;?</AccordionTrigger><AccordionContent className="text-slate-600 text-base leading-relaxed">Four options: (1) Reduce scope — &quot;I can bring it down to $X by removing [deliverable Y]. Would that work?&quot; (2) Payment plan — &quot;I can break it into 3 monthly payments of $X instead of one lump sum.&quot; (3) Show ROI — &quot;This $X investment will [result that generates $Y]. Even achieving half that, you&apos;re still up $Z.&quot; (4) Walk away gracefully — &quot;I understand it&apos;s outside your budget. If circumstances change, feel free to reach back out.&quot; Never drop your price without also reducing scope. That trains clients to always negotiate.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-6" className="border-slate-200"><AccordionTrigger className="text-left text-lg font-bold hover:text-violet-600 transition-colors">How do I handle multiple decision-makers?</AccordionTrigger><AccordionContent className="text-slate-600 text-base leading-relaxed">Add a &quot;Decision-Making Process&quot; section to your proposal. Acknowledge all stakeholders by name, include 3 options at different price points, add an FAQ that anticipates their team&apos;s questions, and offer to present via Zoom if helpful. Set a firm decision deadline. Pro tip: during the discovery call, always ask who else is involved in the decision. If possible, get all stakeholders on the discovery call to eliminate back-and-forth telephone games.</AccordionContent></AccordionItem>
                    </Accordion>
                </div>

                {/* Related Resources */}
                <div className="mt-16 pt-8 border-t border-slate-200">
                    <h3 className="!mt-0 text-2xl font-bold mb-6">Related Tools & Resources</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                        <Link href="/blog/freelance-contract-template" className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-violet-500 hover:shadow-md transition-all duration-200 no-underline">
                            <h4 className="!m-0 text-slate-900 font-bold group-hover:text-violet-700 transition-colors">Freelance Contract Template</h4>
                            <p className="text-sm text-slate-500 mt-2 mb-0 line-clamp-2">Protect yourself from non-payment with a proven contract.</p>
                        </Link>
                        <Link href="/rates/graphic-designer" className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-violet-500 hover:shadow-md transition-all duration-200 no-underline">
                            <h4 className="!m-0 text-slate-900 font-bold group-hover:text-violet-700 transition-colors">Freelance Rate Calculator</h4>
                            <p className="text-sm text-slate-500 mt-2 mb-0 line-clamp-2">Calculate your exact hourly and project rates.</p>
                        </Link>
                        <a href="https://on.contra.com/hwtMcj" target="_blank" rel="noopener noreferrer" className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-violet-500 hover:shadow-md transition-all duration-200 no-underline">
                            <h4 className="!m-0 text-slate-900 font-bold group-hover:text-violet-700 transition-colors">Find Clients on Contra</h4>
                            <p className="text-sm text-slate-500 mt-2 mb-0 line-clamp-2">Commission-free freelance marketplace for professionals.</p>
                        </a>
                    </div>
                </div>
            </article>
        </PostShell>
    );
}
