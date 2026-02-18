'use client';

import Script from 'next/script';
import { Check } from 'lucide-react';

interface NewsletterProps {
    className?: string;
    title?: string;
    description?: string;
}

export function Newsletter({
    className = "",
    title = "Get weekly income-building tips",
    description = "Join freelancers getting strategies to earn $500-$5K/month without the fluff."
}: NewsletterProps) {
    return (
        <section className={`px-4 pb-20 ${className}`}>
            <div className="container mx-auto max-w-5xl">
                <div className="relative overflow-hidden bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500 rounded-3xl p-8 text-white shadow-xl shadow-emerald-500/20">
                    <div className="pointer-events-none absolute -top-16 right-0 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
                    <div className="pointer-events-none absolute -bottom-16 left-0 h-44 w-44 rounded-full bg-white/20 blur-2xl" />
                    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
                        <div className="text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
                                Newsletter
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold mt-4">
                                {title}
                            </h2>
                            <p className="text-emerald-100 mt-4 text-lg">
                                {description}
                            </p>
                            <p className="mt-2 text-sm text-emerald-100/70 italic">
                                Results vary. Income figures represent possibilities, not guarantees.
                            </p>
                            <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm text-emerald-50 lg:justify-start">
                                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1">
                                    <Check className="h-4 w-4" />
                                    Weekly insights
                                </span>
                                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1">
                                    <Check className="h-4 w-4" />
                                    Free tools
                                </span>
                                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1">
                                    <Check className="h-4 w-4" />
                                    Unsubscribe anytime
                                </span>
                            </div>
                        </div>

                        <div className="flex justify-center lg:justify-end">
                            <div className="w-full max-w-[560px] space-y-3">
                                <div className="text-center text-sm text-emerald-50 lg:text-left">
                                    Get free guides and strategies delivered weekly.
                                </div>
                                <div className="text-xs text-emerald-100/70 italic space-y-1 text-center lg:text-left">
                                    <p>By subscribing you agree to receive emails from SideStackers</p>
                                    <p>You can unsubscribe anytime</p>
                                    <p>Income examples shown on this site represent potential outcomes, not typical results</p>
                                </div>
                                <div className="rounded-2xl bg-white/10 border border-white/20 p-3 backdrop-blur-sm">
                                    <Script
                                        src="https://subscribe-forms.beehiiv.com/embed.js"
                                        strategy="afterInteractive"
                                    />
                                    <iframe
                                        title="SideStackers newsletter signup"
                                        src="https://subscribe-forms.beehiiv.com/ac803ddd-e4e1-4427-910a-b868a950846c"
                                        className="beehiiv-embed w-full"
                                        data-test-id="beehiiv-embed"
                                        frameBorder="0"
                                        scrolling="no"
                                        style={{
                                            height: '351px',
                                            margin: 0,
                                            borderRadius: 0,
                                            backgroundColor: 'transparent',
                                            boxShadow: '0 0 #0000',
                                            maxWidth: '100%',
                                        }}
                                    />
                                    <Script
                                        src="https://subscribe-forms.beehiiv.com/attribution.js"
                                        strategy="afterInteractive"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
