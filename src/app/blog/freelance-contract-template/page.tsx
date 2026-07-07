import { postMetadata } from '@/lib/blog';
import { PostShell } from '@/components/blog/post-shell';
import Link from 'next/link';
import { GetPaidKitPromo } from '@/components/LeadMagnet/GetPaidKitPromo';
import { ArrowRight, Twitter, Check, X, ShieldAlert, AlertTriangle, Scale, Key, Clock, DollarSign, FileSignature, Edit, Undo2, XCircle, Search, ThumbsUp, HelpCircle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const metadata = postMetadata('freelance-contract-template');

const contractSections = [
    { num: 1, title: "Parties & Date", icon: FileSignature, content: "Identifies who is legally bound, establishes when the agreement begins, and provides contact information. If the client is a company, use their legal name, not just a DBA.", snippet: "Between:\nCLIENT:\n[Client Full Name or Company Name]\n[Address]\n[Email]\n\nFREELANCER:\n[Your Full Name or Business Name]\n[Address]\n[Email]" },
    { num: 2, title: "Scope of Work", icon: Search, content: "The most important section. Prevents scope creep, defines when you're done, limits endless revision requests, and sets clear expectations.", snippet: "DELIVERABLES:\n☐ [Specific deliverable 1 with details]\n☐ [Specific deliverable 2 with details]\n\nWHAT IS NOT INCLUDED:\n✗ [Item specifically excluded 1]\n✗ [Item specifically excluded 2]" },
    { num: 3, title: "Payment Terms", icon: DollarSign, content: "Always require at least a 50% deposit before you start. Detail your schedule (e.g., 50/50 or 30/30/40), accepted payment methods, when invoices are due (Net 15 or 30), and specific late payment penalties (e.g., 5% per week).", snippet: "Payment Schedule:\n- Deposit (50%): $[Amount] - Due upon signing\n- Final payment (50%): $[Amount] - Due upon completion\n\nLate Payments: Invoices not paid within [7] days of due date will incur a late fee of [5]% per week." },
    { num: 4, title: "Intellectual Property Rights", icon: Key, content: "Clarifies who owns what. The key point: Ownership transfers ONLY after full payment. This is your leverage if they don't pay. Protects your portfolio rights and addresses third-party licensing.", snippet: "Upon receipt of FULL payment, all intellectual property rights to the final deliverables transfer to the Client.\n\nPortfolio Rights: The Freelancer reserves the right to display completed work in portfolio..." },
    { num: 5, title: "Revisions & Changes", icon: Edit, content: "Limits endless tweaking by defining exactly how many rounds are included and how much extra rounds cost. Requires a change order for work beyond original scope.", snippet: "Included Revisions: [2-3] rounds of revisions are included.\nAdditional Revisions: $[200] per round or $[Rate]/hour.\n\nScope Changes: Work beyond original scope will be quoted separately." },
    { num: 6, title: "Timeline & Delays", icon: Clock, content: "Client can't complain about delays they caused. Sets expectations for their responsibilities (e.g., providing feedback within 2 days). Protects you if they ghost for 3 weeks.", snippet: "Client Responsibilities:\n- Provide required materials within [3] business days\n- Respond to questions within [2] business days\n\nDelays: If Client fails to provide materials... project timeline will be extended accordingly." },
    { num: 7, title: "Termination", icon: XCircle, content: "Protects you if the client cancels halfway through. Ensures you're compensated for completed work (via a kill fee) and prevents the client from walking away with free work.", snippet: "By Client: Client may terminate this agreement with [7] days written notice. Upon termination:\n- Client pays for all work completed to date\n- Client pays [50]% of remaining balance as termination fee\n- All payments made are non-refundable" },
    { num: 8, title: "Confidentiality", icon: ShieldAlert, content: "Include this if the client shares sensitive business information, financials, customer data, or pre-launch products. If it's a simple public-facing project without sensitive data, you can skip it.", snippet: "Both parties agree to keep confidential any proprietary information shared during this engagement, including but not limited to:\n- Business strategies\n- Financial information\n- Trade secrets" },
    { num: 9, title: "Liability & Warranties", icon: AlertTriangle, content: "Limits how much you can be sued for (maximum = project fee). Clarifies you're not responsible for how they use your work after delivery, protecting you from unreasonable damages.", snippet: "Limitation of Liability:\nFreelancer's total liability under this agreement shall not exceed the total project fee paid by Client.\n\nFreelancer is not liable for indirect, incidental, or consequential damages." },
    { num: 10, title: "Dispute Resolution", icon: Scale, content: "Court is expensive. Mediation or Arbitration is cheaper and faster. This clause encourages settlement before anyone goes to court.", snippet: "1. Good Faith Negotiation\n2. Mediation: If negotiation fails, disputes will go to mediation before legal action\n3. Arbitration: Binding arbitration in [Your City, State]" },
    { num: 11, title: "Signatures", icon: ThumbsUp, content: "To be binding, both parties must agree. Electronic signatures via DocuSign, typed names in email, or digital PDFs are fully legal under the ESIGN Act.", snippet: "By signing below, both parties agree to the terms...\n\nCLIENT SIGNATURE:\nSignature: _________________________\n\nFREELANCER SIGNATURE:\nSignature: _________________________" },
];

const mistakes = [
    { title: "Vague Scope of Work", bad: "\"Create marketing materials for client\"", good: "Create: One 8.5x11\" flyer, One email header, Three social graphics. NOT included: Web graphics, brochures.", why: "If it's not exhaustively listed as 'included' or 'excluded', you'll end up doing it for free." },
    { title: "No Revision Limits", bad: "\"Includes revisions as needed\"", good: "Includes 3 rounds of revisions (Round 1: Major structure, Round 2: Layout, Round 3: Polish). Additional rounds: $150 each.", why: "Without limits, picky clients can trap you in an infinite loop of 'just one more small tweak'." },
    { title: "No Payment Schedule or Due Dates", bad: "\"Payment upon completion\"", good: "50% ($2,500) due upon signing. 50% due within 15 days of final delivery. Late payments incur a 5% weekly fee.", why: "Give exact dates, percentages, and consequences for missing them." },
    { title: "Transferring IP Rights Before Payment", bad: "\"Client owns all work upon delivery\"", good: "Upon receipt of FULL payment, all rights transfer to Client. Until full payment is received, Freelancer retains all ownership.", why: "If you give up rights before they pay, you lose your only leverage to collect the final invoice." },
    { title: "No Kill Fee for Cancellations", bad: "(No termination clause included)", good: "If Client terminates: Pay for work completed to date AND pay 50% of the remaining project balance as a kill fee. Deposits are non-refundable.", why: "Clients will cancel halfway through a project. Make sure you don't lose that income." },
];

const scenarios = [
    { title: "Client Stops Responding", problem: "You sent the drafts 3 weeks ago and they ghosted.", clause: "\"If Client fails to respond within [X] days, Freelancer may consider project abandoned and retain all payments.\"", action: "1) Reminder day 3, 2) Reminder day 7, 3) Final notice day 14 saying you'll close the project and retain the non-refundable deposit. Close it." },
    { title: "Infinite Revisions", problem: "They are on round 6 of 'small tweaks'.", clause: "\"Includes 3 revision rounds. Additional revisions: $200/round.\"", action: "\"Hi [Name], we've finished our 3 included rounds. I'm happy to do Round 4 for $200, or we can call it complete as-is. Which do you prefer?\"" },
    { title: "Late Payments", problem: "Invoice is 2 weeks overdue.", clause: "\"Late payments incur 5% fee per week after due date.\"", action: "\"Hi [Name], invoice is 2 weeks late with 10% fees totaling $[Total]. If payment isn't received by [Date], I will pause ongoing work and refer this to collections.\"" },
    { title: "Scope Creep", problem: "They casually ask you to 'also write the copy'.", clause: "\"Work beyond original scope requires a separate change order and approval before work begins.\"", action: "\"I can definitely add that! Since it's outside our original scope, here is a change order for the copy: Additional Cost $X, Extended timeline +X days. Reply 'Approved' to proceed.\"" },
];

export default function FreelanceContractTemplatePost() {
    return (
        <PostShell title="Freelance Contract Template (Free Download + Legal Guide 2026)" description="Download our free freelance contract template (Word + PDF) and learn how to protect yourself from non-payment, scope creep, and nightmare clients." category="Freelance Guides" readTime="28 min read" updatedAt="2026-03-08">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", "headline": "Freelance Contract Template (Free Download + Legal Guide 2026)", "datePublished": "2026-03-08", "author": { "@type": "Organization", "name": "SideStackers" }, "publisher": { "@type": "Organization", "name": "SideStackers", "logo": { "@type": "ImageObject", "url": "https://www.sidestackers.com/sidestackers.png" } }, "image": ["https://www.sidestackers.com/blog/freelance-contract-template/opengraph-image"] }) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                        { "@type": "Question", "name": "Do I need a lawyer to create a freelance contract?", "acceptedAnswer": { "@type": "Answer", "text": "No. While you can hire a lawyer ($500-2,000), templates work fine for most freelance projects. Use a solid template, customize it, and you're protected. Only hire a lawyer for very high-value projects ($50k+) or complex IP." } },
                        { "@type": "Question", "name": "Are digital signatures legally binding?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Under the ESIGN Act and similar laws worldwide, electronic signatures are legally valid if both parties consent. This includes DocuSign, typed names in emails, or checking an 'I accept' box." } },
                        { "@type": "Question", "name": "What if the client wants to use their own contract?", "acceptedAnswer": { "@type": "Answer", "text": "Corporate clients often have standard vendor agreements. Read it carefully. Look out for red flags like: unlimited revisions, Net 60+ payment terms, unfair IP transfers, or non-compete clauses. Always negotiate unfair terms or walk away." } },
                        { "@type": "Question", "name": "Can I use the exact same contract for every client?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, but you must customize the core variables: the scope of work, timeline, milestones, and payment schedule. Keep the legal protections (liability, kill fee, IP transfer) exactly the same." } },
                        { "@type": "Question", "name": "What happens if a client breaches the contract?", "acceptedAnswer": { "@type": "Answer", "text": "First, attempt resolution via email citing the specific contract clause. If they refuse to pay or honor terms, escalate to formal mediation ($200-$500), arbitration, or small claims court (for disputes under $5k-$10k). Avoid full lawsuits as they are expensive." } }
                    ]
                })
            }} />

            <article className="prose prose-lg prose-slate max-w-none">
                <p>Working without a contract is like skydiving without a parachute. You might be fine 99 times, but that one time will destroy you. Freelancers learn this lesson the expensive way—like the designer in the story below, burned for $3,000 on a single handshake deal.</p>
                <p>A solid freelance contract isn&apos;t just a formality. It&apos;s the difference between getting paid on time and chasing invoices for months. It&apos;s what protects you when a client says &quot;just one more revision&quot; for the 15th time. It&apos;s your legal backup when someone tries to use your work without paying.</p>
                <p>This guide breaks down exactly what every freelance contract needs, gives you a template you can use today, and shows you how to customize it. No confusing legal jargon—just practical protection for your freelance business. The contract is step two of a clean client workflow: win the work with a <Link href="/blog/freelance-proposal-template" className="text-sky-600 hover:underline">winning proposal</Link>, sign the contract, kick off with a <Link href="/blog/client-onboarding-checklist" className="text-sky-600 hover:underline">client onboarding checklist</Link>, then bill the deposit using our <Link href="/invoice-generator" className="text-sky-600 hover:underline">free invoice generator</Link>.</p>

                <div className="bg-sky-50 border-l-4 border-sky-500 p-6 my-8 rounded-r-lg">
                    <h2 className="!mt-0 !mb-4 text-sky-900 border-b-0 pb-0">Quick Checklist: What you must include</h2>
                    <ul className="!mt-0 !mb-4 space-y-2 text-sky-800">
                        <li><strong>Scope of work</strong> - Exactly what you&apos;re delivering (and what you aren&apos;t)</li>
                        <li><strong>Payment terms</strong> - Amounts, due dates, deposits, and late fees</li>
                        <li><strong>Timeline & Delays</strong> - Deadlines and what happens if the client ghosts</li>
                        <li><strong>Revision limits</strong> - Exact number of included rounds</li>
                        <li><strong>Termination clause (Kill Fee)</strong> - How either party can end the contract</li>
                        <li><strong>Intellectual Property Rights</strong> - Work isn&apos;t theirs until it&apos;s paid in full</li>
                    </ul>
                </div>

                <h2>Why You Need a Contract (The $3,000 Lesson)</h2>
                <p>In 2019, a designer took on a branding project without a contract. The client seemed trustworthy, the project was straightforward, and they wanted to seem &quot;flexible and easy to work with.&quot;</p>
                <ul className="space-y-2">
                    <li>Delivered logo concepts after 2 weeks</li>
                    <li>Client loved them, asked for &quot;just a few tweaks&quot;</li>
                    <li>Made the tweaks. Then they asked for &quot;a couple more small changes&quot;</li>
                    <li>This went on for 6 weeks</li>
                    <li>Finally delivered the final files. The client ghosted them and **never paid the $3,000**.</li>
                </ul>
                <p><strong>A contract would have prevented this by:</strong> Limiting revisions to 3 rounds in writing, requiring a 50% upfront deposit ($1,500 secured bare minimum), enforcing late fees, and giving them legal standing for small claims court.</p>
                <p className="text-xs text-slate-500 italic">Composite example based on common freelancer non-payment stories.</p>

                <div className="grid md:grid-cols-2 gap-6 my-10">
                    <div className="bg-white p-6 rounded-xl border border-slate-200">
                        <h3 className="!mt-0 text-emerald-700 font-bold flex items-center gap-2"><Check className="w-5 h-5" /> Always use a contract when:</h3>
                        <ul className="!mb-0 text-sm space-y-1 text-slate-600 list-disc pl-4">
                            <li>Any project over $500</li>
                            <li>Working with a brand new client</li>
                            <li>The project spans multiple weeks</li>
                            <li>Creating work the client will legally own</li>
                            <li>Scope could easily expand (web design, etc)</li>
                        </ul>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-slate-200">
                        <h3 className="!mt-0 text-amber-700 font-bold flex items-center gap-2"><Undo2 className="w-5 h-5" /> You might skip it when:</h3>
                        <ul className="!mb-0 text-sm space-y-1 text-slate-600 list-disc pl-4">
                            <li>Tiny project under $200 (still risky)</li>
                            <li>Long-term client with proven payment history</li>
                            <li>Very simple, one-time admin task</li>
                        </ul>
                    </div>
                </div>

                <figure className="my-10">
                    <img src="/images/freelance-contract-infographic.png" alt="Anatomy of a Bulletproof Freelance Contract infographic showing Scope of Work, Payment Terms, Revisions & Delays, and Termination (Kill Fee)" className="w-full max-w-2xl mx-auto rounded-xl border border-slate-200 shadow-sm" />
                    <figcaption className="text-center text-sm text-slate-500 mt-3">The 4 critical pillars every freelance agreement must include to be legally protective.</figcaption>
                </figure>

                <h2>The 11 Sections Your Freelance Contract Must Have</h2>
                <p className="mb-8">Here is the exact clause-by-clause breakdown of a legally binding, bulletproof freelance contract.</p>

                <div className="space-y-8 my-8">
                    {contractSections.map((sec) => {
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
                                <p className="text-slate-600 mb-4">{sec.content}</p>
                                <div className="bg-slate-900 rounded-lg p-4">
                                    <p className="!m-0 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Template Snippet</p>
                                    <pre className="!m-0 text-sm text-slate-300 font-mono whitespace-pre-wrap bg-transparent p-0">{sec.snippet}</pre>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <hr className="my-10 border-slate-200 border-t-2" />

                <h2>5 Critical Mistakes That Will Cost You Money</h2>
                <div className="space-y-6 my-8">
                    {mistakes.map((m) => (
                        <div key={m.title} className="p-6 rounded-xl border border-slate-200 bg-slate-50">
                            <h3 className="!mt-0 !mb-4 text-lg font-bold text-slate-900">{m.title}</h3>
                            <div className="grid md:grid-cols-2 gap-4 mb-3">
                                <div className="bg-white border-l-4 border-red-500 rounded-r-lg p-4 shadow-sm">
                                    <p className="!m-0 text-sm font-bold text-red-700 uppercase mb-1 text-xs">The Mistake</p>
                                    <p className="!m-0 text-sm text-slate-600">{m.bad}</p>
                                </div>
                                <div className="bg-white border-l-4 border-emerald-500 rounded-r-lg p-4 shadow-sm">
                                    <p className="!m-0 text-sm font-bold text-emerald-700 uppercase mb-1 text-xs">The Fix</p>
                                    <p className="!m-0 text-sm text-slate-900 font-medium">{m.good}</p>
                                </div>
                            </div>
                            <p className="!m-0 text-sm text-slate-500 italic"><strong>Why: </strong>{m.why}</p>
                        </div>
                    ))}
                </div>

                <h2>How to Enforce Your Contract (When Clients Break It)</h2>
                <p>A contract is only useful if you enforce it. Here&apos;s exactly what to do when clients violate the boundaries you set up.</p>
                <div className="grid md:grid-cols-2 gap-4 my-8">
                    {scenarios.map((s, idx) => (
                        <div key={idx} className="p-5 rounded-xl border border-slate-200 bg-white">
                            <h3 className="!mt-0 !mb-2 text-lg font-bold text-slate-900">{s.title}</h3>
                            <p className="text-sm text-slate-600 mb-2"><strong>The Problem:</strong> {s.problem}</p>
                            <p className="text-sm text-violet-700 bg-violet-50 p-2 rounded mb-3 italic">{s.clause}</p>
                            <p className="!m-0 text-sm text-slate-800"><strong>Your Script/Action:</strong><br />{s.action}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 mb-8">
                    <h2 className="text-center">Download the Complete Freelance Contract Template</h2>
                    <GetPaidKitPromo />
                </div>

                <h2 className="border-b border-slate-200 pb-4 mt-16">Freelance Contract FAQ</h2>
                <div className="my-8 max-w-3xl mx-auto">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="faq-1" className="border-slate-200"><AccordionTrigger className="text-left text-lg font-bold hover:text-violet-600 transition-colors">Do I need a lawyer to create a freelance contract?</AccordionTrigger><AccordionContent className="text-slate-600 text-base leading-relaxed">No. While you can hire a lawyer ($500-2,000), verified templates work perfectly fine for 95% of freelance projects. Use a template, customize it for your situation, and you&apos;re protected. Only hire a lawyer for very high-value projects ($50k+) or complex intellectual property transfers.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-2" className="border-slate-200"><AccordionTrigger className="text-left text-lg font-bold hover:text-violet-600 transition-colors">Are digital signatures legally binding?</AccordionTrigger><AccordionContent className="text-slate-600 text-base leading-relaxed">Yes. Under the ESIGN Act (in the US) and similar laws worldwide, electronic signatures are legally valid if both parties consent. This includes signing via DocuSign, typing your name in an email thread (&quot;I agree to the terms below - John&quot;), or checking an &quot;I accept&quot; checkbox online.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-3" className="border-slate-200"><AccordionTrigger className="text-left text-lg font-bold hover:text-violet-600 transition-colors">What if the client wants to use their own contract?</AccordionTrigger><AccordionContent className="text-slate-600 text-base leading-relaxed">Corporate clients often mandate their own vendor agreements. Read them carefully. Look out for massive red flags: unlimited revisions, Net 60+ payment terms, unfair IP transfers (where they own your tools/frameworks), or non-compete clauses. Always negotiate unfair terms. If they refuse to budge, walk away.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-4" className="border-slate-200"><AccordionTrigger className="text-left text-lg font-bold hover:text-violet-600 transition-colors">Can I use the exact same contract for every client?</AccordionTrigger><AccordionContent className="text-slate-600 text-base leading-relaxed">Yes, but you must customize the core variables: the scope of work, timeline, milestones, and payment schedule. Keep the legal protections (liability limits, kill fee, IP transfer trigger upon payment, late fee percentages) exactly the same across your client base.</AccordionContent></AccordionItem>
                        <AccordionItem value="faq-5" className="border-slate-200"><AccordionTrigger className="text-left text-lg font-bold hover:text-violet-600 transition-colors">What happens if a client breaches the contract?</AccordionTrigger><AccordionContent className="text-slate-600 text-base leading-relaxed">First, attempt respectful resolution via email, always citing the specific contract clause. If they refuse to pay or honor the terms, you can escalate. Step 2 is formal mediation ($200-$500). Step 3 is arbitration. Step 4 is small claims court (usually for disputes under $5,000 to $10,000 depending on the state). Avoid full lawsuits as legal fees will quickly exceed the payout.</AccordionContent></AccordionItem>
                    </Accordion>
                </div>

                <div className="mt-16 pt-8 border-t border-slate-200">
                    <h3 className="!mt-0 text-2xl font-bold mb-6">Related Tools & Resources</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                        <Link href="/freelance-rate-calculator" className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-violet-500 hover:shadow-md transition-all duration-200 no-underline">
                            <h4 className="!m-0 text-slate-900 font-bold group-hover:text-violet-700 transition-colors">Freelance Rate Calculator</h4>
                            <p className="text-sm text-slate-500 mt-2 mb-0 line-clamp-2">Calculate your exact hourly and project rates.</p>
                        </Link>
                        <Link href="/blog/website-copywriting-examples" className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-violet-500 hover:shadow-md transition-all duration-200 no-underline">
                            <h4 className="!m-0 text-slate-900 font-bold group-hover:text-violet-700 transition-colors">Copywriting Examples</h4>
                            <p className="text-sm text-slate-500 mt-2 mb-0 line-clamp-2">15 website pages that convert and why.</p>
                        </Link>
                        <Link href="/blog/best-email-marketing-examples" className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-violet-500 hover:shadow-md transition-all duration-200 no-underline">
                            <h4 className="!m-0 text-slate-900 font-bold group-hover:text-violet-700 transition-colors">Marketing Examples</h4>
                            <p className="text-sm text-slate-500 mt-2 mb-0 line-clamp-2">20 campaigns that convert (case studies).</p>
                        </Link>
                    </div>
                </div>

                <div className="text-sm text-slate-400 italic mt-12 bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="!m-0">Legal Disclaimer: This article provides general information and is not formal legal advice. Contract requirements vary by location. Use your best judgment and consult a lawyer in your jurisdiction for specific legal guidance.</p>
                </div>
            </article>
        </PostShell>
    );
}
