import { Metadata } from 'next';
import { rates } from '@/data/rates';
import { FreelanceRateCalculator } from '@/components/tools/FreelanceRateCalculator';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, TrendingUp, DollarSign, ArrowRight, BookOpen, MapPin, Briefcase, Award, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LeadMagnetBox } from '@/components/LeadMagnetBox';

export const metadata: Metadata = {
    title: 'Virtual Assistant Rates (2026): Hub & Local Pricing',
    description: 'Calculate and compare virtual assistant rates across experience levels, specializations, and 20+ major US cities. Find exactly what to charge.',
    alternates: { canonical: 'https://www.sidestackers.com/rates/virtual-assistant' }
};

const topCities = [
    { name: 'New York', slug: 'new-york', rate: '$25-35/hr', multiplier: 1.25 },
    { name: 'Los Angeles', slug: 'los-angeles', rate: '$22-30/hr', multiplier: 1.20 },
    { name: 'San Francisco', slug: 'san-francisco', rate: '$25-35/hr', multiplier: 1.30 },
    { name: 'Chicago', slug: 'chicago', rate: '$20-28/hr', multiplier: 1.05 },
    { name: 'Austin', slug: 'austin', rate: '$22-30/hr', multiplier: 1.15 },
    { name: 'Miami', slug: 'miami', rate: '$20-28/hr', multiplier: 1.10 }
];

export default function VirtualAssistantHub() {
    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-16">
            <div className="max-w-[720px] mx-auto px-4 md:px-0 space-y-16">

                {/* Hero Section */}
                <div className="text-center space-y-4">
                    <Badge variant="secondary" className="bg-emerald-100/50 text-emerald-800 hover:bg-emerald-100/80 transition-colors pointer-events-none mb-2">Freelance Pricing Data</Badge>
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">Virtual Assistant Rates</h1>
                    <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">Calculate exact VA rates, view geographic differences, and find out what to charge for specific services.</p>
                </div>

                {/* Calculator Embed */}
                <section className="scroll-mt-24">
                    <FreelanceRateCalculator
                        profession="Virtual Assistant"
                        defaultHours={25}
                        defaultIncome={60000}
                        hideHeader={true}
                        className="ring-1 ring-slate-200 shadow-xl rounded-3xl bg-white p-6 md:p-8"
                    />
                </section>

                <LeadMagnetBox />

                {/* Blog Post Cross-Link CTA */}
                <section className="bg-gradient-to-br from-emerald-50 to-sky-50 rounded-3xl p-8 md:p-10 border border-emerald-200/60 shadow-sm">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center shrink-0">
                            <BookOpen className="w-6 h-6 text-emerald-700" />
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-slate-900 !mt-0">📚 Complete Virtual Assistant Pricing Guide</h3>
                            <p className="text-slate-600">This hub gives you quick data. For the complete 3,500-word guide including:</p>
                            <ul className="text-slate-700 space-y-2 text-sm">
                                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" /> Step-by-step rate calculation formula</li>
                                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" /> Hourly vs Retainer pricing strategies</li>
                                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" /> Common pricing mistakes to avoid</li>
                                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" /> Where to find high-paying clients</li>
                            </ul>
                            <Button asChild className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-5 text-base rounded-xl font-bold border-none shadow-md">
                                <Link href="/blog/virtual-assistant-rates">
                                    Read Complete Guide <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

                {/* Rates by Location (Geo Pages) */}
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <MapPin className="w-6 h-6 text-emerald-600" />
                        <h2 className="text-2xl font-bold text-slate-900 !m-0">VA Rates by Location</h2>
                    </div>
                    <p className="text-slate-600 mb-6">Rates fluctuate heavily based on the client's local market. View local pricing data for top US cities.</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {topCities.map(city => (
                            <Link key={city.slug} href={`/rates/virtual-assistant/${city.slug}`} className="group p-5 bg-white border border-slate-200 rounded-2xl hover:border-emerald-500 hover:shadow-md transition-all duration-200">
                                <h3 className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors flex items-center gap-1">{city.name} <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" /></h3>
                                <p className="text-slate-500 text-sm mt-1 mb-0">Base: {city.rate}</p>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Rates by Experience Level */}
                <section>
                    <div className="flex items-center gap-3 mb-6 border-t border-slate-200 pt-16">
                        <Award className="w-6 h-6 text-emerald-600" />
                        <h2 className="text-2xl font-bold text-slate-900 !m-0">Rates by Experience Level</h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full border-collapse bg-white border border-slate-200 shadow-sm rounded-xl overflow-hidden">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 border-b">Level</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 border-b">Years</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 border-b">Hourly Rate</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                <tr className="hover:bg-slate-50"><td className="px-6 py-4 font-medium text-slate-900">Beginner</td><td className="px-6 py-4 text-slate-600">0-2</td><td className="px-6 py-4 text-slate-600">$15-25/hr</td></tr>
                                <tr className="hover:bg-slate-50"><td className="px-6 py-4 font-medium text-slate-900">Intermediate</td><td className="px-6 py-4 text-slate-600">2-5</td><td className="px-6 py-4 text-slate-600">$25-40/hr</td></tr>
                                <tr className="hover:bg-slate-50"><td className="px-6 py-4 font-bold text-emerald-700">Expert</td><td className="px-6 py-4 text-emerald-700">5-10</td><td className="px-6 py-4 text-emerald-700 font-bold">$40-60/hr</td></tr>
                                <tr className="hover:bg-slate-50"><td className="px-6 py-4 font-medium text-slate-900">Specialist</td><td className="px-6 py-4 text-slate-600">10+</td><td className="px-6 py-4 text-slate-600">$60-85/hr</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="flex gap-4 mt-4">
                        <Link href="/rates/virtual-assistant/beginner" className="text-emerald-600 hover:text-emerald-800 text-sm font-bold flex items-center gap-1">Beginner Guide <ArrowRight className="w-3 h-3" /></Link>
                        <Link href="/rates/virtual-assistant/intermediate" className="text-emerald-600 hover:text-emerald-800 text-sm font-bold flex items-center gap-1">Intermediate Guide <ArrowRight className="w-3 h-3" /></Link>
                        <Link href="/rates/virtual-assistant/expert" className="text-emerald-600 hover:text-emerald-800 text-sm font-bold flex items-center gap-1">Expert Guide <ArrowRight className="w-3 h-3" /></Link>
                    </div>
                </section>

                {/* Service Type Breakdown Table */}
                <section>
                    <div className="flex items-center gap-3 mb-6 border-t border-slate-200 pt-16">
                        <Briefcase className="w-6 h-6 text-emerald-600" />
                        <h2 className="text-2xl font-bold text-slate-900 !m-0">Service Type Breakdown</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full border-collapse bg-white border border-slate-200 shadow-sm rounded-xl overflow-hidden">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 border-b">Service Focus</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 border-b">Average Hourly Range</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 border-b">Typical Retainer (20h)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                <tr className="hover:bg-slate-50"><td className="px-6 py-4 font-medium text-slate-900">General Admin & Email</td><td className="px-6 py-4 text-slate-600">$15-25/hr</td><td className="px-6 py-4 text-slate-600">$400/mo</td></tr>
                                <tr className="hover:bg-slate-50"><td className="px-6 py-4 font-medium text-slate-900">Social Media & Canva</td><td className="px-6 py-4 text-slate-600">$20-35/hr</td><td className="px-6 py-4 text-slate-600">$600/mo</td></tr>
                                <tr className="hover:bg-slate-50"><td className="px-6 py-4 font-medium text-slate-900">Bookkeeping</td><td className="px-6 py-4 text-slate-600">$25-50/hr</td><td className="px-6 py-4 text-slate-600">$800/mo</td></tr>
                                <tr className="hover:bg-emerald-50/50 bg-emerald-50/20"><td className="px-6 py-4 font-bold text-emerald-800">Executive Assistance</td><td className="px-6 py-4 text-emerald-800 font-medium">$35-65/hr</td><td className="px-6 py-4 text-emerald-800 font-bold">$1,000/mo</td></tr>
                                <tr className="hover:bg-slate-50"><td className="px-6 py-4 font-medium text-slate-900">Marketing Automation</td><td className="px-6 py-4 text-slate-600">$40-80/hr</td><td className="px-6 py-4 text-slate-600">$1,200/mo</td></tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Real Case Studies */}
                <section>
                    <div className="flex items-center gap-3 mb-6 border-t border-slate-200 pt-16">
                        <TrendingUp className="w-6 h-6 text-emerald-600" />
                        <h2 className="text-2xl font-bold text-slate-900 !m-0">Real VA Income Profiles</h2>
                    </div>
                    <div className="space-y-6">
                        <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <h4 className="m-0 text-lg font-bold text-slate-900 flex items-center gap-2"><Briefcase className="w-5 h-5 text-emerald-600" /> Client: Marketing Agency</h4>
                            <div className="mt-4 grid grid-cols-2 gap-4">
                                <div><p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Role</p><p className="font-medium text-slate-900">Project Coordinator</p></div>
                                <div><p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Rate</p><p className="font-bold text-emerald-700">$35/hour</p></div>
                            </div>
                            <p className="text-slate-600 text-sm mt-4 border-t border-slate-100 pt-4">Managing Asana boards, coordinating with freelance writers, and pulling weekly reporting metrics. 15 hours/week retainer.</p>
                        </div>
                        <div className="p-6 rounded-2xl border border-emerald-200 bg-emerald-50/50 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">High Income Skill</div>
                            <h4 className="m-0 text-lg font-bold text-slate-900 flex items-center gap-2"><Briefcase className="w-5 h-5 text-emerald-600" /> Client: Online Course Creator</h4>
                            <div className="mt-4 grid grid-cols-2 gap-4">
                                <div><p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Role</p><p className="font-medium text-slate-900">Tech Implementation VA</p></div>
                                <div><p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Rate</p><p className="font-bold text-emerald-700">$65/hour</p></div>
                            </div>
                            <p className="text-slate-600 text-sm mt-4 border-t border-emerald-100 pt-4">Building Zapier automations, setting up ConvertKit templates, and managing Kajabi course uploads. Highly specialized.</p>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
}
