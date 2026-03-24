import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, BookOpen, MapPin, TrendingUp, Building2, CheckCircle, ArrowRight } from 'lucide-react';
import { FreelanceRateCalculator } from '@/components/tools/FreelanceRateCalculator';
import { Button } from '@/components/ui/button';

// Mock DB for the first 3 cities. In production this would come from rates-database.json
const geoDatabase: Record<string, { name: string, state: string, baseMultiplier: number, costOfLiving: string, localDemand: string, medianWageBase: number }> = {
    'new-york': { name: 'New York City', state: 'NY', baseMultiplier: 1.25, costOfLiving: 'Very High', localDemand: 'High (Agency, Finance, Media)', medianWageBase: 65000 },
    'los-angeles': { name: 'Los Angeles', state: 'CA', baseMultiplier: 1.20, costOfLiving: 'Very High', localDemand: 'High (Entertainment, Tech, E-commerce)', medianWageBase: 62000 },
    'san-francisco': { name: 'San Francisco', state: 'CA', baseMultiplier: 1.30, costOfLiving: 'Extremely High', localDemand: 'Very High (Tech Startups, VC)', medianWageBase: 75000 }
};

export function generateStaticParams() {
    return Object.keys(geoDatabase).map(location => ({ location }));
}

export function generateMetadata({ params }: { params: { location: string } }): Metadata {
    const geo = geoDatabase[params.location as keyof typeof geoDatabase];
    if (!geo) return {};

    return {
        title: `Virtual Assistant Rates in ${geo.name}, ${geo.state} (2026)`,
        description: `How much does a virtual assistant cost in ${geo.name}? View local VA hourly rates, retainer pricing, and average salaries for ${geo.name} assistants.`,
        alternates: { canonical: `https://www.sidestackers.com/rates/virtual-assistant/${params.location}` }
    };
}

export default function VAGeoPage({ params }: { params: { location: string } }) {
    const geo = geoDatabase[params.location as keyof typeof geoDatabase];

    if (!geo) {
        notFound();
    }

    const calcLow = Math.round(15 * geo.baseMultiplier);
    const calcMid = Math.round(35 * geo.baseMultiplier);
    const calcHigh = Math.round(85 * geo.baseMultiplier);

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-16">
            <div className="max-w-[720px] mx-auto px-4 md:px-0 space-y-12">

                <Link href="/rates/virtual-assistant" className="inline-flex items-center gap-2 text-slate-500 hover:text-emerald-700 transition-colors font-medium">
                    <ArrowLeft className="w-4 h-4" /> Back to VA Pricing Hub
                </Link>

                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-emerald-700 bg-emerald-100/50 w-fit px-3 py-1 rounded-full text-sm font-bold border border-emerald-200">
                        <MapPin className="w-4 h-4" /> Local Pricing Data
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">Virtual Assistant Rates in {geo.name}</h1>
                    <p className="text-lg text-slate-600">Because {geo.name} has a {geo.costOfLiving.toLowerCase()} cost of living, local virtual assistants charge a {Math.round((geo.baseMultiplier - 1) * 100)}% premium compared to the national average.</p>
                </div>

                {/* Localized Calculator */}
                <section>
                    <FreelanceRateCalculator
                        profession={`Virtual Assistant (${geo.name})`}
                        defaultHours={25}
                        defaultIncome={geo.medianWageBase}
                        hideHeader={true}
                        className="ring-1 ring-slate-200 shadow-xl rounded-3xl bg-white p-6 md:p-8"
                    />
                </section>

                {/* Local Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 text-center">
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Local Low</p>
                        <p className="text-2xl font-black text-slate-900">${calcLow}<span className="text-sm font-normal text-slate-400">/hr</span></p>
                    </div>
                    <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 text-center">
                        <p className="text-xs text-emerald-700 font-bold uppercase tracking-wider mb-1">Average</p>
                        <p className="text-2xl font-black text-emerald-800">${calcMid}<span className="text-sm font-normal text-emerald-600/60">/hr</span></p>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-slate-200 text-center">
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Specialist</p>
                        <p className="text-2xl font-black text-slate-900">${calcHigh}<span className="text-sm font-normal text-slate-400">/hr</span></p>
                    </div>
                    <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 text-center">
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Demand</p>
                        <p className="text-lg font-bold text-white leading-tight mt-1">{geo.localDemand.split(' ')[0]}</p>
                    </div>
                </div>

                {/* Geo Schema */}
                <script type="application/ld+json">{`
                {
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": [{
                        "@type": "Question",
                        "name": "How much does a virtual assistant cost in ${geo.name}?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "In ${geo.name}, virtual assistant rates range from $${calcLow} to $${calcHigh} per hour. The average intermediate VA charges around $${calcMid}/hour. Specialized executive assistants in ${geo.name} can charge over $${calcHigh}/hour due to the local cost of living."
                        }
                    }]
                }
                `}</script>

                <div className="prose prose-slate max-w-none bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                    <h2 className="!mt-0 flex items-center gap-3"><Building2 className="w-6 h-6 text-slate-400" /> Why {geo.name} Rates Are Different</h2>
                    <p>When hiring a freelance virtual assistant located in {geo.name}, {geo.state}, expect to pay <strong>{Math.round((geo.baseMultiplier - 1) * 100)}% more</strong> than the national average.</p>
                    <p>This localized premium exists for two reasons:</p>
                    <ul>
                        <li><strong>Cost of Living:</strong> {geo.name} is a {geo.costOfLiving.toLowerCase()} cost of living area. A freelancer must charge enough to cover local rent, workspace, and operational costs.</li>
                        <li><strong>Local Market Demand:</strong> There is {geo.localDemand.toLowerCase()} for skilled operations talent, which drives up average rates.</li>
                    </ul>
                    <p className="font-medium text-slate-900 bg-slate-50 p-4 border-l-4 border-emerald-500 rounded-r-lg"><strong>Tip for clients:</strong> If you are based in {geo.name} but your business does not require on-site or timezone-strict support, you can hire virtual assistants from lower-cost tier cities to reduce your hourly spend by 20-30%.</p>
                </div>

                {/* Cross-Link CTA to Master Blog */}
                <section className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 md:p-10 shadow-xl border border-slate-700">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center shrink-0 border border-slate-600">
                            <BookOpen className="w-6 h-6 text-emerald-400" />
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-white !mt-0">Read the Full 2026 VA Pricing Guide</h3>
                            <p className="text-slate-300">Local pricing is just one factor. If you want to see exactly how to structure retainer packages, handle taxes, and avoid undercharging, read our full 3,500-word guide.</p>
                            <Button asChild className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 px-6 py-5 text-base rounded-xl font-bold border-none">
                                <Link href="/blog/virtual-assistant-rates">
                                    Read Complete Guide <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
}
