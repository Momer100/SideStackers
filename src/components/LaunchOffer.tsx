'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Flame, ArrowRight, Clock, X } from 'lucide-react';
import { GUMROAD_PRODUCTS, LAUNCH_ENDS_AT } from '@/lib/promos';

const { paidPlaybook } = GUMROAD_PRODUCTS;
const savings = paidPlaybook.listPrice - paidPlaybook.price;

const DISMISS_KEY = 'launchBarDismissed';

function trackClick(label: string) {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', 'launch_offer_click', {
      event_category: 'Monetization',
      event_label: label,
    });
  }
}

/**
 * Live countdown to LAUNCH_ENDS_AT. Renders a stable placeholder on the server / first paint so
 * hydration matches, then ticks every second on the client. Shows "ending soon" once expired.
 */
export function CountdownText({ className }: { className?: string }) {
  const [parts, setParts] = useState<{ d: number; h: number; m: number; s: number } | null>(null);

  useEffect(() => {
    const tick = () => {
      const diff = LAUNCH_ENDS_AT - Date.now();
      if (diff <= 0) {
        setParts({ d: 0, h: 0, m: 0, s: 0 });
        return;
      }
      setParts({
        d: Math.floor(diff / 86_400_000),
        h: Math.floor((diff % 86_400_000) / 3_600_000),
        m: Math.floor((diff % 3_600_000) / 60_000),
        s: Math.floor((diff % 60_000) / 1_000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (!parts || (parts.d === 0 && parts.h === 0 && parts.m === 0 && parts.s === 0)) {
    return (
      <span className={className} suppressHydrationWarning>
        ending soon
      </span>
    );
  }

  const { d, h, m, s } = parts;
  return (
    <span className={`tabular-nums ${className ?? ''}`} suppressHydrationWarning>
      {d > 0 ? `${d}d ` : ''}
      {h}h {m}m {s}s
    </span>
  );
}

/**
 * Shared urgent launch promo driven entirely by promos.ts. Two variants:
 *  - "bar":  slim, full-width, for the sitewide sticky announcement bar (dismissible).
 *  - "card": for the blog sidebar (desktop) and the in-post mobile slot.
 * CTA always funnels to the /1k-playbook sales page.
 */
export function LaunchOffer({
  variant = 'card',
  dismissible = false,
}: {
  variant?: 'bar' | 'card';
  dismissible?: boolean;
}) {
  const [dismissed, setDismissed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    if (dismissible && typeof window !== 'undefined' && localStorage.getItem(DISMISS_KEY) === '1') {
      setDismissed(true);
    }
  }, [dismissible]);

  if (variant === 'bar') {
    if (dismissed) return null;
    return (
      <div className="relative w-full bg-gradient-to-r from-rose-600 via-red-600 to-rose-600 text-white">
        <Link
          href="/1k-playbook"
          onClick={() => trackClick('bar')}
          className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 px-10 py-2 text-center text-sm font-semibold no-underline"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide motion-safe:animate-pulse">
            <Flame className="h-3.5 w-3.5" /> Limited-time launch
          </span>
          <span>
            The $1K Playbook{' '}
            <span className="text-white/70 line-through">${paidPlaybook.listPrice}</span>{' '}
            <span className="font-extrabold">${paidPlaybook.price}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> ends in <CountdownText />
          </span>
          <span className="inline-flex items-center gap-1 font-bold underline underline-offset-2">
            Get it <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
        {dismissible && ready && (
          <button
            type="button"
            aria-label="Dismiss launch offer"
            onClick={() => {
              setDismissed(true);
              if (typeof window !== 'undefined') localStorage.setItem(DISMISS_KEY, '1');
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    );
  }

  // card variant
  return (
    <Link
      href="/1k-playbook"
      onClick={() => trackClick('card')}
      className="block rounded-2xl border-2 border-rose-500/40 bg-slate-900 p-5 text-white shadow-lg transition-all hover:-translate-y-0.5 hover:border-rose-400/70 hover:shadow-xl no-underline"
    >
      <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white motion-safe:animate-pulse">
        <Flame className="h-3 w-3" /> Limited-time launch
      </span>
      <h4 className="!mt-3 !mb-1.5 text-sm font-bold leading-snug text-white">
        Make $1,000 in Your First 30 Days
      </h4>
      <p className="!mt-0 !mb-3 text-xs leading-relaxed text-slate-300">
        The day-by-day system to land premium clients — scripts, proposal templates &amp; pricing formulas.
      </p>
      <div className="!mt-0 !mb-2 flex items-baseline gap-2">
        <span className="text-sm text-slate-400 line-through">${paidPlaybook.listPrice}</span>
        <span className="text-2xl font-extrabold text-white">${paidPlaybook.price}</span>
        <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
          save ${savings}
        </span>
      </div>
      <p className="!mt-0 !mb-3 inline-flex items-center gap-1 text-xs font-semibold text-rose-300">
        <Clock className="h-3.5 w-3.5" /> Launch price ends in <CountdownText />
      </p>
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
        Get the Playbook <ArrowRight className="h-3.5 w-3.5" />
      </span>
    </Link>
  );
}
