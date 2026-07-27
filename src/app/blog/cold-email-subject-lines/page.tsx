import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { blogPosts, postMetadata } from '@/lib/blog';
import { PostShell } from '@/components/blog/post-shell';
import { GetPaidKitPromo } from '@/components/LeadMagnet/GetPaidKitPromo';
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, BarChart3, Clock, ShieldAlert } from "lucide-react";

export const metadata = postMetadata('cold-email-subject-lines');

const groups = [
    { title: 'Personalized (Company / Role Specific)', tag: 'Highest open rates', color: 'emerald', note: "These reference the prospect's actual world.", lines: [
        "quick question about [Company]'s [specific thing]",
        "[Name], noticed something about [Company]'s [page/process]",
        "idea for [Company]'s [specific goal]",
        "[Company] + [specific outcome]?",
        "saw [Company]'s [recent announcement/post]",
        "[mutual connection] suggested I reach out",
    ] },
    { title: 'Number-Based (Specificity)', tag: 'Up to +113% opens', color: 'amber', note: 'Numbers signal concrete value — place the number at the start.', lines: [
        "3 ideas for [Company]'s [goal]",
        "1 quick fix for [specific problem]",
        "[Company] could save ~[X] hours on [task]",
        "2 things I noticed on [Company]'s site",
        "a 15-minute idea for [Company]",
    ] },
    { title: 'Curiosity Gap (Open Loop)', tag: 'Not clickbait', color: 'violet', note: 'Create a question the reader needs answered — honestly.', lines: [
        "the one thing [Company]'s [page] is missing",
        "is [Company] still doing [specific thing]?",
        "noticed this on [Company]'s [checkout/blog/page]",
        "a question about your [specific process]",
        "this might be costing [Company] [outcome]",
    ] },
    { title: 'Direct Benefit (Clear Value)', tag: 'For busy prospects', color: 'sky', note: 'State the value plainly. Works well for senior prospects.', lines: [
        "help with [specific service] for [Company]",
        "[specific outcome] for [Company]",
        "faster [process] for [Company]?",
        "[service] that fits [Company]'s [need]",
    ] },
    { title: 'Question-Based', tag: '+18% vs directive', color: 'rose', note: 'Question subject lines invite a reply and feel conversational.', lines: [
        "worth a quick chat about [topic]?",
        "are you the right person for [topic]?",
        "open to [specific idea] for [Company]?",
        "[Name], quick one about [Company]?",
    ] },
    { title: 'Referral / Warm-Adjacent', tag: 'Shared context wins', color: 'indigo', note: 'Any shared context dramatically raises opens.', lines: [
        "[mutual name] recommended I get in touch",
        "fellow [community/group] member",
        "we both know [connection]",
    ] },
    { title: 'Freelancer-Specific', tag: 'Pitch your service', color: 'emerald', note: 'Built for pitching your services directly.', lines: [
        "freelance [role] for [Company]?",
        "[role] to help with [specific project]",
        "available [role] — [specific skill] for [Company]",
    ] },
];

const groupTag: Record<string, string> = {
    emerald: 'bg-emerald-100 text-emerald-700',
    amber: 'bg-amber-100 text-amber-700',
    violet: 'bg-violet-100 text-violet-700',
    sky: 'bg-sky-100 text-sky-700',
    rose: 'bg-rose-100 text-rose-700',
    indigo: 'bg-indigo-100 text-indigo-700',
};

const mistakes = [
    'ALL CAPS — drops open rates by 73% and triggers spam filters.',
    'Title Case everything — underperforms all-lowercase by 21%.',
    'Misleading "RE:" or "FWD:" — a top deliverability killer and instant trust destroyer.',
    'Spam-trigger words — "free," "guarantee," "act now" raise bounce rates (3.43% vs 1.53%).',
    'First-name-only personalization — no longer moves the needle; go deeper.',
    'Too long — 11+ word subjects get just 14% opens and get cut off on mobile.',
    'Being vague — "checking in," "touching base," "an opportunity" say nothing and get ignored.',
    'Overpromising — if the subject oversells and the email underdelivers, you lose the reply and your reputation.',
];

const faqs = [
    {
        question: 'What makes a good cold email subject line?',
        answer: `A good cold email subject line is specific, personalized beyond just a first name, short (21–40 characters), and lowercase. It references a real detail about the prospect's company, role, or situation, and it honestly reflects what's inside the email. Personalized subject lines achieve up to 50% higher open rates, and the best ones look like a genuine note from a real person with a specific reason to reach out — not a marketing blast.`,
    },
    {
        question: 'How long should a cold email subject line be?',
        answer: `The sweet spot is 21–40 characters, which achieves the highest average open rate at 49.1% — long enough to convey value, short enough to display fully on mobile. In word terms, 1–5 words get a 28% open rate versus just 14% for 11+ words. Since 68% of emails are first opened on mobile (which cuts off after 6–9 words), front-load your most important words at the start.`,
    },
    {
        question: 'Should I personalize cold email subject lines?',
        answer: `Yes — personalization is the single biggest driver of open rates. Personalized subject lines achieve 46% open rates versus 35% without, and more than double reply rates. But first-name-only personalization no longer works; you need to reference a specific detail like the prospect's company, role, a recent announcement, or a project. Only about 5% of senders personalize this deeply, which is exactly why it creates such a competitive edge.`,
    },
    {
        question: 'Do numbers work in cold email subject lines?',
        answer: `Yes, strongly. Subject lines with a number drive 57% more opens, and some analyses show numbers generate up to 113% higher open rates because they signal specificity and are easy to digest. Place the number at the start where it's most visible — for example, "3 ideas for [Company]'s growth" or "1 quick fix for [problem]." Numbers make your value concrete, which stands out in a crowded inbox.`,
    },
    {
        question: 'Why are my cold emails not getting opened?',
        answer: `If your open rates are below 30%, the problem is usually deliverability, not your subject line. Open rates above 40% almost always trace back to clean sending infrastructure. Check that your domain is warmed up, your DNS records (SPF, DKIM, DMARC) are correct, and your per-mailbox volume is reasonable. Also avoid ALL CAPS (drops opens 73%), spam-trigger words, and misleading "RE:" prefixes. Fix deliverability first, then optimize subject lines.`,
    },
    {
        question: 'Should cold email subject lines be capitalized?',
        answer: `No — use all lowercase. All-lowercase subject lines outperformed Title Case by 21% across 12 million emails, because they look like a personal note from a colleague rather than a marketing message. Never use ALL CAPS, which drops open rates by 73% and triggers spam filters. Lowercase subject lines feel more human and personal, which is exactly the impression that earns opens in cold outreach.`,
    },
    {
        question: 'What words should I avoid in cold email subject lines?',
        answer: `Avoid spam-trigger words like "free," "guarantee," "act now," and "limited time," which raise bounce rates significantly (3.43% vs 1.53%). Also avoid ALL CAPS, excessive punctuation, and misleading prefixes like "RE:" or "FWD:" on first contact. Vague filler phrases like "checking in," "touching base," and "quick opportunity" get ignored because they say nothing. Write like a real person with a specific, honest reason to reach out.`,
    },
    {
        question: 'When is the best time to send cold emails?',
        answer: `The best days are Tuesday through Thursday, with Wednesday seeing the highest reply rates. The best time is 8–11 AM in the recipient's local timezone. Avoid Mondays (inbox overload from the weekend) and Fridays and weekends (low engagement). Pairing a strong, personalized subject line with optimal send timing measurably improves your open and reply rates — send time alone accounts for around a 14% difference between best and worst.`,
    },
    {
        question: 'How many subject lines should I test?',
        answer: `Test 2–3 variants per campaign, since the subject line is the highest-impact element to A/B test — the difference between the best and worst variant averages 37%. Teams that systematically test achieve 26% higher reply rates, yet only 23% actually test. Keep a testing log, and after 10–15 well-structured tests you'll have a clear picture of what works for your specific audience.`,
    },
    {
        question: 'Do emojis work in cold email subject lines?',
        answer: `The data is mixed. Emails with emojis have a slightly lower open rate (17.63% vs 18.13%) but a higher click rate (2.97% vs 1.22%) and higher reply rate. For cold outreach to businesses, emojis generally read as less professional and can trigger spam filters, so most B2B and freelance senders skip them. If you test emojis, do so carefully and measure the impact on your specific audience rather than assuming they help.`,
    },
];

export default function ColdEmailSubjectLinesPost() {
    // Draft gate: 404s until the registry entry's status: 'draft' is removed
    // (npx tsx scripts/publish-post.ts cold-email-subject-lines)
    if (blogPosts.find(p => p.slug === 'cold-email-subject-lines')?.status === 'draft') notFound();

    const title = 'Cold Email Subject Lines 2026: 30 That Get Opened (Real Data)';
    const description = '30 proven cold email subject line formulas plus the 2026 data on length, personalization, and format that drive opens. Built for freelancers landing clients.';

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": title,
        "description": description,
        "image": ["https://www.sidestackers.com/blog/cold-email-subject-lines/opengraph-image"],
        "author": { "@type": "Organization", "name": "SideStackers" },
        "publisher": {
            "@type": "Organization",
            "name": "SideStackers",
            "logo": { "@type": "ImageObject", "url": "https://www.sidestackers.com/sidestackers.png" }
        },
        "datePublished": "2026-07-24",
        "dateModified": "2026-07-24"
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(f => ({
            "@type": "Question",
            "name": f.question,
            "acceptedAnswer": { "@type": "Answer", "text": f.answer }
        }))
    };

    return (
        <PostShell
            title={title}
            description={description}
            updatedAt="2026-07-24"
            readTime="13 min read"
            category="Freelance Guides"
            slug="cold-email-subject-lines"
        >
            <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

            <div className="prose prose-slate max-w-none lg:prose-lg">
                <p className="lead text-xl text-slate-600 font-medium">
                    Cold email subject lines decide whether your message gets read or ignored &mdash; around <strong>64% of people decide whether to open an email based on the subject line alone</strong> (Zippia). Get it right and you join the top performers hitting 40–60%+ open rates; get it wrong and your carefully written email dies unopened. This guide gives you 30 proven cold email subject line formulas, the real 2026 data behind what works, and the mistakes that kill your open rate.
                </p>
                <p>No clickbait tricks that get you flagged as spam &mdash; just subject lines that get real people to open, based on studies covering millions of emails. (An opened email still needs a great pitch and follow-up: pair these with the <Link href="/blog/cold-email-templates" className="text-sky-600 hover:underline">9 full cold email templates</Link>.)</p>

                {/* DATA BOX */}
                <div className="not-prose bg-slate-900 text-slate-100 rounded-2xl p-6 border border-slate-700 my-8">
                    <div className="flex items-start gap-4">
                        <div className="bg-emerald-500/20 p-2.5 rounded-xl shrink-0"><BarChart3 className="w-6 h-6 text-emerald-400" /></div>
                        <div>
                            <h2 className="text-lg font-bold text-white mt-0 mb-2">What the 2026 Data Says</h2>
                            <ul className="text-sm text-slate-300 mt-0 mb-0 space-y-2 pl-4 list-disc">
                                <li><strong className="text-white">Personalization is #1:</strong> personalized subject lines hit 46% open rates vs 35% without, and more than double reply rates (7% vs 3%). But first-name-only no longer works — reference a specific detail.</li>
                                <li><strong className="text-white">Numbers are powerful:</strong> a number drives 57% more opens (up to 113% in some analyses). Place it at the start.</li>
                                <li><strong className="text-white">Length matters:</strong> 21–40 characters gets the highest open rate (49.1%); 1–5 words get 28% vs 14% for 11+ words. 68% open on mobile, which cuts off after 6–9 words.</li>
                                <li><strong className="text-white">Format wins:</strong> all-lowercase beats Title Case by 21%; ALL CAPS drops opens 73%.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* ─── INFOGRAPHIC 1 ─── */}
                <figure className="not-prose my-10 relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-sky-500/10 rounded-xl blur-2xl -z-10" />
                    <Image
                        src="/images/blog/cold-email-subject-lines/subject-lines-data.png"
                        alt="What gets cold emails opened in 2026: 64% decide on the subject line alone, 46% vs 35% open rate for personalized vs generic, +57% more opens with a number, 49.1% open rate at 21-40 characters, lowercase beats Title Case by 21%, 68% of emails first opened on mobile"
                        width={1200} height={1200}
                        className="rounded-xl border border-slate-200 shadow-xl m-0 w-full"
                    />
                    <figcaption className="text-center text-sm text-slate-500 mt-3 font-medium">
                        The subject line is the single most testable, highest-leverage part of any cold email.
                    </figcaption>
                </figure>

                {/* 30 SUBJECT LINES */}
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 mt-16 mb-6">30 Cold Email Subject Lines That Get Opened</h2>
                <p>Organized by proven format. Replace the brackets with real, specific details &mdash; the personalization is what makes them work.</p>
                <div className="not-prose grid gap-4 my-8">
                    {groups.map((g) => (
                        <Card key={g.title} className="p-5 border-slate-200">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                <h3 className="font-bold text-slate-900 m-0 text-base">{g.title}</h3>
                                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${groupTag[g.color]}`}>{g.tag}</span>
                            </div>
                            <p className="text-sm text-slate-500 mb-3 mt-0">{g.note}</p>
                            <div className="flex flex-col gap-2">
                                {g.lines.map((line) => (
                                    <code key={line} className="text-sm text-slate-800 bg-slate-100 rounded-lg px-3 py-2 font-mono block">{line}</code>
                                ))}
                            </div>
                        </Card>
                    ))}
                </div>
                <p className="text-sm text-slate-600"><strong>How to use these:</strong> pick a format, fill in real specifics (never leave a bracket generic), keep it lowercase, and front-load the value. Test 2–3 variants &mdash; the subject line is the highest-impact element to A/B test.</p>

                {/* ANATOMY */}
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 mt-16 mb-6">The Anatomy of a High-Open Subject Line</h2>
                <p>Every winning subject line in 2026 shares these traits:</p>
                <ul>
                    <li><strong>Specific, not generic</strong> — &quot;quick question about your checkout flow&quot; beats &quot;increasing your sales&quot;</li>
                    <li><strong>Personalized beyond first name</strong> — reference their company, role, or a real detail</li>
                    <li><strong>Short</strong> — 21–40 characters, front-loaded value, mobile-friendly</li>
                    <li><strong>Lowercase</strong> — looks personal, not like marketing</li>
                    <li><strong>Honest</strong> — the email delivers what the subject promises</li>
                    <li><strong>A number when relevant</strong> — signals concrete value</li>
                </ul>
                <p>The underlying principle: <strong>make it look like a real email from a real person who has a specific reason to contact them.</strong> That is what earns the open.</p>

                {/* MISTAKES */}
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 mt-16 mb-6">Subject Line Mistakes That Kill Your Open Rate</h2>
                <p>Avoid these &mdash; each one is measurably costing you opens (2026 data):</p>
                <ol>
                    {mistakes.map((m, i) => <li key={i}>{m}</li>)}
                </ol>

                {/* ─── INFOGRAPHIC 2 ─── */}
                <figure className="not-prose my-10 relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/10 to-amber-500/10 rounded-xl blur-2xl -z-10" />
                    <Image
                        src="/images/blog/cold-email-subject-lines/subject-lines-mistakes.png"
                        alt="Cold email subject line mistakes that kill your open rate: ALL CAPS -73%, Title Case -21% vs lowercase, misleading RE: or FWD: is a deliverability killer, spam words 3.43% bounce vs 1.53%, first-name-only gives no lift, 11+ word subjects get 14% opens vs 28% for 1-5 words"
                        width={1200} height={1200}
                        className="rounded-xl border border-slate-200 shadow-xl m-0 w-full"
                    />
                    <figcaption className="text-center text-sm text-slate-500 mt-3 font-medium">
                        Each of these is a measurable penalty — the fixes are simple once you know them.
                    </figcaption>
                </figure>

                {/* DELIVERABILITY */}
                <div className="not-prose my-8 rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
                    <h3 className="font-bold text-slate-900 mt-0 mb-2 text-lg flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-amber-600" /> Deliverability Comes First</h3>
                    <p className="text-sm text-slate-700 m-0">If your open rates are below 30%, the problem is usually <strong>deliverability, not your subject line</strong>. Open rates above 40% almost always trace back to clean sending infrastructure. Before obsessing over subject lines: warm up your sending domain, set up your DNS records (SPF, DKIM, DMARC) correctly, keep per-mailbox volume reasonable (under ~100/day), and avoid spam-trigger words. A brilliant subject line can&apos;t save an email that lands in spam.</p>
                </div>

                {/* TIMING */}
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 mt-16 mb-6">When to Send (Timing Data)</h2>
                <div className="not-prose grid gap-4 sm:grid-cols-3 my-8">
                    <Card className="p-5 border-slate-200"><div className="flex items-center gap-2 mb-1"><Clock className="w-5 h-5 text-emerald-600" /><h3 className="font-bold text-slate-900 m-0 text-base">Best days</h3></div><p className="text-sm text-slate-600 m-0">Tuesday–Thursday, with <strong>Wednesday</strong> seeing the highest reply rates.</p></Card>
                    <Card className="p-5 border-slate-200"><div className="flex items-center gap-2 mb-1"><Clock className="w-5 h-5 text-sky-600" /><h3 className="font-bold text-slate-900 m-0 text-base">Best time</h3></div><p className="text-sm text-slate-600 m-0">8–11 AM in the recipient&apos;s local timezone.</p></Card>
                    <Card className="p-5 border-slate-200"><div className="flex items-center gap-2 mb-1"><Clock className="w-5 h-5 text-rose-500" /><h3 className="font-bold text-slate-900 m-0 text-base">Avoid</h3></div><p className="text-sm text-slate-600 m-0">Mondays (inbox overload) and Fridays/weekends (low engagement).</p></Card>
                </div>

                {/* FROM OPENED TO CLIENT */}
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 mt-16 mb-6">From Opened to Client: The Full System</h2>
                <p>
                    A great subject line gets your email opened. But opens don&apos;t pay the bills &mdash; landing the client does. Once they open, you need a pitch that gets a reply (the <Link href="/blog/cold-email-templates" className="text-sky-600 hover:underline">9 cold email templates</Link>), a proposal that closes, and a follow-up sequence that seals it (follow-ups generate 42% of all replies). The subject lines above get you opened; the system below gets you paid.
                </p>

                <GetPaidKitPromo />

                {/* TOOLKIT */}
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 mt-16 mb-6">Your Free Cold Outreach Toolkit</h2>
                <p>Everything you need to land clients through cold email &mdash; free from SideStackers:</p>
                <ul>
                    <li><Link href="/blog/cold-email-templates" className="text-sky-600 hover:underline">Cold Email Templates</Link> &mdash; 9 full email templates to pair with these subject lines</li>
                    <li><Link href="/freelance-rate-calculator" className="text-sky-600 hover:underline">Freelance Rate Calculator</Link> &mdash; know your rate before you pitch</li>
                    <li><Link href="/blog/freelance-proposal-template" className="text-sky-600 hover:underline">Freelance Proposal Template</Link> &mdash; close the clients who reply</li>
                    <li><Link href="/invoice-generator" className="text-sky-600 hover:underline">Free Invoice Generator</Link> &mdash; get paid once you land them</li>
                </ul>
                <p>
                    More on landing clients: <Link href="/blog/how-to-become-a-freelance-writer" className="text-sky-600 hover:underline">how to become a freelance writer</Link> and <Link href="/blog/remote-side-hustles" className="text-sky-600 hover:underline">remote side hustles</Link>.
                </p>

                {/* CONTRA */}
                <div className="not-prose bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-8 my-8 text-center border border-slate-700">
                    <h3 className="text-2xl font-bold text-white mt-0 mb-4">Where to Find Clients to Email</h3>
                    <p className="text-slate-300 md:px-12 text-lg">Beyond direct outreach, <a href="https://on.contra.com/hwtMcj" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 font-semibold" target="_blank" rel="noopener noreferrer">Contra</a> is a commission-free freelance platform where you keep 100% of what you earn &mdash; unlike Upwork or Fiverr and their 20% cut.</p>
                    <a href="https://on.contra.com/hwtMcj" className="inline-flex items-center gap-2 mt-4 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-6 py-3 rounded-xl transition-colors" target="_blank" rel="noopener noreferrer">Join Contra Free (0% Fees) <ArrowRight className="w-4 h-4" /></a>
                </div>
            </div>

            <hr className="my-12 border-slate-200" />

            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mt-16 mb-6">Cold Email Subject Lines FAQ</h2>
            <div className="not-prose my-8">
                <Accordion type="single" collapsible className="w-full space-y-4">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index + 1}`} className="bg-white border rounded-xl px-6 shadow-sm">
                            <AccordionTrigger className="text-left font-semibold text-slate-900 hover:no-underline hover:text-indigo-600 transition-colors py-4">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 leading-relaxed pb-4">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>

            <hr className="my-12 border-slate-200" />

            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-8">Related Resources</h2>
            <div className="not-prose grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-16">
                <Link href="/blog/cold-email-templates" className="group block focus:outline-none">
                    <Card className="h-full border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-indigo-200 overflow-hidden bg-white">
                        <div className="aspect-[16/9] w-full bg-slate-100 flex items-center justify-center p-6 border-b border-slate-100 group-hover:bg-indigo-50/50 transition-colors">
                            <div className="text-center"><h3 className="font-bold text-slate-900 text-lg mb-2">The Full Emails</h3><p className="text-slate-500 text-sm">9 Templates</p></div>
                        </div>
                        <div className="p-5"><h4 className="font-semibold text-slate-900 line-clamp-2 group-hover:text-indigo-600 transition-colors mb-2">Cold Email Templates for Freelancers</h4><p className="text-sm text-slate-600 line-clamp-2">Pair these subject lines with full scripts</p></div>
                    </Card>
                </Link>
                <Link href="/blog/freelance-proposal-template" className="group block focus:outline-none">
                    <Card className="h-full border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-indigo-200 overflow-hidden bg-white">
                        <div className="aspect-[16/9] w-full bg-slate-100 flex items-center justify-center p-6 border-b border-slate-100 group-hover:bg-indigo-50/50 transition-colors">
                            <div className="text-center"><h3 className="font-bold text-slate-900 text-lg mb-2">Close the Reply</h3><p className="text-slate-500 text-sm">Free Template</p></div>
                        </div>
                        <div className="p-5"><h4 className="font-semibold text-slate-900 line-clamp-2 group-hover:text-indigo-600 transition-colors mb-2">Freelance Proposal Template</h4><p className="text-sm text-slate-600 line-clamp-2">Turn a reply into a signed project</p></div>
                    </Card>
                </Link>
                <Link href="/freelance-rate-calculator" className="group block focus:outline-none">
                    <Card className="h-full border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-indigo-200 overflow-hidden bg-white">
                        <div className="aspect-[16/9] w-full bg-slate-100 flex items-center justify-center p-6 border-b border-slate-100 group-hover:bg-indigo-50/50 transition-colors">
                            <div className="text-center"><h3 className="font-bold text-slate-900 text-lg mb-2">Know Your Rate</h3><p className="text-slate-500 text-sm">Free Tool</p></div>
                        </div>
                        <div className="p-5"><h4 className="font-semibold text-slate-900 line-clamp-2 group-hover:text-indigo-600 transition-colors mb-2">Freelance Rate Calculator</h4><p className="text-sm text-slate-600 line-clamp-2">Price before you pitch</p></div>
                    </Card>
                </Link>
            </div>

            <p className="text-xs text-slate-500 italic mt-12 bg-slate-50 p-4 border border-slate-200 rounded-lg"><strong>Editorial Disclosure:</strong> This post contains affiliate links. If you sign up through our links, we may earn a commission at no extra cost to you. Open-rate figures come from published 2026 studies (Lemlist, Cleverly, Snov.io, Zippia, and 5–12M-email analyses). Results vary by audience, list quality, and deliverability. No platform paid for placement.</p>

            </>
        </PostShell>
    );
}
