'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { Gift, CheckCircle2, ShieldCheck } from 'lucide-react';

import { type ReactNode } from 'react';
import { GUMROAD_PRODUCTS, gumroadUrl } from '@/lib/promos';

interface LeadMagnetBoxProps {
    variant?: 'full' | 'compact';
    headline?: ReactNode;
    subheadline?: ReactNode;
}

export function LeadMagnetBox({
    variant = 'full',
    headline,
    subheadline,
}: LeadMagnetBoxProps) {
    const pathname = usePathname();
    // UTM-tagged Gumroad redirect so email-driven visits are attributable in Gumroad analytics
    const redirectUrl = gumroadUrl(GUMROAD_PRODUCTS.freeGuide.baseUrl, {
        medium: 'email-redirect',
        campaign: pathname,
    });
    const trackSubmit = () => {
        if (typeof window !== 'undefined' && (window as any).gtag) {
            (window as any).gtag('event', 'lead_magnet_submit', {
                event_category: 'Monetization',
                event_label: pathname,
            });
        }
    };
    if (variant === 'compact') {
        return (
            <div className="lead-magnet-box max-w-5xl w-full mx-auto my-10 rounded-[2rem] border-[3px] border-white bg-[linear-gradient(135deg,#667eea_0%,#764ba2_100%)] shadow-[0_20px_60px_rgba(102,126,234,0.3)] relative overflow-hidden group">
                <div className="absolute -right-16 -top-16 h-48 w-48 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute -left-16 -bottom-16 h-48 w-48 bg-purple-900/20 rounded-full blur-3xl" />

                <div className="relative z-10 p-8 md:p-10 text-center flex flex-col items-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md text-white mb-4 shadow-inner border border-white/30">
                        <Gift className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black text-white leading-tight tracking-tight mb-2">
                        {headline || (
                            <>Free Guide: Make Your First $500 in 14 Days</>
                        )}
                    </h3>
                    <p className="text-white/90 text-base md:text-lg font-medium mb-6 max-w-lg">
                        {subheadline || 'The exact 3-step playbook to land your first paying freelance client. Yours free.'}
                    </p>

                    {/* Native Kit Form - Compact */}
                    <div className="w-full max-w-[550px]">
                        <Script
                            src="https://f.convertkit.com/ckjs/ck.5.js"
                            strategy="afterInteractive"
                        />
                        <form
                            action="https://app.kit.com/forms/9112811/subscriptions"
                            className="seva-form formkit-form"
                            method="post"
                            onSubmit={trackSubmit}
                            data-sv-form="9112811"
                            data-uid="9a6c875227"
                            data-format="inline"
                            data-version="5"
                            data-options={JSON.stringify({
                                settings: {
                                    after_subscribe: {
                                        action: 'redirect',
                                        success_message: 'Success!',
                                        redirect_url: redirectUrl,
                                    },
                                    analytics: { google: null, fathom: null, facebook: null, segment: null, pinterest: null, sparkloop: null, googletagmanager: null },
                                    powered_by: { show: false, url: '' },
                                    recaptcha: { enabled: false },
                                    return_visitor: { action: 'show', custom_content: '' },
                                },
                                version: '5',
                            })}
                        >
                            <div data-style="clean">
                                <ul className="formkit-alert formkit-alert-error" data-element="errors" data-group="alert"></ul>
                                <div
                                    data-element="fields"
                                    data-stacked="false"
                                    className="flex flex-col sm:flex-row items-stretch gap-3"
                                >
                                    <div className="formkit-field flex-1">
                                        <input
                                            className="formkit-input w-full h-12 px-5 rounded-xl border-2 border-white/30 bg-white text-slate-900 text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-transparent transition-all shadow-inner"
                                            name="email_address"
                                            aria-label="Email Address"
                                            placeholder="Enter your email..."
                                            required
                                            type="email"
                                        />
                                    </div>
                                    <button
                                        data-element="submit"
                                        className="formkit-submit h-12 px-6 rounded-xl bg-[#FF6B35] hover:bg-[#FF4500] text-white font-bold text-sm whitespace-nowrap shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                                    >
                                        <div className="formkit-spinner hidden"><div></div><div></div><div></div></div>
                                        <span>Send Me the Free Guide →</span>
                                    </button>
                                </div>
                            </div>
                        </form>
                        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-white/80 font-medium">
                            <ShieldCheck className="w-4 h-4 text-emerald-300 flex-shrink-0" />
                            <p>100% free. No spam. Unsubscribe anytime.</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // === FULL VARIANT (Calculator pages) ===
    return (
        <div className="lead-magnet-box max-w-[900px] w-full mx-auto my-10 rounded-[2.5rem] border-[3px] border-white bg-[linear-gradient(135deg,#667eea_0%,#764ba2_100%)] shadow-[0_20px_60px_rgba(102,126,234,0.3)] relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 h-64 w-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/15 transition-all duration-700" />
            <div className="absolute -left-20 -bottom-20 h-64 w-64 bg-purple-900/20 rounded-full blur-3xl" />

            <div className="relative z-10 p-10 md:p-14 text-center flex flex-col items-center">
                <div className="space-y-4 max-w-2xl mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-white/20 backdrop-blur-md text-white mb-2 shadow-inner border border-white/30 mx-auto">
                        <Gift className="w-8 h-8" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black text-white leading-tight tracking-tight">
                        {headline || (
                            <>Your First $500 Starts Here — Get the <span className="text-amber-300 drop-shadow-sm">FREE</span> Guide</>
                        )}
                    </h2>
                    <p className="text-white/95 text-lg md:text-xl font-medium">
                        {subheadline || (
                            <>3 steps. 14 days. Your first freelance paycheck. Enter your email and we'll send the playbook straight to your inbox.</>
                        )}
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 py-4 border-y border-white/10 w-full max-w-3xl mb-10">
                    {['Find clients in 48 hrs', 'Land your first gig', '100% free'].map((benefit, i) => (
                        <div key={i} className="flex items-center gap-2.5 text-white font-semibold filter drop-shadow-sm">
                            <CheckCircle2 className="w-6 h-6 text-emerald-300 flex-shrink-0" />
                            <span>{benefit}</span>
                        </div>
                    ))}
                </div>

                <div className="w-full max-w-[700px]">
                    <Script
                        src="https://f.convertkit.com/ckjs/ck.5.js"
                        strategy="afterInteractive"
                    />
                    <form
                        action="https://app.kit.com/forms/9112811/subscriptions"
                        className="seva-form formkit-form"
                        method="post"
                        onSubmit={trackSubmit}
                        data-sv-form="9112811"
                        data-uid="9a6c875227"
                        data-format="inline"
                        data-version="5"
                        data-options={JSON.stringify({
                            settings: {
                                after_subscribe: {
                                    action: 'redirect',
                                    success_message: 'Success!',
                                    redirect_url: redirectUrl,
                                },
                                analytics: { google: null, fathom: null, facebook: null, segment: null, pinterest: null, sparkloop: null, googletagmanager: null },
                                powered_by: { show: false, url: '' },
                                recaptcha: { enabled: false },
                                return_visitor: { action: 'show', custom_content: '' },
                            },
                            version: '5',
                        })}
                    >
                        <div data-style="clean">
                            <ul className="formkit-alert formkit-alert-error" data-element="errors" data-group="alert"></ul>
                            <div
                                data-element="fields"
                                data-stacked="false"
                                className="flex flex-col sm:flex-row items-stretch gap-3"
                            >
                                <div className="formkit-field flex-1">
                                    <input
                                        className="formkit-input w-full h-14 px-5 rounded-2xl border-2 border-white/30 bg-white text-slate-900 text-base font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-transparent transition-all shadow-inner"
                                        name="email_address"
                                        aria-label="Email Address"
                                        placeholder="Enter your email..."
                                        required
                                        type="email"
                                    />
                                </div>
                                <button
                                    data-element="submit"
                                    className="formkit-submit h-14 px-8 rounded-2xl bg-[#FF6B35] hover:bg-[#FF4500] text-white font-bold text-base whitespace-nowrap shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                                >
                                    <div className="formkit-spinner hidden"><div></div><div></div><div></div></div>
                                    <span>Get the Free Playbook →</span>
                                </button>
                            </div>
                        </div>
                    </form>
                    <div className="mt-6 flex items-center justify-center gap-2 text-sm text-white/90 font-medium">
                        <ShieldCheck className="w-4 h-4 text-emerald-300 flex-shrink-0" />
                        <p>100% free. No spam. Unsubscribe anytime.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
