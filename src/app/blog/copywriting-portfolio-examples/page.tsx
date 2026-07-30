import { postMetadata } from '@/lib/blog';
import { PostShell } from '@/components/blog/post-shell';
import Link from 'next/link';
import Image from 'next/image';
import { GetPaidKitPromo } from '@/components/LeadMagnet/GetPaidKitPromo';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
    PenTool, FileText, Users, ArrowRight, ShieldCheck, CheckCircle2,
    XCircle, TrendingUp, DollarSign, Lightbulb, Globe, Calendar,
    ExternalLink, AlertTriangle
} from 'lucide-react';

export const metadata = postMetadata('copywriting-portfolio-examples');

const LAST_CHECKED = '30 July 2026';

const portfolios = [
    {
        name: 'Emily Blackburn',
        url: 'https://www.emilyblackburn.com',
        niche: 'B2B and trade publications',
        platform: 'Journo Portfolio mapped to her own domain',
        well: 'Every sample links straight out to the published article, with the publication name and date attached — the most recent from November 2025. Click any one and read the real thing in its real home, the fastest trust signal a clips-based portfolio can offer.',
        gap: 'No pricing, no results, and no services page. It is a clips file, not a sales page, so a client has to email her to learn what working together looks like.',
    },
    {
        name: 'Melinda Barlow',
        url: 'https://melindabarlow.journoportfolio.com',
        niche: 'Health, tech, travel, arts',
        platform: 'Journo Portfolio subdomain (Melbourne, freelancing since 2009)',
        well: 'She publishes her actual rates on the page — $110 an hour plus GST and an $800 day rate for charities and not-for-profits. Almost nobody does this, and it pre-qualifies every enquiry she gets.',
        gap: 'The rates carry a note saying they were set in January 2024 and fixed for twelve months, so on the page today they read as stale. A live rate needs a live date.',
    },
    {
        name: 'Cyble Rizwan',
        url: 'https://cyblerizwan.journoportfolio.com',
        niche: 'SEO, blog, and email',
        platform: 'Free-tier Journo Portfolio (still carries the platform’s "Built with" badge)',
        well: 'The offer is broken into six named services, each tile linking to a different sample piece, so a visitor sorts themselves by need rather than scrolling a wall of links. The kind of one-pager a beginner can stand up in an afternoon.',
        gap: 'Two of those tiles point back to the same generic articles page, one sample opens as a raw Google Doc, and the page is set to nofollow. A clean starting point that shows its seams.',
    },
    {
        name: 'Samar Owais',
        url: 'https://samarowais.com',
        niche: 'SaaS and ecommerce email',
        platform: 'WordPress built with Elementor',
        well: 'Her social proof is specific and named — a testimonial from Joanna Wiebe of Copyhackers and a results quote from Workamajig’s marketing director about migrating thousands of paying users. Named sources beat anonymous praise every time.',
        gap: 'There are no writing samples anywhere on the site. For a senior specialist who sells strategy off referrals that is defensible, but it means you are hiring on reputation, not on reading her work.',
    },
    {
        name: 'Ryan Douglas — Austin Copywriting',
        url: 'https://austincopywriting.com',
        niche: 'Healthcare and technology',
        platform: 'One-page Carrd with the work parked on Notion',
        well: 'Samples and testimonials sit on two separate Notion pages, so a hiring manager jumps straight to whichever they need, and he commits in writing to replying within 48 hours.',
        gap: 'You leave the site entirely to see any work. The Carrd page sells; the Notion pages deliver — and if either link breaks, the portfolio is effectively empty.',
    },
    {
        name: 'Brooks Lockett',
        url: 'https://www.brookslockett.com',
        niche: 'B2B SaaS positioning and conversion copy',
        platform: 'Polished Webflow site with a public pricing page',
        well: 'The lead testimonial comes from Yesware’s VP of Marketing and carries hard numbers — Outlook trial starts up 106 percent month over month, homepage conversion lifting from 3.9 to 4.4 percent. Numbers attached to a named person at a real company are the gold standard for proof.',
        gap: 'The actual copy samples live in an external Figma deck, so nothing you can read sits on the site itself. Strong claims, one click removed from the evidence.',
    },
    {
        name: 'Cassidy Horton',
        url: 'https://www.cassidyhorton.com',
        niche: 'Personal finance',
        platform: 'Single long Squarespace page',
        well: 'She lists real starting prices — $700 for articles, $1,200 for sales copy — and organises her portfolio into collapsible topic sections with dozens of live links to Forbes Advisor, Finder, and Money Under 30. You verify her range and her rate in the same scroll.',
        gap: 'The footer still reads 2024 and many linked pieces are from 2022 and 2023, so a visitor cannot judge how current the work is without opening links.',
    },
    {
        name: 'Kelsey O’Halloran',
        url: 'https://www.kelseyohalloran.com',
        niche: 'Brand messaging and website copy',
        platform: 'Well-built Squarespace site',
        well: 'Every testimonial names the person and their company — for example Kirk Mastin of Mastin Labs — which lets a prospect check the source. Her own pages also demonstrate the calm, interview-led voice she is selling.',
        gap: 'The featured-work tiles on the homepage all link to the same portfolio page rather than to individual case studies, so you cannot deep-link to a single project or see one worked through end to end.',
    },
    {
        name: 'Clare Barry — Copy Clare',
        url: 'https://copyclare.com',
        niche: 'Creative and advertising',
        platform: 'One-line Squarespace site ("I write down ideas for money")',
        well: 'For a creative copywriter the homepage is the audition, and that single sentence plus a confident set of section links does the entire job of proving she can write. The clearest argument on this list that a starter portfolio does not need to be big.',
        gap: 'There is no page called portfolio or work. You choose between labels like "Film stuff" and "Other Stuff" and hope — charming from someone this senior, confusing from anyone who is not.',
    },
    {
        name: 'Dave Harland — The Word Man',
        url: 'https://www.thewordman.co.uk',
        niche: 'Tone of voice, humour, ad campaigns',
        platform: 'WordPress (Liverpool)',
        well: 'Each portfolio piece is its own case-study page rather than a thumbnail, and the footer carries a registered company number, a real address, ProCopywriters membership, and his insurer — the kind of detail that quietly separates a business from a hobby.',
        gap: 'The homepage surfaces only two recent pieces, so the depth of the work is real but hidden a click deep, and a scanning visitor might underrate him.',
    },
    {
        name: 'Rodney Moore',
        url: 'https://www.rodneyjmoore.com',
        niche: 'B2B healthcare ghostwriting',
        platform: 'Website builder',
        well: 'He lists a phone number and a street address next to testimonials attributed to named people at Finn Partners, NextGate, and HealthLeaders — unusually contactable for a portfolio, and it reads as confident.',
        gap: 'The copyright line still says 2024, so the freshness question hangs over an otherwise credible site. On a page whose whole job is trust, a stale year is a small leak worth fixing.',
    },
];

const comparison = [
    ['Emily Blackburn', 'B2B / trade pubs', 'Journo Portfolio + domain', 'Multi-page + case studies', 'Many, all linked out', 'No'],
    ['Melinda Barlow', 'Health, tech, travel', 'Journo Portfolio', 'Multi-page + case studies', 'Several linked', 'Yes'],
    ['Cyble Rizwan', 'SEO, blog, email', 'Journo Portfolio (free)', 'Free-tier one-pager', 'Six service links', 'No'],
    ['Samar Owais', 'SaaS / ecommerce email', 'WordPress', 'Free-tier one-pager', 'None', 'No'],
    ['Austin Copywriting', 'Healthcare / tech', 'Carrd + Notion', 'Free-tier one-pager', 'On external Notion', 'No'],
    ['Brooks Lockett', 'B2B SaaS positioning', 'Webflow', 'Full site + pricing', 'In external Figma', 'Yes'],
    ['Cassidy Horton', 'Personal finance', 'Squarespace', 'Full site + pricing', 'Dozens linked', 'Yes'],
    ['Kelsey O’Halloran', 'Brand messaging', 'Squarespace', 'Multi-page + case studies', 'Featured work grid', 'No'],
    ['Copy Clare', 'Creative / advertising', 'Squarespace', 'Free-tier one-pager', 'Behind section links', 'No'],
    ['The Word Man', 'Tone of voice / ads', 'WordPress', 'Multi-page + case studies', 'Case-study pages', 'No'],
    ['Rodney Moore', 'B2B healthcare', 'Website builder', 'Multi-page + case studies', 'Portfolio page', 'No'],
];

const essentials = [
    { title: 'A clear niche or angle', detail: 'The strongest portfolios above name who they serve in the first line. Cassidy Horton says personal finance; Brooks Lockett says B2B SaaS. A specific angle helps the right client feel found.' },
    { title: 'Samples the reader can actually open', detail: 'Emily Blackburn links every clip to its live published home. That habit does more for trust than any amount of design, because the reader verifies the work in one click.' },
    { title: 'Named social proof', detail: 'A testimonial from Joanna Wiebe of Copyhackers, as on Samar Owais’s site, beats ten anonymous quotes. The name is what makes it checkable, and checkable is what makes it persuasive.' },
    { title: 'Results where you have them', detail: 'If a client saw a real lift, show it the way Brooks Lockett shows the Yesware numbers. No metrics yet? A short before-and-after or a note on what you would measure is honest and still useful.' },
    { title: 'An obvious next step', detail: 'Every good page here points at one action: book a call, send an email, see the rates. Ryan Douglas even promises a 48-hour reply. Make that action the loudest thing on the page.' },
    { title: 'Contact details that work', detail: 'Rodney Moore lists a phone number and address. You need not go that far, but a live email or form that actually sends is the minimum, and it is worth testing yours now and then.' },
    { title: 'A recent date somewhere', detail: 'Several portfolios above are hurt by a 2024 footer or an expired rate. A dated recent piece, or simply refreshing the year, tells a visitor the work is current without you saying a word.' },
];

const faqs = [
    { q: 'What is a copywriting portfolio?', a: 'A copywriting portfolio is a collection of your best writing samples, usually on a web page, that shows potential clients what you can do. Good ones pair each sample with the client or brand, the type of project, and, where possible, the result the copy achieved.' },
    { q: 'How many samples should a copywriting portfolio have?', a: 'Five to eight strong, varied samples is plenty for most copywriters. Quality beats volume, so a curated handful that shows range across formats or niches works better than a long list that makes a reader dig for your best work.' },
    { q: 'What should an entry level copywriter portfolio include?', a: 'A clear niche, two or three samples including spec work, and one obvious way to get in touch. The free one-pagers in this post, from Cyble Rizwan, Austin Copywriting, and Copy Clare, show exactly how much you can do with very little, so start there.' },
    { q: 'Do copywriters need a website for their portfolio?', a: 'Not strictly, but it helps. A simple site signals professionalism, houses your work in one place, and gives clients an easy way to find and screen you. A free Notion page or Carrd one-pager counts as a website for this purpose.' },
    { q: 'Can you make a copywriting portfolio as a PDF?', a: 'Yes, and a PDF is handy for pitching by email or attaching to an application. The downside is that links can rot and it is harder to update, so many copywriters keep a live page as the main version and export a PDF when a client asks.' },
    { q: 'How do you create a copywriting portfolio with no clients?', a: 'Write spec pieces for brands you admire, rewrite weak copy you find online with a short note on your changes, or do a small volunteer project for a charity or local business. Label spec work honestly, and two or three samples is enough to start pitching.' },
    { q: 'What platform is best for a copywriting portfolio?', a: 'It depends on budget and stage. Beginners do well on free tools like Notion, Carrd, or Journo Portfolio, while established writers in this post use Squarespace, WordPress, and Webflow for more control. Start free and upgrade once the work justifies it.' },
    { q: 'Should a copywriting portfolio show pricing?', a: 'It is a real choice with trade-offs. Melinda Barlow and Cassidy Horton publish rates, which pre-qualifies enquiries and saves everyone time. Others leave pricing off to keep room to quote per project. Showing it filters harder; hiding it keeps you flexible.' },
    { q: 'How is a copywriting portfolio different from a writing portfolio?', a: 'A writing portfolio can include any writing, such as articles, essays, or journalism. A copywriting portfolio focuses on persuasive commercial work, like website copy, emails, ads, and landing pages, and ideally shows the business result the words were written to achieve.' },
];

export default function CopywritingPortfolioExamplesPost() {
    return (
        <PostShell
            title="Copywriter Portfolio Examples: 11 Real Ones, Broken Down"
            description="Eleven real, live copywriter portfolio examples, each linked and last checked July 2026. See the platform, what each does well, and what it gets wrong."
            category="Copywriting"
            readTime="13 min read"
            updatedAt="2026-07-30"
            slug="copywriting-portfolio-examples"
        >
            {/* ARTICLE SCHEMA */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Article",
                    "headline": "Copywriter Portfolio Examples: 11 Real Ones, Broken Down",
                    "description": "Eleven real, live copywriter portfolio examples, each linked and last checked July 2026. See the platform, what each does well, and what it gets wrong.",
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
                    "image": ["https://www.sidestackers.com/blog/copywriting-portfolio-examples/opengraph-image"],
                    "datePublished": "2026-04-05",
                    "dateModified": "2026-07-30"
                })
            }} />
            {/* FAQ SCHEMA */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": faqs.map((f) => ({
                        "@type": "Question",
                        "name": f.q,
                        "acceptedAnswer": { "@type": "Answer", "text": f.a }
                    }))
                })
            }} />

            <article className="prose prose-lg prose-slate max-w-none">
                <p className="lead text-xl text-slate-600">
                    Here are 11 copywriter portfolio examples that were live when this was written. Every one is linked, built by a real person, and checked on the date below. For each, you get the platform it runs on, one thing it does well that you can verify by clicking, and one thing it does not do.
                </p>

                {/* LAST CHECKED / TRUST NOTE */}
                <div className="bg-emerald-50 border-l-4 border-emerald-500 p-5 my-8 rounded-r-xl shadow-sm flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
                    <p className="text-sm text-emerald-900 !m-0">
                        <strong>Last checked: {LAST_CHECKED}.</strong> Every portfolio below is live and linked. If one has gone dark since, tell us and we will pull it.
                    </p>
                </div>

                <p className="text-sm text-slate-500">
                    <strong>Related:</strong>{' '}
                    <Link href="/blog/copywriter-rates" className="text-sky-600">Copywriter Rates 2026 →</Link> |{' '}
                    <Link href="/blog/freelance-proposal-template" className="text-sky-600">Freelance Proposal Template →</Link> |{' '}
                    <Link href="/rates/copywriter" className="text-sky-600">Copywriter Rate Calculator →</Link> |{' '}
                    <Link href="/blog/website-copywriting-examples" className="text-sky-600">Website Copywriting Examples →</Link>
                </p>

                {/* HOW THESE WERE PICKED */}
                <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl my-10 shadow-lg">
                    <h2 className="!mt-0 text-white font-bold text-2xl flex items-center gap-3">
                        <ShieldCheck className="w-7 h-7 text-emerald-400" />
                        How these were picked
                    </h2>
                    <p className="text-slate-300 !mb-0">
                        The list started from the public example galleries at Journo Portfolio and Copyfolio, followed by roundups from Site Builder Report and the r/copywriting threads, with every link opened by hand. Anything that had gone dead, been sold off, or turned into a different business was cut — and two of those are shown further down so you can see why that check matters. The set is a deliberate mix: some are free one-page sites a beginner could copy this afternoon, some are full sites with published pricing. That spread is the point, because a starter portfolio and a veteran&apos;s portfolio are answering the same brief at different budgets.
                    </p>
                </div>

                <hr className="my-12 border-slate-200" />

                {/* ═══ THE 11 PORTFOLIOS ═══ */}
                <h2>The 11 portfolios</h2>

                {portfolios.map((p, i) => (
                    <div key={p.name} className="bg-white border border-slate-200 rounded-2xl p-6 my-6 shadow-sm hover:shadow-md transition-all">
                        <div className="flex items-center gap-4 border-b border-slate-100 pb-4 mb-4">
                            <div className="w-12 h-12 bg-sky-100 text-sky-700 rounded-full flex items-center justify-center font-bold text-xl shrink-0">{i + 1}</div>
                            <div className="flex-grow">
                                <h3 className="!m-0 text-slate-900 font-bold text-lg">
                                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-slate-900 hover:text-sky-600 no-underline inline-flex items-center gap-1">
                                        {p.name} <ExternalLink className="w-4 h-4 text-slate-400" />
                                    </a>
                                </h3>
                                <p className="!m-0 text-sm text-slate-500">{p.niche} · <span className="text-slate-600">{p.platform}</span></p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <p className="text-sm !my-0 flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-1 text-emerald-500 shrink-0" /> <span><strong className="text-emerald-700">What it does well:</strong> {p.well}</span></p>
                            <p className="text-sm !my-0 flex items-start gap-2"><XCircle className="w-4 h-4 mt-1 text-red-400 shrink-0" /> <span><strong className="text-red-600">What it does not do:</strong> {p.gap}</span></p>
                        </div>
                    </div>
                ))}

                <hr className="my-12 border-slate-200" />

                {/* ═══ COMPARISON TABLE ═══ */}
                <h2>Portfolio comparison table</h2>
                <div className="overflow-x-auto my-8 border border-slate-200 rounded-xl">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-900 text-white">
                            <tr>
                                <th className="p-3 text-left font-bold">Portfolio</th>
                                <th className="p-3 text-left font-bold">Niche</th>
                                <th className="p-3 text-left font-bold">Platform</th>
                                <th className="p-3 text-left font-bold">Maturity</th>
                                <th className="p-3 text-left font-bold">Samples shown</th>
                                <th className="p-3 text-left font-bold">Pricing shown</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 bg-white">
                            {comparison.map((row) => (
                                <tr key={row[0]} className="hover:bg-slate-50">
                                    <td className="p-3 font-semibold text-slate-900">{row[0]}</td>
                                    <td className="p-3">{row[1]}</td>
                                    <td className="p-3">{row[2]}</td>
                                    <td className="p-3">{row[3]}</td>
                                    <td className="p-3">{row[4]}</td>
                                    <td className={`p-3 font-bold ${row[5] === 'Yes' ? 'text-emerald-600' : 'text-slate-400'}`}>{row[5]}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <hr className="my-12 border-slate-200" />

                {/* ═══ TWO ARE GONE ═══ */}
                <div className="bg-amber-50 border border-amber-200 p-8 rounded-2xl my-10 shadow-sm">
                    <h2 className="!mt-0 text-amber-900 flex items-center gap-3">
                        <AlertTriangle className="w-7 h-7 text-amber-500" />
                        Two of these were live last year and are gone now
                    </h2>
                    <p className="text-amber-900 !mb-0">
                        This is why the &quot;last checked&quot; date on this page is not decoration. Two copywriter sites that sat on a well-known roundup updated in January 2026 have since died. One, at the domain sallymfox.com, now redirects to an online gambling site. Another, kaylaalbert.com, is a maintenance holding page. A third writer on that same list has repositioned into a different business entirely and pulled her portfolio down. If a page recommends portfolios and never rechecks the links, it slowly fills with dead ends — the fastest way for a guide like this to lose trust — so every link above gets rechecked on a schedule.
                    </p>
                </div>

                <hr className="my-12 border-slate-200" />

                {/* ═══ WHAT EVERY PORTFOLIO NEEDS ═══ */}
                <h2>What every copywriting portfolio needs</h2>
                <figure className="my-8 relative">
                    <Image
                        src="/images/blog/copywriting-portfolio-examples/portfolio-elements-checklist.png"
                        alt="Checklist of the essential elements every copywriting portfolio needs"
                        width={1200} height={1200}
                        className="rounded-xl border border-slate-200 shadow-xl m-0 w-full"
                    />
                </figure>
                <div className="space-y-4 my-8">
                    {essentials.map((el, i) => (
                        <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                            <h3 className="flex items-center gap-3 !mt-0 !mb-2">
                                <span className="w-8 h-8 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-sm shrink-0">{i + 1}</span>
                                {el.title}
                            </h3>
                            <p className="text-sm text-slate-600 !mb-0">{el.detail}</p>
                        </div>
                    ))}
                </div>

                <hr className="my-12 border-slate-200" />

                {/* ═══ BUILD WITH NO EXPERIENCE ═══ */}
                <h2>How to build a copywriting portfolio with no experience</h2>
                <p>You can show skill before you have paid clients. Spec work means copy you write for a real or invented brand purely to demonstrate ability, clearly labelled as a sample rather than passed off as hired work. Pick a company you like and rewrite its homepage or a product page the way you would do it.</p>
                <p>The second route is rewriting bad copy you find in the wild. Screenshot a weak landing page or a clumsy product description, write your version next to it, and explain in a sentence or two what you changed and why. That before-and-after shows your thinking, not just your output.</p>
                <p>The third is volunteer work. A local charity, a friend&apos;s small business, or a community group usually has copy that needs help and will happily give you a testimonial and permission to feature the result. Two or three of these is enough to start pitching, and you can house them on a free page like the one-pagers in this post. When you are ready to charge, our <Link href="/rates/copywriter" className="text-sky-600 hover:underline">copywriter rate calculator</Link> helps you set a number you can defend.</p>

                <hr className="my-12 border-slate-200" />

                {/* ═══ TEMPLATES ═══ */}
                <h2>Copywriting portfolio templates</h2>
                <div className="grid md:grid-cols-3 gap-4 my-8">
                    {[
                        { name: 'Notion', cost: 'Free', best: 'Fast, easy to update', body: 'Notion is free, fast, and easy to update, which is why Ryan Douglas keeps his samples and testimonials there. One page per section, keep the links working, share a single clean URL. The trade-off is that it looks like Notion rather than a branded site.' },
                        { name: 'Carrd', cost: '$19/year', best: 'A sharp one-page front door', body: 'Carrd builds a clean one-page site cheaply, as Austin Copywriting shows. Ideal as a front door: a sharp headline, your niche, a few proof points, and one button. Pair it with a Notion page for the actual samples.' },
                        { name: 'A one-page site', cost: 'Varies', best: 'Everything in one scroll', body: 'Cassidy Horton and Copy Clare both prove a single page can carry a whole portfolio if it is ordered well: hook, proof, work, rate, contact.' },
                    ].map((t) => (
                        <div key={t.name} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                            <h4 className="!mt-0 font-bold text-slate-900">{t.name}</h4>
                            <div className="flex gap-4 text-xs text-slate-500 mb-2">
                                <span className="font-bold text-emerald-600">{t.cost}</span>
                            </div>
                            <p className="text-xs text-sky-700 font-bold mb-2">Best for: {t.best}</p>
                            <p className="text-xs text-slate-600 !mb-0">{t.body}</p>
                        </div>
                    ))}
                </div>
                <p className="text-sm text-slate-500">
                    Before you send a proposal off the back of one of these, our <Link href="/blog/freelance-proposal-template" className="text-sky-600 hover:underline">freelance proposal template</Link> gives you a structure, and the <Link href="/invoice-generator" className="text-sky-600 hover:underline">invoice generator</Link> handles billing once you win the job.
                </p>

                <hr className="my-12 border-slate-200" />

                {/* ═══ COMMON MISTAKES ═══ */}
                <h2>Common mistakes</h2>
                <div className="space-y-4 my-8">
                    {[
                        'Hiding all your samples behind an external link, so a broken link empties your portfolio.',
                        'Anonymous testimonials that a prospect has no way to verify.',
                        'A visible old date or an expired rate that makes current work look stale.',
                        'No stated niche, so the right client never feels the page is for them.',
                        'No obvious next step, leaving an interested visitor with nothing to click.',
                    ].map((m, i) => (
                        <div key={i} className="flex gap-3 bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                            <XCircle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
                            <p className="text-sm text-slate-600 !m-0">{m}</p>
                        </div>
                    ))}
                </div>

                <div className="my-12"><GetPaidKitPromo /></div>

                {/* ═══ CONTRA CTA ═══ */}
                <div className="bg-gradient-to-br from-emerald-50 to-sky-50 border border-emerald-200 p-8 rounded-2xl my-10 shadow-sm">
                    <h2 className="!mt-0 text-slate-900">Find high-paying copywriting clients</h2>
                    <p>Portfolio ready? You need clients. <a href="https://on.contra.com/hwtMcj" target="_blank" rel="noopener noreferrer" className="font-bold text-emerald-700">Join Contra</a> — the commission-free freelance platform where copywriters keep 100% of what they earn.</p>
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
                <h2>Copywriting portfolio FAQ</h2>
                <div className="my-8">
                    <Accordion type="single" collapsible className="w-full">
                        {faqs.map((f, i) => (
                            <AccordionItem key={i} value={`faq-${i + 1}`} className="border-slate-200">
                                <AccordionTrigger className="text-left font-bold text-lg hover:text-sky-600">{f.q}</AccordionTrigger>
                                <AccordionContent className="text-slate-600">{f.a}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>

                {/* ═══ WRAPPING UP ═══ */}
                <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl my-10">
                    <h3 className="!mt-0 text-slate-900">Wrapping up</h3>
                    <p className="text-slate-600 !mb-0">The pattern across all 11 is simple: name your niche, show work a reader can open, and prove it with sources they can check. Pick the one above that looks most like where you are now, borrow its structure, and improve on the gap it leaves. When you are ready to price the work, the <Link href="/blog/copywriter-rates" className="text-sky-600 hover:underline">SideStackers copywriter rates guide</Link> shows what the market pays.</p>
                </div>

                {/* ═══ RELATED RESOURCES ═══ */}
                <section className="not-prose pt-8 border-t border-slate-200">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Related Resources</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[
                            { title: 'Copywriter Rates 2026', desc: 'What to charge for copywriting projects.', href: '/blog/copywriter-rates', icon: DollarSign },
                            { title: 'Website Copywriting Examples', desc: 'High-converting website copy, broken down.', href: '/blog/website-copywriting-examples', icon: Globe },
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
                    <strong>Disclosure:</strong> This post contains affiliate links. If you sign up for <a href="https://on.contra.com/hwtMcj" className="text-slate-500 underline">Contra</a> through links on this page, SideStackers may earn a commission at no extra cost to you. Portfolio examples are real, publicly available sites, each linked and last checked {LAST_CHECKED}. No one paid for placement.
                </p>

            </article>
        </PostShell>
    );
}
