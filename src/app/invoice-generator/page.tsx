'use client';

import Link from 'next/link';
import { InvoiceGenerator } from '@/components/tools/InvoiceGenerator';
import { LeadMagnetBox } from '@/components/LeadMagnetBox';
import { ArrowRight, FileText } from 'lucide-react';

const toolTitle = 'Free Invoice Generator for Freelancers 2026 (No Signup)';
const toolDescription =
    'Free invoice generator for freelancers. Create professional invoices in seconds — no signup, no watermark, instant PDF download.';
const toolUrl = 'https://www.sidestackers.com/invoice-generator';

const faqs = [
    {
        question: 'Is this invoice generator really free?',
        answer:
            'Yes — completely free. No hidden fees, no free trial, no credit card. Create and download as many invoices as you need at no cost, forever. We monetize SideStackers through affiliate recommendations, not by charging you for tools.',
    },
    {
        question: 'Do I need to create an account?',
        answer:
            'No account, no email, no signup of any kind. Open the tool, fill in your details, download your PDF. We believe freelancers should not have to hand over their email just to create an invoice.',
    },
    {
        question: 'Will my invoice have a watermark?',
        answer:
            'No watermark. Your downloaded PDF looks completely professional — just your branding, your client details, and a clean layout.',
    },
    {
        question: 'Is my data saved or stored?',
        answer:
            'Your invoice data is never sent to or stored on our servers. Everything you enter stays in your browser. When you close the tab, the data is gone — so download your PDF before closing.',
    },
    {
        question: 'What currency options are available?',
        answer:
            'USD, GBP, EUR, CAD, AUD, and INR. These cover the most common currencies for English-speaking freelancers globally. If you need another currency, you can note it in your invoice description field.',
    },
    {
        question: 'How do I add VAT or sales tax?',
        answer:
            'Use the Tax Rate field and set your percentage (e.g. 20% for UK VAT). You can also customize the label — VAT, GST, or Sales Tax. The total updates automatically.',
    },
    {
        question: 'Is this invoice generator legal and compliant?',
        answer:
            'This tool creates standard invoices that meet the basic requirements in most countries. Tax compliance varies by country and business type — UK freelancers registered for VAT must include their VAT number, and US freelancers may have state requirements. When in doubt, consult an accountant.',
    },
    {
        question: 'What is the best invoice generator for freelancers in 2026?',
        answer:
            'For quick, one-off invoices with no fuss, this free tool is the fastest option. For recurring clients and automatic reminders, consider Contra (free, 0% commission) or Wave. Most freelancers starting out only need a simple, professional PDF — which is exactly what this tool delivers.',
    },
];

const howToSteps = [
    {
        name: 'Add your details',
        text: 'Enter your name or business name, email, and address. This appears at the top of the invoice so your client knows immediately who it is from.',
    },
    {
        name: 'Add client details',
        text: 'Fill in your client name, company, and email. Keep a record of these so you can follow up on unpaid invoices.',
    },
    {
        name: 'Set invoice number and dates',
        text: 'Use a consistent numbering system (INV-001, INV-002) for easy tracking. Set clear payment terms — 14 or 30 days is standard.',
    },
    {
        name: 'Add line items',
        text: 'List each service separately and be specific. "Website homepage design (5 hours x $75/hr)" is better than "Design work". Specific line items reduce client disputes.',
    },
    {
        name: 'Add tax if applicable',
        text: 'UK freelancers add VAT (20%) once registered. US freelancers may need to add sales tax depending on state. If unsure, leave this blank.',
    },
    {
        name: 'Download and send',
        text: 'Click the download button for an instant PDF. Email it directly to your client, or attach it to your project management tool.',
    },
];

export default function InvoiceGeneratorPage() {
    const softwareSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Free Invoice Generator for Freelancers',
        description: toolDescription,
        url: toolUrl,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: {
            '@type': 'Organization',
            name: 'SideStackers',
            url: 'https://www.sidestackers.com',
            logo: {
                '@type': 'ImageObject',
                url: 'https://www.sidestackers.com/sidestackers.png',
            },
        },
    };

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
    };

    const howToSchema = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Create a Freelance Invoice',
        step: howToSteps.map((step) => ({
            '@type': 'HowToStep',
            name: step.name,
            text: step.text,
        })),
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

            {/* HERO */}
            <section className="relative px-4 pt-16 pb-12 overflow-hidden">
                <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[520px] -translate-x-1/2 rounded-full bg-emerald-300/25 blur-3xl" />
                <div className="container mx-auto max-w-6xl relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 shadow-sm">
                        <FileText className="w-3.5 h-3.5" />
                        Free Tool
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-6 mb-4 leading-tight">
                        Free Invoice Generator{' '}
                        <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500 bg-clip-text text-transparent">
                            for Freelancers
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-6">
                        Create a professional invoice in 60 seconds. No signup. No watermark. Download as PDF instantly.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {['100% Free', 'No Signup Required', 'No Watermark', 'Instant PDF Download'].map((badge) => (
                            <span key={badge} className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-600 shadow-sm">
                                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                {badge}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* TOOL */}
            <section className="px-4 pb-16">
                <div className="container mx-auto max-w-6xl">
                    <InvoiceGenerator />
                </div>
            </section>

            {/* AFFILIATE BARS */}
            <section className="px-4 pb-8">
                <div className="container mx-auto max-w-6xl space-y-4">
                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-700">
                        <div>
                            <p className="text-white font-bold m-0">Get paid faster — 0% commission</p>
                            <p className="text-slate-300 text-sm m-0 mt-1">
                                Send invoices and receive payments through Contra. Freelancers keep 100% of every payment.
                            </p>
                        </div>
                        <a
                            href="https://on.contra.com/hwtMcj"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="whitespace-nowrap inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm"
                        >
                            Try Contra Free <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                    <div className="bg-white rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-200 shadow-sm">
                        <div>
                            <p className="text-slate-900 font-bold m-0">Need a professional website?</p>
                            <p className="text-slate-600 text-sm m-0 mt-1">
                                Clients trust freelancers with their own domain. Hostinger starts at $2.99/mo.
                            </p>
                        </div>
                        <a
                            href="https://www.hostinger.com/?REFERRALCODE=O2GMOMER86HE"
                            target="_blank"
                            rel="sponsored noopener noreferrer"
                            className="whitespace-nowrap inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm"
                        >
                            Get Hostinger <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                </div>
            </section>

            {/* SEO CONTENT */}
            <section className="px-4 pb-12">
                <div className="container mx-auto max-w-4xl">
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 md:p-10">
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">
                            Free Invoice Generator for Freelancers — No Signup, No Watermark
                        </h2>
                        <p className="text-slate-600 mb-3">
                            The SideStackers free invoice generator is the simplest way for freelancers, contractors, and side
                            hustlers to create professional invoices in 2026. Fill in your details above, watch the live preview
                            update instantly, and download a clean PDF invoice — all without creating an account or paying anything.
                        </p>
                        <p className="text-slate-600 mb-8">
                            Unlike most free invoice tools that lock features behind a subscription or stamp their branding on your
                            invoice, this tool is genuinely free with no strings attached. Your invoice, your brand, your client.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-4 mb-10">
                            {[
                                { title: 'No Signup Required', text: 'Start creating your invoice immediately. No email, no account, no credit card — ever.' },
                                { title: 'No Watermark', text: 'Your PDF looks completely professional. No "Made with X" footer cluttering your invoice.' },
                                { title: 'Instant PDF Download', text: 'Click download and your invoice is ready in under a second. Works on any device.' },
                                { title: 'Multiple Currencies', text: 'USD, GBP, EUR, CAD, AUD, INR — invoice clients in any major currency.' },
                            ].map((card) => (
                                <div key={card.title} className="bg-slate-50 rounded-xl p-5 border-l-[3px] border-emerald-500">
                                    <h4 className="font-bold text-slate-900 text-sm mb-1.5">{card.title}</h4>
                                    <p className="text-slate-600 text-sm m-0">{card.text}</p>
                                </div>
                            ))}
                        </div>

                        <h3 className="text-xl font-bold text-slate-900 mb-4">How to Create a Freelance Invoice (Step by Step)</h3>
                        <div className="space-y-3 mb-10">
                            {howToSteps.map((step, i) => (
                                <p key={step.name} className="text-slate-600 text-sm m-0">
                                    <strong className="text-slate-900">Step {i + 1} — {step.name}:</strong> {step.text}
                                </p>
                            ))}
                        </div>

                        <h3 className="text-xl font-bold text-slate-900 mb-3">What Should a Freelance Invoice Include?</h3>
                        <p className="text-slate-600 text-sm mb-2">
                            A professional freelance invoice should always include: your name and contact details, your client&apos;s
                            name and contact details, a unique invoice number, the invoice date, a clear payment due date, an
                            itemized list of services with quantities and rates, the total amount due, your payment details (bank
                            account, PayPal, etc.), and any relevant tax information.
                        </p>
                        <p className="text-slate-600 text-sm mb-8">
                            Missing any of these elements can delay payment or create confusion. This invoice generator prompts you
                            for all of them automatically.
                        </p>

                        <h3 className="text-xl font-bold text-slate-900 mb-3">When Should You Send a Freelance Invoice?</h3>
                        <p className="text-slate-600 text-sm mb-0">
                            Send your invoice as soon as you complete the work or reach a project milestone — not days later.
                            Delayed invoicing signals to clients that payment isn&apos;t urgent. For large projects, invoice 50%
                            upfront before starting and the remaining 50% upon delivery. This protects you from non-payment and
                            improves your cash flow. Not sure what to charge in the first place? Use our{' '}
                            <Link href="/freelance-rate-calculator" className="text-emerald-600 font-semibold hover:underline">
                                freelance rate calculator
                            </Link>{' '}
                            to set your rate, and see our{' '}
                            <Link href="/blog/freelance-contract-template" className="text-emerald-600 font-semibold hover:underline">
                                free contract template
                            </Link>{' '}
                            to protect the payment terms you put on this invoice.
                        </p>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="px-4 pb-16">
                <div className="container mx-auto max-w-4xl">
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 md:p-10">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
                        <div className="divide-y divide-slate-100">
                            {faqs.map((faq) => (
                                <div key={faq.question} className="py-4">
                                    <h3 className="font-bold text-slate-900 text-sm mb-1.5">{faq.question}</h3>
                                    <p className="text-slate-600 text-sm m-0">{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* LEAD MAGNET */}
            <section className="px-4 pb-20">
                <div className="container mx-auto max-w-4xl">
                    <LeadMagnetBox />
                </div>
            </section>
        </div>
    );
}
