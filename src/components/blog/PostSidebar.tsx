'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { promotedItems, gumroadUrl, type PromotedItem } from '@/lib/promos';
import { LaunchOffer } from '@/components/LaunchOffer';

function trackClick(item: PromotedItem, pathname: string) {
    if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'promo_sidebar_click', {
            event_category: 'Monetization',
            event_label: `${item.id}:${pathname}`,
        });
    }
}

export function PostSidebar() {
    const pathname = usePathname();

    return (
        <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 px-1">
                From SideStackers
            </p>
            {promotedItems.map((item) => {
                if (item.urgent) {
                    return <LaunchOffer key={item.id} variant="card" />;
                }
                const href =
                    item.kind === 'gumroad'
                        ? gumroadUrl(item.href, { medium: 'sidebar', campaign: pathname })
                        : item.href;
                const isExternal = item.kind === 'gumroad';
                const cardClass = item.highlight
                    ? 'block rounded-2xl bg-slate-900 border border-slate-700 p-5 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all no-underline'
                    : 'block rounded-2xl bg-white border border-slate-200 p-5 shadow-sm hover:border-emerald-300 hover:shadow-md hover:-translate-y-0.5 transition-all no-underline';
                const inner = (
                    <>
                        <span
                            className={
                                item.highlight
                                    ? 'inline-block text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 rounded-full px-2.5 py-1 mb-3'
                                    : 'inline-block text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700 rounded-full px-2.5 py-1 mb-3'
                            }
                        >
                            {item.badge}
                        </span>
                        <h4 className={`text-sm font-bold leading-snug !mt-0 !mb-1.5 ${item.highlight ? 'text-white' : 'text-slate-900'}`}>
                            {item.title}
                        </h4>
                        <p className={`text-xs leading-relaxed !mt-0 !mb-3 ${item.highlight ? 'text-slate-300' : 'text-slate-500'}`}>
                            {item.description}
                        </p>
                        {item.priceNote && (
                            <p className="text-xs font-semibold text-emerald-400 !mt-0 !mb-3">{item.priceNote}</p>
                        )}
                        <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${item.highlight ? 'text-emerald-300' : 'text-emerald-600'}`}>
                            {item.cta} <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                    </>
                );

                if (isExternal) {
                    return (
                        <a
                            key={item.id}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cardClass}
                            onClick={() => trackClick(item, pathname)}
                        >
                            {inner}
                        </a>
                    );
                }
                if (item.kind === 'anchor') {
                    return (
                        <a key={item.id} href={href} className={cardClass} onClick={() => trackClick(item, pathname)}>
                            {inner}
                        </a>
                    );
                }
                return (
                    <Link key={item.id} href={href} className={cardClass} onClick={() => trackClick(item, pathname)}>
                        {inner}
                    </Link>
                );
            })}
        </div>
    );
}
