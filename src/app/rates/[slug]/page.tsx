import { Metadata } from 'next';
import { rates } from '@/data/rates';
import { FreelanceRateCalculator } from '@/components/tools/FreelanceRateCalculator';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, TrendingUp, DollarSign, ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LeadMagnetBox } from '@/components/LeadMagnetBox';

export async function generateStaticParams() {
    return rates.map((rate) => ({
        slug: rate.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const rate = rates.find((r) => r.slug === slug);

    if (!rate) {
        return {
            title: 'Rate Guide Not Found',
        };
    }

    return {
        title: rate.title,
        description: rate.metaDescription,
        openGraph: {
            title: rate.title,
            description: rate.metaDescription,
            type: 'article',
            url: `https://www.sidestackers.com/rates/${rate.slug}`,
        },
        alternates: {
            canonical: `https://www.sidestackers.com/rates/${rate.slug}`,
        },
    };
}

export default async function RatePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const rate = rates.find((r) => r.slug === slug);

    if (!rate) {
        notFound();
    }

    const relatedRates = rates.filter((r) => rate.relatedSlugs?.includes(r.slug));

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: rate.title,
        description: rate.metaDescription,
        author: {
            '@type': 'Organization',
            name: 'SideStackers',
        },
        publisher: {
            '@type': 'Organization',
            name: 'SideStackers',
            logo: {
                '@type': 'ImageObject',
                url: 'https://www.sidestackers.com/sidestackers.png',
            },
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `https://www.sidestackers.com/rates/${rate.slug}`,
        },
    };

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: rate.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    };

    const howToSchema = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: `How to Calculate Your Freelance ${rate.profession} Rate`,
        description: `How to set a profitable freelance ${rate.profession} rate in 2026, benchmarked against the $${rate.hourly_low}-$${rate.hourly_high}/hr market range.`,
        step: [
            {
                '@type': 'HowToStep',
                name: `Benchmark the ${rate.profession} market rate`,
                text: `Freelance ${rate.profession.toLowerCase()}s charge $${rate.hourly_low}/hr (junior) to $${rate.hourly_high}+/hr (senior), with a $${rate.hourly_mid}/hr median in 2026.`,
            },
            {
                '@type': 'HowToStep',
                name: 'Calculate annual business expenses',
                text: `Sum the software, hardware, and overhead specific to ${rate.profession.toLowerCase()} work (e.g. ${rate.tools.slice(0, 3).join(', ')}).`,
            },
            {
                '@type': 'HowToStep',
                name: 'Determine billable hours',
                text: 'Estimate your actual billable client hours per week (usually 20-30 of a 40-hour week).',
            },
            {
                '@type': 'HowToStep',
                name: 'Add taxes and profit margin',
                text: `Add ~30% for taxes and a 20% profit margin on top of your $${rate.hourly_mid}/hr baseline.`,
            }
        ]
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
            />

            {/* Breadcrumb */}
            <div className="bg-white border-b border-slate-200">
                <div className="container mx-auto px-4 py-4 max-w-6xl">
                    <nav className="text-sm text-slate-500 flex items-center gap-2">
                        <Link href="/" className="hover:text-emerald-600">Home</Link>
                        <span>/</span>
                        <Link href="/freelance-rate-calculator" className="hover:text-emerald-600">Calculators</Link>
                        <span>/</span>
                        <span className="text-emerald-700 font-medium capitalize">{rate.profession} Rates</span>
                    </nav>
                </div>
            </div>

            <main className="container mx-auto px-4 py-10 max-w-6xl space-y-16">
                {/* Header Section */}
                <section className="text-center space-y-6 max-w-4xl mx-auto">
                    <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200">
                        {rate.profession} Rate Guide 2026
                    </Badge>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                        {rate.title}
                    </h1>
                    <p className="text-xl text-slate-600">
                        {rate.description} Use the calculator below to find your specific rate floor based on your expenses.
                    </p>
                </section>

                {/* Calculator Embed */}
                <section id="calculator" className="scroll-mt-24">
                    <FreelanceRateCalculator
                        profession={rate.profession}
                        defaultHours={25}
                        defaultIncome={60000} // Could vary by profession tier visually, but let's stick to standard default
                        hideHeader={true}
                        className="ring-1 ring-slate-200 shadow-xl rounded-3xl bg-white p-6 md:p-8"
                    />
                </section>

                <LeadMagnetBox />

                {/* Blog Post Cross-Link CTA */}
                {rate.blogPostSlug && (
                    <section className="bg-gradient-to-br from-emerald-50 to-sky-50 rounded-3xl p-8 md:p-10 border border-emerald-200/60 shadow-sm">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center shrink-0">
                                <BookOpen className="w-6 h-6 text-emerald-700" />
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-xl font-bold text-slate-900 !mt-0">📚 Complete {rate.profession} Pricing Guide</h3>
                                <p className="text-slate-600">This calculator gives you quick rates. For the complete guide including:</p>
                                <ul className="text-slate-700 space-y-2 text-sm">
                                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" /> Step-by-step rate calculation formula</li>
                                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" /> Real {rate.profession.toLowerCase()} case studies with income breakdowns</li>
                                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" /> Common pricing mistakes to avoid</li>
                                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" /> Where to find high-paying clients</li>
                                </ul>
                                <Button asChild className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-5 text-base rounded-xl font-bold">
                                    <Link href={`/blog/${rate.blogPostSlug}`}>
                                        Read Complete Guide <ArrowRight className="w-4 h-4 ml-2" />
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </section>
                )}

                {/* Data Grid */}
                <section className="grid md:grid-cols-3 gap-6">
                    <Card className="border-emerald-100 bg-emerald-50/50">
                        <CardHeader>
                            <CardTitle className="text-emerald-700 flex items-center gap-2">
                                <DollarSign className="w-5 h-5" /> Junior Rate
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">${rate.hourly_low}<span className="text-base font-normal text-slate-500">/hr</span></div>
                            <p className="text-sm text-slate-600 mt-2">Entry-level, building portfolio, 0-2 years exp.</p>
                        </CardContent>
                    </Card>
                    <Card className="border-blue-100 bg-blue-50/50">
                        <CardHeader>
                            <CardTitle className="text-blue-700 flex items-center gap-2">
                                <TrendingUp className="w-5 h-5" /> Mid-Level
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">${rate.hourly_mid}<span className="text-base font-normal text-slate-500">/hr</span></div>
                            <p className="text-sm text-slate-600 mt-2">Proficient, strong portfolio, 3-5 years exp.</p>
                        </CardContent>
                    </Card>
                    <Card className="border-purple-100 bg-purple-50/50">
                        <CardHeader>
                            <CardTitle className="text-purple-700 flex items-center gap-2">
                                <CheckCircle className="w-5 h-5" /> Senior/Expert
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">${rate.hourly_high}+<span className="text-base font-normal text-slate-500">/hr</span></div>
                            <p className="text-sm text-slate-600 mt-2">Specialized niche, proven ROI, 5+ years exp.</p>
                        </CardContent>
                    </Card>
                </section>

                {/* Annual Income Projection (data-derived, unique per profession) */}
                <section className="space-y-4">
                    <h2 className="text-3xl font-bold text-slate-900">What {rate.profession}s Earn Per Year</h2>
                    <p className="text-slate-600 max-w-3xl">
                        Projected gross billings at each tier, assuming ~25 billable hours/week across 48 working weeks (1,200 billable hours/year).
                    </p>
                    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-slate-500 uppercase text-xs tracking-wide">
                                <tr>
                                    <th className="px-5 py-3 font-semibold">Experience</th>
                                    <th className="px-5 py-3 font-semibold">Hourly rate</th>
                                    <th className="px-5 py-3 font-semibold">Annual (1,200 billable hrs)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-700">
                                <tr>
                                    <td className="px-5 py-3">Junior (0-2 yrs)</td>
                                    <td className="px-5 py-3">${rate.hourly_low}/hr</td>
                                    <td className="px-5 py-3 font-semibold text-slate-900">${(rate.hourly_low * 1200).toLocaleString()}</td>
                                </tr>
                                <tr>
                                    <td className="px-5 py-3">Mid-level (3-5 yrs)</td>
                                    <td className="px-5 py-3">${rate.hourly_mid}/hr</td>
                                    <td className="px-5 py-3 font-semibold text-slate-900">${(rate.hourly_mid * 1200).toLocaleString()}</td>
                                </tr>
                                <tr>
                                    <td className="px-5 py-3">Senior/Expert (5+ yrs)</td>
                                    <td className="px-5 py-3">${rate.hourly_high}+/hr</td>
                                    <td className="px-5 py-3 font-semibold text-slate-900">${(rate.hourly_high * 1200).toLocaleString()}+</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p className="text-xs text-slate-400">
                        Gross billings before taxes and expenses. Most freelancers keep 60-70% after overhead. Adjust hours in the calculator above.
                    </p>
                </section>

                {/* Pro Insights (Unique Content) */}
                <section className="space-y-8">
                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold text-slate-900">How Much Do {rate.profession}s Charge in 2026?</h2>
                        <p className="text-slate-600 text-lg max-w-3xl">
                            Real-world advice for {rate.profession}s looking to move upmarket.
                        </p>
                    </div>

                    {/* Market Outlook */}
                    <Card className="bg-slate-900 text-slate-100 border-none shadow-xl">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-emerald-400">
                                <TrendingUp className="w-5 h-5" /> {rate.profession} Market Outlook
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="leading-relaxed text-slate-300">
                                {rate.content?.market_outlook || rate.description}
                            </p>
                        </CardContent>
                    </Card>

                    {/* Hidden Costs Grid */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <Card className="border-red-100 bg-red-50/30">
                            <CardHeader>
                                <CardTitle className="text-red-700 text-lg">
                                    Hidden Cost #1: {rate.content?.factor_1.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-700">
                                    {rate.content?.factor_1.text}
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="border-red-100 bg-red-50/30">
                            <CardHeader>
                                <CardTitle className="text-red-700 text-lg">
                                    Hidden Cost #2: {rate.content?.factor_2.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-700">
                                    {rate.content?.factor_2.text}
                                </p>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Strategy */}
                    <Card className="border-emerald-200 bg-emerald-50/50">
                        <CardHeader>
                            <CardTitle className="text-emerald-800 flex items-center gap-2">
                                <CheckCircle className="w-5 h-5" /> Recommended Pricing Strategy
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-emerald-900 font-medium leading-relaxed">
                                {rate.content?.pricing_strategy}
                            </p>
                        </CardContent>
                    </Card>
                </section>


                {/* Skills & Tools */}
                <section className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-slate-900">High-Value Skills</h3>
                        <p className="text-slate-600">Clients pay premiums for these specific skills in 2026.</p>
                        <div className="flex flex-wrap gap-2">
                            {rate.skills.map(skill => (
                                <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm bg-slate-100 text-slate-700">
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </div>
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-slate-900">Standard Tool Stack</h3>
                        <p className="text-slate-600">Proficiency in these tools is expected at mid-senior levels.</p>
                        <div className="flex flex-wrap gap-2">
                            {rate.tools.map(tool => (
                                <Badge key={tool} variant="outline" className="px-3 py-1 text-sm border-slate-300 text-slate-700">
                                    {tool}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQs */}
                <section className="space-y-8">
                    <div className="text-center max-w-2xl mx-auto">
                        <h2 className="text-3xl font-bold text-slate-900">{rate.profession} Pricing FAQs</h2>
                        <p className="text-slate-600 mt-2">Specific pricing advice for {rate.profession}s.</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {rate.faqs.map((faq, i) => (
                            <Card key={i} className="hover:shadow-md transition-shadow">
                                <CardHeader>
                                    <CardTitle className="text-lg">{faq.question}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Related-role rate comparison (data-derived, unique per profession) */}
                {relatedRates.length > 0 && (
                    <section className="border-t border-slate-200 pt-12 space-y-6">
                        <h2 className="text-2xl font-bold text-slate-900">{rate.profession} Rates vs. Related Freelance Roles</h2>
                        <p className="text-slate-600 max-w-3xl">
                            How freelance {rate.profession.toLowerCase()} pay compares with adjacent specialties (2026 hourly ranges). Tap a role to open its rate calculator.
                        </p>
                        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-slate-500 uppercase text-xs tracking-wide">
                                    <tr>
                                        <th className="px-5 py-3 font-semibold">Role</th>
                                        <th className="px-5 py-3 font-semibold">Junior</th>
                                        <th className="px-5 py-3 font-semibold">Mid</th>
                                        <th className="px-5 py-3 font-semibold">Senior</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-slate-700">
                                    <tr className="bg-emerald-50/50">
                                        <td className="px-5 py-3 font-semibold text-emerald-800">{rate.profession} (this guide)</td>
                                        <td className="px-5 py-3">${rate.hourly_low}/hr</td>
                                        <td className="px-5 py-3">${rate.hourly_mid}/hr</td>
                                        <td className="px-5 py-3">${rate.hourly_high}+/hr</td>
                                    </tr>
                                    {relatedRates.map((related) => (
                                        <tr key={related.slug}>
                                            <td className="px-5 py-3">
                                                <Link href={`/rates/${related.slug}`} className="font-medium text-emerald-700 hover:underline inline-flex items-center gap-1">
                                                    {related.profession} <ArrowRight className="w-3 h-3" />
                                                </Link>
                                            </td>
                                            <td className="px-5 py-3">${related.hourly_low}/hr</td>
                                            <td className="px-5 py-3">${related.hourly_mid}/hr</td>
                                            <td className="px-5 py-3">${related.hourly_high}+/hr</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}

                {/* CTA */}
                <section className="bg-slate-900 rounded-3xl p-8 md:p-12 text-center text-white">
                    <h2 className="text-3xl font-bold mb-4">Ready to standardize your income?</h2>
                    <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
                        Stop guessing. Use the calculator above to find your floor, then add your profit margin.
                    </p>
                    <Button
                        asChild
                        className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-6 text-lg rounded-xl font-bold"
                    >
                        <Link href="#calculator">
                            Calculate My {rate.profession} Rate
                        </Link>
                    </Button>
                </section>

            </main>
        </div>
    );
}
