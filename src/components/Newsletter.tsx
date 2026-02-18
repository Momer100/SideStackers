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
        <section id="newsletter" className={`px-4 pb-12 ${className}`}>
            <div className="container mx-auto max-w-5xl">
                <div className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-500 to-sky-600 rounded-[2rem] p-1 text-white shadow-2xl shadow-emerald-500/20">

                    {/* Decorative Elements */}
                    <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-emerald-400/20 blur-3xl" />

                    <div className="relative rounded-[1.8rem] bg-slate-900/10 backdrop-blur-sm p-6 md:p-10 lg:p-12">
                        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">

                            {/* Left Column: Lead Magnet Visual */}
                            <div className="relative space-y-6 text-center lg:text-left">
                                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] backdrop-blur-md">
                                    <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                    Free Resource
                                </div>

                                <div className="space-y-3">
                                    <h2 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight">
                                        {title}
                                    </h2>
                                    <p className="text-lg text-emerald-50/90 leading-relaxed max-w-lg mx-auto lg:mx-0">
                                        {description}
                                    </p>
                                </div>

                                <div className="relative group mx-auto lg:mx-0 max-w-sm lg:max-w-none">
                                    {/* Mockup Container - Scaled Down */}
                                    <div className="relative rounded-xl border border-white/20 bg-white/5 p-1.5 shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]">
                                        <img
                                            src="/images/income-tracker-mockup.png"
                                            alt="SideStackers Income Tracker Spreadsheet"
                                            className="rounded-lg shadow-inner w-full h-auto max-w-[320px] mx-auto lg:mx-0"
                                        />
                                        {/* Badge Overlay */}
                                        <div className="absolute -bottom-2 -right-2 rounded-xl bg-white p-2 shadow-lg lg:-bottom-4 lg:-right-4">
                                            <div className="flex items-center gap-2">
                                                <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-emerald-500/10">
                                                    <img src="/sidestackers.png" alt="Logo" className="h-5 w-5" />
                                                </div>
                                                <div className="text-left">
                                                    <p className="text-[8px] font-bold uppercase tracking-wider text-slate-400">Verified</p>
                                                    <p className="text-xs font-bold text-slate-900">100% Free</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-4 text-xs font-medium text-emerald-50">
                                    <span className="flex items-center gap-2">
                                        <Check className="h-3.5 w-3.5 text-emerald-300" />
                                        Instant Access
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                                        No Spam
                                    </span>
                                </div>
                            </div>

                            {/* Right Column: Masked Iframe Form */}
                            <div className="relative flex flex-col items-center lg:items-end">
                                <div className="w-full max-w-[560px] space-y-4">
                                    <div className="rounded-[2rem] bg-white p-6 md:p-10 shadow-2xl shadow-emerald-950/20">
                                        <h3 className="text-xl font-bold text-slate-900 mb-1 text-center">Claim your free copy</h3>
                                        <p className="text-slate-500 mb-6 text-center text-sm">Enter your email to receive the income tracker and join the newsletter.</p>

                                        {/* VISUAL MASK: Stabilized layout with CSS Scaling */}
                                        <div className="relative h-[180px] w-full overflow-hidden rounded-xl border border-slate-100 bg-slate-50/50 p-0 shadow-inner">
                                            <Script
                                                src="https://subscribe-forms.beehiiv.com/embed.js"
                                                strategy="afterInteractive"
                                            />
                                            <iframe
                                                title="SideStackers newsletter signup"
                                                src="https://subscribe-forms.beehiiv.com/ac803ddd-e4e1-4427-910a-b868a950846c"
                                                className="beehiiv-embed absolute w-full"
                                                data-test-id="beehiiv-embed"
                                                frameBorder="0"
                                                scrolling="no"
                                                style={{
                                                    height: '400px',
                                                    width: '100%',
                                                    top: '-195px', // Lowered offset to pull Subscribe button back in
                                                    margin: 0,
                                                    backgroundColor: 'transparent',
                                                    transform: 'scale(1.15)', // Horizontal expansion without affecting layout
                                                    transformOrigin: 'top center',
                                                }}
                                            />
                                        </div>

                                        <div className="mt-4 flex items-center gap-2 text-[10px] text-slate-400 italic justify-center lg:justify-start">
                                            <ShieldCheck className="h-3.5 w-3.5" />
                                            <span>Unsubscribe anytime. Privacy protected.</span>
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
