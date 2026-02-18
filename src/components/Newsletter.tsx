'use client';

import Script from 'next/script';
import { Check, ShieldCheck } from 'lucide-react';

interface NewsletterProps {
    className?: string;
    title?: string;
    description?: string;
}

export function Newsletter({
    className = "",
    title = "Stop Guessing. Start Earning.",
    description = "Get the Free Income Tracker Spreadsheet and weekly strategies to earn $500–$5,000/month."
}: NewsletterProps) {
    return (
        <section id="newsletter" className={`px-4 pb-20 ${className}`}>
            <div className="container mx-auto max-w-6xl">
                <div className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-500 to-sky-600 rounded-[2.5rem] p-1 text-white shadow-2xl shadow-emerald-500/20">

                    {/* Decorative Elements */}
                    <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />

                    <div className="relative rounded-[2.3rem] bg-slate-900/10 backdrop-blur-sm p-8 md:p-12 lg:p-16">
                        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

                            {/* Left Column: Lead Magnet Visual */}
                            <div className="relative space-y-8 text-center lg:text-left">
                                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur-md">
                                    <span className="flex h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                                    Free Resource
                                </div>

                                <div className="space-y-4">
                                    <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
                                        {title}
                                    </h2>
                                    <p className="text-xl text-emerald-50/90 leading-relaxed max-w-xl mx-auto lg:mx-0">
                                        {description}
                                    </p>
                                </div>

                                <div className="relative group mx-auto lg:mx-0 max-w-md lg:max-w-none">
                                    {/* Mockup Container */}
                                    <div className="relative rounded-2xl border border-white/20 bg-white/5 p-2 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                                        <img
                                            src="/images/income-tracker-mockup.png"
                                            alt="SideStackers Income Tracker Spreadsheet"
                                            className="rounded-xl shadow-inner w-full h-auto"
                                        />
                                        {/* Badge Overlay */}
                                        <div className="absolute -bottom-4 -right-4 rounded-2xl bg-white p-3 shadow-xl lg:-bottom-6 lg:-right-6">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-emerald-500/10">
                                                    <img src="/sidestackers.png" alt="Logo" className="h-6 w-6" />
                                                </div>
                                                <div className="text-left">
                                                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Verified Tool</p>
                                                    <p className="text-sm font-bold text-slate-900">100% Free</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 flex flex-wrap justify-center lg:justify-start gap-4 text-sm font-medium text-emerald-50">
                                    <span className="flex items-center gap-2">
                                        <Check className="h-4 w-4 text-emerald-300" />
                                        Instant Access
                                    </span>
                                    <span className="flex items-center gap-2 justify-center">
                                        <ShieldCheck className="h-4 w-4 text-emerald-300" />
                                        No Spam
                                    </span>
                                </div>
                            </div>

                            {/* Right Column: Masked Iframe Form */}
                            <div className="relative flex flex-col items-center lg:items-end">
                                <div className="w-full max-w-[500px] space-y-6">
                                    <div className="rounded-3xl bg-white p-8 shadow-2xl shadow-emerald-950/20 md:p-10">
                                        <h3 className="text-2xl font-bold text-slate-900 mb-2 text-center lg:text-left">Claim your free copy</h3>
                                        <p className="text-slate-500 mb-8 text-center lg:text-left text-sm md:text-base">Enter your email to receive the income tracker and join 2,000+ freelancers.</p>

                                        {/* VISUAL MASK: Cropping the Beehiiv Header */}
                                        <div className="relative h-[110px] w-full overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/50 p-0 shadow-inner">
                                            <Script
                                                src="https://subscribe-forms.beehiiv.com/embed.js"
                                                strategy="afterInteractive"
                                            />
                                            <iframe
                                                title="SideStackers newsletter signup"
                                                src="https://subscribe-forms.beehiiv.com/ac803ddd-e4e1-4427-910a-b868a950846c"
                                                className="beehiiv-embed absolute left-0 w-full"
                                                data-test-id="beehiiv-embed"
                                                frameBorder="0"
                                                scrolling="no"
                                                style={{
                                                    height: '400px',
                                                    top: '-228px', // Masking the Beehiiv header
                                                    margin: 0,
                                                    backgroundColor: 'transparent',
                                                    maxWidth: '100%',
                                                }}
                                            />
                                        </div>

                                        <div className="mt-6 flex items-center gap-3 text-[11px] text-slate-400 italic">
                                            <ShieldCheck className="h-4 w-4" />
                                            <span>By subscribing, you agree to our privacy policy. Unsubscribe anytime.</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 px-2 py-4">
                                        <div className="flex -space-x-3">
                                            {[1, 2, 3, 4].map(i => (
                                                <div key={i} className={`h-10 w-10 border-2 border-emerald-500 rounded-full bg-slate-200 flex items-center justify-center text-[10px] text-slate-600 font-bold overflow-hidden bg-cover bg-center`} style={{ backgroundImage: `url('https://i.pravatar.cc/150?u=${i}')` }}>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="text-sm text-emerald-50">
                                            <span className="font-bold">2,143 freelancers</span> joined this week
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
            <Script
                src="https://subscribe-forms.beehiiv.com/attribution.js"
                strategy="afterInteractive"
            />
        </section>
    );
}
