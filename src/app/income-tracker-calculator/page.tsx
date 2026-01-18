'use client';

import { useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Calculator, Plus, Trash2, TrendingUp, DollarSign, Target, Users, HelpCircle, CheckCircle } from 'lucide-react';
import Link from 'next/link';

interface IncomeStream {
  id: string;
  name: string;
  amount: number;
  frequency: 'monthly' | 'yearly';
}

export default function IncomeTrackerCalculator() {
  const [incomeStreams, setIncomeStreams] = useState<IncomeStream[]>([
    { id: '1', name: 'Freelance Work', amount: 0, frequency: 'monthly' },
    { id: '2', name: 'Side Hustle', amount: 0, frequency: 'monthly' },
    { id: '3', name: 'Passive Income', amount: 0, frequency: 'monthly' },
  ]);

  const addIncomeStream = () => {
    const newId = (incomeStreams.length + 1).toString();
    setIncomeStreams([
      ...incomeStreams,
      {
        id: newId,
        name: `Income Stream ${newId}`,
        amount: 0,
        frequency: 'monthly',
      },
    ]);
  };

  const removeIncomeStream = (id: string) => {
    if (incomeStreams.length <= 1) return;
    setIncomeStreams(incomeStreams.filter((stream) => stream.id !== id));
  };

  const updateIncomeStream = (id: string, field: keyof IncomeStream, value: string | number) => {
    setIncomeStreams(
      incomeStreams.map((stream) =>
        stream.id === id ? { ...stream, [field]: value } : stream
      )
    );
  };

  const formatCurrency = (amount: number, fractionDigits = 0) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    }).format(amount || 0);
  };

  const summary = useMemo(() => {
    const normalized = incomeStreams.map((stream) => {
      const monthlyAmount = stream.frequency === 'monthly' ? stream.amount : stream.amount / 12;
      return {
        ...stream,
        monthlyAmount,
      };
    });

    const totalMonthly = normalized.reduce((sum, stream) => sum + stream.monthlyAmount, 0);
    const totalYearly = totalMonthly * 12;
    const topStream = normalized.reduce(
      (top, current) => (current.monthlyAmount > top.monthlyAmount ? current : top),
      normalized[0] || { name: '—', monthlyAmount: 0, id: '0', amount: 0, frequency: 'monthly' }
    );
    const topPercentage = totalMonthly > 0 ? (topStream.monthlyAmount / totalMonthly) * 100 : 0;
    const mix = normalized
      .filter((stream) => stream.monthlyAmount > 0)
      .map((stream) => ({
        name: stream.name,
        monthlyAmount: stream.monthlyAmount,
        percent: totalMonthly > 0 ? (stream.monthlyAmount / totalMonthly) * 100 : 0,
      }));

    return {
      totalMonthly,
      totalYearly,
      topStream,
      topPercentage,
      mix,
    };
  }, [incomeStreams]);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Income Tracker Calculator',
    description: 'Track multiple income streams from freelancing, side hustles, and passive income sources.',
    url: 'https://www.sidestackers.com/income-tracker-calculator',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web',
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: 0,
      priceCurrency: 'USD',
    },
    publisher: {
      '@type': 'Organization',
      name: 'SideStackers',
      url: 'https://www.sidestackers.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.sidestackers.com/sidestackers.png',
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Link href="/tools">
                  <Button variant="ghost" size="sm" className="text-gray-600">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Tools
                  </Button>
                </Link>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                    <Calculator className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold text-gray-900">SideStackers</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-10 max-w-6xl space-y-12">
          <section className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 p-8 md:p-12 shadow-sm">
            <div className="absolute -top-20 right-0 h-40 w-40 rounded-full bg-emerald-200/40 blur-3xl" />
            <div className="absolute -bottom-24 left-0 h-44 w-44 rounded-full bg-sky-200/40 blur-3xl" />
            <div className="relative z-10 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-emerald-100 text-emerald-700">Free tool</Badge>
                <Badge className="bg-slate-100 text-slate-700">Instant totals</Badge>
                <Badge className="bg-blue-100 text-blue-700">No signup required</Badge>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                  Income Tracker Calculator
                </h1>
                <p className="text-lg md:text-xl text-gray-600 max-w-3xl">
                  Track every income stream in one place. See your monthly, yearly, and top revenue sources in seconds.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                <span className="flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/70 px-4 py-2 shadow-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  Freelancers + side hustlers
                </span>
                <span className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-4 py-2 shadow-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  Tracks passive income
                </span>
                <span className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-4 py-2 shadow-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  Clear diversification view
                </span>
              </div>
            </div>
          </section>

          <section id="calculator" className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
            <Card className="border-slate-200/70 bg-white/90 shadow-sm">
              <CardHeader className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-emerald-700">
                  <Target className="w-4 h-4" />
                  Income streams
                </div>
                <CardTitle className="text-2xl">Build your income stack</CardTitle>
                <p className="text-sm text-gray-600">
                  Add every income source you have. Mix monthly and yearly streams for a full picture.
                </p>
                <Button onClick={addIncomeStream} variant="outline" className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Income Stream
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {incomeStreams.map((stream, index) => (
                  <div key={stream.id} className="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-700">Stream {index + 1}</span>
                        {incomeStreams.length > 1 && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeIncomeStream(stream.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateIncomeStream(stream.id, 'frequency', 'monthly')}
                          className={
                            stream.frequency === 'monthly'
                              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                              : ''
                          }
                        >
                          Monthly
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateIncomeStream(stream.id, 'frequency', 'yearly')}
                          className={
                            stream.frequency === 'yearly'
                              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                              : ''
                          }
                        >
                          Yearly
                        </Button>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`name-${stream.id}`}>Income source</Label>
                        <Input
                          id={`name-${stream.id}`}
                          value={stream.name}
                          onChange={(e) => updateIncomeStream(stream.id, 'name', e.target.value)}
                          placeholder="e.g., Freelance projects"
                          className="w-full"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`amount-${stream.id}`}>Amount</Label>
                        <Input
                          id={`amount-${stream.id}`}
                          type="number"
                          value={stream.amount || ''}
                          onChange={(e) => updateIncomeStream(stream.id, 'amount', Number(e.target.value) || 0)}
                          placeholder="0"
                          className="w-full"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="lg:sticky lg:top-24 h-fit space-y-4">
              <Card className="border-emerald-200/70 bg-gradient-to-br from-emerald-50 via-white to-sky-50 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-emerald-900">
                    <DollarSign className="w-5 h-5" />
                    Income summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="rounded-xl bg-white/80 border border-emerald-100 p-4">
                      <p className="text-xs uppercase tracking-wide text-slate-500">Monthly total</p>
                      <p className="text-3xl font-bold text-emerald-600">
                        {formatCurrency(summary.totalMonthly)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/80 border border-emerald-100 p-4">
                      <p className="text-xs uppercase tracking-wide text-slate-500">Yearly total</p>
                      <p className="text-2xl font-semibold text-slate-800">
                        {formatCurrency(summary.totalYearly)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/80 border border-emerald-100 p-4 text-sm text-slate-600">
                      <div className="flex items-center justify-between">
                        <span>Top source</span>
                        <span className="font-semibold text-slate-800">
                          {summary.topStream.name || '—'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span>Share of income</span>
                        <span className="font-semibold text-slate-800">
                          {summary.topPercentage ? `${summary.topPercentage.toFixed(1)}%` : '—'}
                        </span>
                      </div>
                    </div>

                    {summary.totalMonthly === 0 && (
                      <div className="rounded-xl border border-dashed border-slate-200 p-4 text-sm text-slate-500">
                        Add your first income amount to see totals and diversification insights.
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-200/70 bg-white/80 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Income mix</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {summary.mix.length === 0 && (
                    <p className="text-sm text-slate-500">Enter income amounts to see the mix.</p>
                  )}
                  {summary.mix.map((stream) => (
                    <div key={stream.name} className="space-y-1">
                      <div className="flex items-center justify-between text-sm text-slate-600">
                        <span>{stream.name}</span>
                        <span>{stream.percent.toFixed(1)}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100">
                        <div
                          className="h-2 rounded-full bg-emerald-500"
                          style={{ width: `${Math.min(stream.percent, 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Complete financial picture',
                description: 'See all income sources together instead of tracking in scattered spreadsheets.',
                icon: <TrendingUp className="w-5 h-5 text-emerald-600" />,
              },
              {
                title: 'Spot your best stream',
                description: 'Identify what generates the most revenue so you can focus your energy.',
                icon: <DollarSign className="w-5 h-5 text-emerald-600" />,
              },
              {
                title: 'Plan with confidence',
                description: 'Understand monthly and annual totals to set goals and tax reserves.',
                icon: <Target className="w-5 h-5 text-emerald-600" />,
              },
            ].map((item) => (
              <Card key={item.title} className="border-slate-200/70 bg-white/80 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    {item.icon}
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </section>

          <section>
            <Card className="border-slate-200/70 bg-white/80 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <HelpCircle className="w-5 h-5" />
                  How to use this calculator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ol className="list-decimal list-inside space-y-2 text-gray-700">
                  <li>Enter each income stream name and amount.</li>
                  <li>Choose monthly or yearly for every stream.</li>
                  <li>Review the total monthly and annual income on the right.</li>
                  <li>Check the income mix to spot concentration or gaps.</li>
                </ol>
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Pro tip:</strong> Add even small recurring income. The mix shows where to double down.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          <section>
            <Card className="border-slate-200/70 bg-white/80 shadow-sm">
              <CardHeader>
                <CardTitle className="text-2xl">Frequently asked questions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">What counts as an income stream?</h3>
                  <p className="text-gray-700">
                    Any regular source of money counts, including freelance work, side hustles, passive income, or digital products.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">How often should I update this?</h3>
                  <p className="text-gray-700">
                    Update monthly for accuracy. If income changes often, update after big projects or payouts.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Should I track expenses here?</h3>
                  <p className="text-gray-700">
                    This tool tracks gross income. Track expenses separately so you can estimate net profit and taxes.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>
        </main>

        <footer className="bg-white border-t py-8 px-4 mt-12">
          <div className="container mx-auto text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-6 h-6 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                <Calculator className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-gray-900">SideStackers</span>
            </div>
            <p className="text-gray-600 text-sm">
              Free financial tools for side hustlers, stackers, and entrepreneurs
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
