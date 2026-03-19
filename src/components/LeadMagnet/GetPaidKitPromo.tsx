"use client";

import Link from 'next/link';
import { Briefcase, Gift } from 'lucide-react';
export function GetPaidKitPromo() {
    return (
        <div className="my-10 overflow-hidden rounded-2xl border border-purple-200 bg-gradient-to-br from-white to-purple-50 shadow-sm transition-all hover:shadow-md">
            <div className="flex flex-col md:flex-row items-center p-6 md:p-8 gap-6 md:gap-8">

                <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 text-purple-600 shadow-inner">
                    <Briefcase className="w-8 h-8" />
                </div>

                <div className="flex-grow text-center md:text-left space-y-2">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 !mt-0 !mb-0">
                        Make $1,000 in Your First 30 Days as a Freelancer.
                    </h3>
                    <p className="text-gray-600 !mt-0 !mb-0">
                        The exact day-by-day system to land premium clients. Includes proposal templates, pricing formulas, and word-for-word scripts.
                    </p>
                    <p className="text-sm font-medium text-emerald-600 !mt-2 !mb-0 flex items-center justify-center md:justify-start gap-1">
                        <Gift className="w-4 h-4" /> 42% discount applied automatically (Limited uses)
                    </p>
                </div>

                <div className="flex-shrink-0 w-full md:w-auto">
                    <Link
                        href="https://momer8924.gumroad.com/l/uivyid/30DAYS"
                        onClick={() => {
                            if (typeof window !== 'undefined' && (window as any).gtag) {
                                (window as any).gtag('event', 'click', {
                                    event_category: 'Monetization',
                                    event_label: '1K_30Days_InContent',
                                });
                            }
                        }}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full text-center px-6 py-3.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-sm hover:shadow-md transition-all duration-200 no-underline whitespace-nowrap"
                    >
                        Unlock the $1K Playbook (42% Off) &rarr;
                    </Link>
                </div>

            </div>
        </div>
    );
}
