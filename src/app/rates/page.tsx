import { Metadata } from 'next';
import { rates } from '@/data/rates';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Calculator, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Freelance Rate Calculator Directory (2026)',
    description: 'Find freelance rate calculators for 20+ professions including Video Editors, Graphic Designers, Copywriters, and more.',
    openGraph: {
        title: 'Freelance Rate Calculator Directory (2026)',
        description: 'Find freelance rate calculators for 20+ professions including Video Editors, Graphic Designers, Copywriters, and more.',
        type: 'website',
        url: 'https://www.sidestackers.com/rates',
    },
};

export default function RatesIndexPage() {
    const groupedRates = rates.reduce((acc, rate) => {
        // Basic grouping logic based on profession type (could be manually defined in data/rates.ts but we'll infer or just list all)
        // For now, let's just list them all grid style as "Popular Calculators"
        return acc;
    }, {});

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="bg-white border-b border-slate-200">
                <div className="container mx-auto px-4 py-4 max-w-6xl">
                    <nav className="text-sm text-slate-500 flex items-center gap-2">
                        <Link href="/" className="hover:text-emerald-600">Home</Link>
                        <span>/</span>
                        <span className="text-emerald-700 font-medium">Rate Calculators</span>
                    </nav>
                </div>
            </div>

            <main className="container mx-auto px-4 py-16 max-w-6xl space-y-16">
                <section className="text-center space-y-6 max-w-4xl mx-auto">
                    <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200">
                        Updated for 2026
                    </Badge>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                        Freelance Rate Calculators by Profession
                    </h1>
                    <p className="text-xl text-slate-600">
                        Browse our directory of profession-specific rate calculators. Find out exactly what peers are charging and calculate your sustainable floor.
                    </p>
                </section>

                <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {rates.map((rate) => (
                        <Link key={rate.slug} href={`/rates/${rate.slug}`} className="group block">
                            <Card className="h-full hover:border-emerald-200 hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-1">
                                <CardHeader>
                                    <CardTitle className="flex items-center justify-between text-slate-900 group-hover:text-emerald-700">
                                        {rate.profession}
                                        <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500" />
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-slate-500 mb-4 line-clamp-2">
                                        {rate.metaDescription}
                                    </p>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {rate.skills.slice(0, 3).map(skill => (
                                            <Badge key={skill} variant="secondary" className="bg-slate-100 text-slate-600 text-xs font-normal">
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-2 text-xs font-medium text-emerald-600 bg-emerald-50 w-fit px-3 py-1 rounded-full">
                                        <Calculator className="w-3 h-3" />
                                        Interactive Calculator
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </section>

                <section className="bg-slate-900 rounded-3xl p-8 md:p-12 text-center text-white">
                    <h2 className="text-3xl font-bold mb-4">Don't see your profession?</h2>
                    <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
                        Use our general freelance rate calculator to build your rate from scratch based on your income goals.
                    </p>
                    <Link
                        href="/freelance-rate-calculator"
                        className="inline-flex items-center justify-center bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 text-lg rounded-xl font-bold transition-colors"
                    >
                        Use General Calculator
                    </Link>
                </section>
            </main>
        </div>
    );
}
