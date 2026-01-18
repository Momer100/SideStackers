'use client';

import { useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Calculator, Target, DollarSign, TrendingUp, CheckCircle, Copy } from 'lucide-react';
import Link from 'next/link';

const toolTitle = 'Freelance Rate Calculator (2026): Calculate Your Hourly Rate';
const toolDescription = 'Calculate a realistic freelance hourly rate based on income goals, expenses, platform fees, and taxes.';
const toolUrl = 'https://www.sidestackers.com/freelance-rate-calculator';

const presets = [
  {
    label: 'Starter',
    values: {
      desiredIncome: 45000,
      billableHours: 20,
      monthlyExpenses: 500,
      platformFees: 15,
      taxBuffer: 25,
    },
  },
  {
    label: 'Growth',
    values: {
      desiredIncome: 75000,
      billableHours: 25,
      monthlyExpenses: 1200,
      platformFees: 10,
      taxBuffer: 30,
    },
  },
  {
    label: 'Premium',
    values: {
      desiredIncome: 120000,
      billableHours: 30,
      monthlyExpenses: 2000,
      platformFees: 5,
      taxBuffer: 30,
    },
  },
];

const faqs = [
  {
    question: 'How do I calculate my freelance hourly rate?',
    answer:
      'Start with your income goal plus business expenses, platform fees, and taxes, then divide by your real billable hours per year. This calculator does that math instantly.',
  },
  {
    question: 'What is a good number of billable hours per week?',
    answer:
      'Most freelancers average 15 to 30 billable hours weekly after admin, marketing, and client communication. Use a realistic number you can consistently hit.',
  },
  {
    question: 'What tax percentage should I set aside as a freelancer?',
    answer:
      'A common starting point is 25 to 35 percent depending on your location and deductions. If you are unsure, use 30 percent as a safe buffer.',
  },
  {
    question: 'What are typical freelance platform fees (Upwork/Fiverr)?',
    answer:
      'Upwork fees vary by client lifetime, while Fiverr typically takes 20 percent. A 10 to 20 percent fee assumption is a safe starting range.',
  },
  {
    question: 'Should I charge hourly or day rate?',
    answer:
      'Hourly is good for unpredictable scope; day rate works well for fixed time blocks. Use your hourly rate times 8 to estimate a day rate.',
  },
  {
    question: 'Should I include business expenses in my hourly rate?',
    answer:
      'Yes. Your rate should cover software, equipment, subscriptions, and insurance so you can stay profitable long term.',
  },
];

const embedCode = `<iframe src="${toolUrl}" title="Freelance Rate Calculator" style="width:100%;height:900px;border:0;border-radius:16px;" loading="lazy"></iframe>`;

export default function FreelanceRateCalculator() {
  const [calculatorInputs, setCalculatorInputs] = useState({
    desiredIncome: 60000,
    billableHours: 25,
    monthlyExpenses: 1000,
    platformFees: 15,
    taxBuffer: 30,
  });
  const [copied, setCopied] = useState(false);

  const calculation = useMemo(() => {
    const {
      desiredIncome,
      billableHours,
      monthlyExpenses,
      platformFees,
      taxBuffer,
    } = calculatorInputs;

    const annualExpenses = monthlyExpenses * 12;
    const platformFeesAmount = (desiredIncome + annualExpenses) * (platformFees / 100);
    const taxBufferAmount = (desiredIncome + annualExpenses + platformFeesAmount) * (taxBuffer / 100);
    const totalCosts = desiredIncome + annualExpenses + platformFeesAmount + taxBufferAmount;
    const totalBillableHours = Math.max(billableHours * 52, 0);
    const hourlyRate = totalBillableHours > 0 ? totalCosts / totalBillableHours : 0;
    const dailyRate = hourlyRate * 8;
    const weeklyRate = hourlyRate * billableHours;
    const monthlyRate = weeklyRate * 4.33;

    return {
      hourlyRate,
      dailyRate,
      weeklyRate,
      monthlyRate,
      totalCosts,
      totalBillableHours,
      annualExpenses,
      platformFeesAmount,
      taxBufferAmount,
    };
  }, [calculatorInputs]);

  const formatCurrency = (amount: number, fractionDigits = 0) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    }).format(amount || 0);
  };

  const handleInputChange = (field: string, value: string) => {
    const numValue = Number(value) || 0;
    setCalculatorInputs((prev) => ({
      ...prev,
      [field]: numValue,
    }));
  };

  const applyPreset = (values: typeof calculatorInputs) => {
    setCalculatorInputs(values);
  };

  const handleCopyEmbed = async () => {
    try {
      await navigator.clipboard.writeText(embedCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      setCopied(false);
    }
  };

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Freelance Rate Calculator',
    description: toolDescription,
    url: toolUrl,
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

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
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
                <Badge className="bg-emerald-100 text-emerald-700">Updated 2026</Badge>
                <Badge className="bg-slate-100 text-slate-700">Free calculator</Badge>
                <Badge className="bg-blue-100 text-blue-700">No signup required</Badge>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                  {toolTitle}
                </h1>
                <p className="text-lg md:text-xl text-gray-600 max-w-3xl">
                  Set a rate you can actually sustain. Use real inputs like income goals, expenses, fees, and taxes to find your minimum hourly rate.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                <span className="flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/70 px-4 py-2 shadow-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  Data-driven pricing
                </span>
                <span className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-4 py-2 shadow-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  Includes taxes and fees
                </span>
                <span className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-4 py-2 shadow-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  Instant results
                </span>
              </div>
            </div>
          </section>

          <section id="calculator" className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
            <Card className="border-slate-200/70 bg-white/90 shadow-sm">
              <CardHeader className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-emerald-700">
                  <Target className="w-4 h-4" />
                  Calculator inputs
                </div>
                <CardTitle className="text-2xl">Build your rate in minutes</CardTitle>
                <div className="flex flex-wrap gap-2">
                  {presets.map((preset) => (
                    <Button
                      key={preset.label}
                      variant="outline"
                      size="sm"
                      onClick={() => applyPreset(preset.values)}
                    >
                      {preset.label}
                    </Button>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="desiredIncome">Desired Annual Income ($)</Label>
                    <Input
                      id="desiredIncome"
                      type="number"
                      value={calculatorInputs.desiredIncome}
                      onChange={(e) => handleInputChange('desiredIncome', e.target.value)}
                      placeholder="60000"
                    />
                    <p className="text-sm text-gray-500">What you want to take home per year</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="billableHours">Billable Hours Per Week</Label>
                    <Input
                      id="billableHours"
                      type="number"
                      value={calculatorInputs.billableHours}
                      onChange={(e) => handleInputChange('billableHours', e.target.value)}
                      placeholder="25"
                    />
                    <p className="text-sm text-gray-500">Real client hours you can invoice</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="monthlyExpenses">Monthly Business Expenses ($)</Label>
                    <Input
                      id="monthlyExpenses"
                      type="number"
                      value={calculatorInputs.monthlyExpenses}
                      onChange={(e) => handleInputChange('monthlyExpenses', e.target.value)}
                      placeholder="1000"
                    />
                    <p className="text-sm text-gray-500">Software, tools, equipment, subscriptions</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="platformFees">Platform Fees (%)</Label>
                    <Input
                      id="platformFees"
                      type="number"
                      value={calculatorInputs.platformFees}
                      onChange={(e) => handleInputChange('platformFees', e.target.value)}
                      placeholder="15"
                    />
                    <p className="text-sm text-gray-500">Upwork, Fiverr, or marketplace fees</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="taxBuffer">Tax Buffer (%)</Label>
                  <Input
                    id="taxBuffer"
                    type="number"
                    value={calculatorInputs.taxBuffer}
                    onChange={(e) => handleInputChange('taxBuffer', e.target.value)}
                    placeholder="30"
                  />
                  <p className="text-sm text-gray-500">Set aside for taxes and surprises</p>
                </div>

                <div className="rounded-xl border border-slate-200/70 bg-slate-50/80 p-4 text-sm text-slate-600">
                  Your hourly rate below is the minimum you need to cover income, expenses, platform fees, and taxes.
                </div>
              </CardContent>
            </Card>

            <div className="lg:sticky lg:top-24 h-fit">
              <Card className="border-emerald-200/70 bg-gradient-to-br from-emerald-50 via-white to-sky-50 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-emerald-900">
                    <DollarSign className="w-5 h-5" />
                    Your rate floor
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end gap-3">
                    <span className="text-4xl font-bold text-emerald-600">
                      {formatCurrency(calculation.hourlyRate, 2)}
                    </span>
                    <span className="text-sm text-slate-600 pb-1">per hour</span>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-white/80 border border-emerald-100 p-3">
                      <p className="text-xs uppercase tracking-wide text-slate-500">Day rate</p>
                      <p className="text-lg font-semibold text-slate-800">
                        {formatCurrency(calculation.dailyRate)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/80 border border-emerald-100 p-3">
                      <p className="text-xs uppercase tracking-wide text-slate-500">Weekly</p>
                      <p className="text-lg font-semibold text-slate-800">
                        {formatCurrency(calculation.weeklyRate)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/80 border border-emerald-100 p-3">
                      <p className="text-xs uppercase tracking-wide text-slate-500">Monthly</p>
                      <p className="text-lg font-semibold text-slate-800">
                        {formatCurrency(calculation.monthlyRate)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/80 border border-emerald-100 p-3">
                      <p className="text-xs uppercase tracking-wide text-slate-500">Annual</p>
                      <p className="text-lg font-semibold text-slate-800">
                        {formatCurrency(calculation.totalCosts)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 rounded-xl bg-white/80 border border-emerald-100 p-4 text-sm text-slate-600">
                    <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                      <CheckCircle className="w-4 h-4" />
                      Minimum sustainable rate
                    </div>
                    <p className="mt-2">
                      This rate assumes {calculatorInputs.billableHours} billable hours per week and keeps your income goals intact.
                    </p>
                  </div>

                  <div className="mt-6 space-y-2 text-sm text-slate-600">
                    <div className="flex items-center justify-between">
                      <span>Annual expenses</span>
                      <span className="font-semibold">{formatCurrency(calculation.annualExpenses)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Platform fees</span>
                      <span className="font-semibold">{formatCurrency(calculation.platformFeesAmount)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Tax buffer</span>
                      <span className="font-semibold">{formatCurrency(calculation.taxBufferAmount)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Billable hours/year</span>
                      <span className="font-semibold">{Math.round(calculation.totalBillableHours)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          <section>
            <Card className="border-slate-200/70 bg-white/80 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Copy className="w-5 h-5" />
                  Embed this calculator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-slate-600">
                  Want backlinks and referrals? Embed this calculator on your blog or resources page.
                </p>
                <div className="rounded-xl border border-slate-200 bg-slate-950 text-slate-100 p-4 text-xs">
                  <pre className="whitespace-pre-wrap break-words">{embedCode}</pre>
                </div>
                <Button variant="outline" className="gap-2" onClick={handleCopyEmbed}>
                  <Copy className="w-4 h-4" />
                  {copied ? 'Embed code copied' : 'Copy embed code'}
                </Button>
              </CardContent>
            </Card>
          </section>

          <div className="space-y-8">
            <Card className="border-slate-200/70 bg-white/80 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
                  <span>The truth about freelance pricing</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">The problem: why most freelancers underprice</h3>
                  <p className="text-gray-700 mb-4">
                    Many freelancers set rates based on gut feeling or competitors. After tracking real expenses and taxes, the
                    hourly rate looks fine on paper but collapses in reality.
                  </p>
                  <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                    <p className="text-red-800 font-semibold">
                      Most freelancers underprice by 40 to 60 percent without realizing it.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">The solution: math-based pricing</h3>
                  <p className="text-gray-700 mb-4">
                    Your rate should reflect your income goal, expenses, fees, and taxes. This calculator gives you the minimum
                    rate to stay profitable and then you can add margin for value-based pricing.
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li><strong>Your income goal</strong> (what you want to earn)</li>
                    <li><strong>Your billable hours</strong> (what you can actually invoice)</li>
                    <li><strong>Monthly business expenses</strong> (tools, software, equipment)</li>
                    <li><strong>Platform fees</strong> (Upwork, Fiverr, marketplaces)</li>
                    <li><strong>Tax buffer</strong> (your safety cushion)</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200/70 bg-white/80 shadow-sm">
              <CardHeader>
                <CardTitle>The psychology behind pricing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Price anchoring</h3>
                  <p className="text-gray-700">
                    When freelancers see a common rate, they anchor to it. That anchor is often unrelated to their own costs and
                    income goals.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Imposter syndrome</h3>
                  <p className="text-gray-700">
                    Feeling unqualified leads to underpricing. A clear math-based rate makes proposals more confident and easier
                    to justify.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Fear-based pricing</h3>
                  <p className="text-gray-700">
                    Worrying about losing clients pushes rates down. The calculator helps you see the floor you cannot go below.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200/70 bg-white/80 shadow-sm">
              <CardHeader>
                <CardTitle>Real examples: what happens when you price right</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Case study: a designer who raised rates</h3>
                  <p className="text-gray-700">
                    <strong>Before:</strong> $50/hour, 3 projects/month, $6,000 monthly income.
                  </p>
                  <p className="text-gray-700">
                    <strong>After calculator:</strong> Discovered a $85/hour floor. Raised to $75/hour.
                  </p>
                  <p className="text-green-700">
                    <strong>Result:</strong> Higher acceptance rate and $9,000 monthly income.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Case study: a writer who stopped guessing</h3>
                  <p className="text-gray-700">
                    <strong>Before:</strong> $40/hour and inconsistent proposals.
                  </p>
                  <p className="text-gray-700">
                    <strong>After calculator:</strong> $65/hour based on real costs.
                  </p>
                  <p className="text-green-700">
                    <strong>Result:</strong> More confident proposals and higher monthly income.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <section id="faq" className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Freelance rate calculator FAQs</h2>
              <p className="text-gray-600">Quick answers to the most common pricing questions.</p>
            </div>
            <div className="grid gap-4">
              {faqs.map((faq) => (
                <Card key={faq.question} className="border-slate-200/70 bg-white/80 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <Card className="bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-100">
              <CardContent className="text-center p-8">
                <h3 className="text-2xl font-bold text-emerald-800 mb-4">Ready to charge what you are worth?</h3>
                <p className="text-emerald-700 mb-6">
                  Run the calculator above, save your rate, and update your proposals today.
                </p>
                <div className="flex justify-center mt-6">
                  <Button
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 text-lg font-semibold"
                    onClick={() => {
                      const calculatorElement = document.getElementById('calculator');
                      if (calculatorElement) {
                        calculatorElement.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    Back to Calculator
                    <Calculator className="w-5 h-5 ml-2" />
                  </Button>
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
              Your source for freelance pricing truth and financial calculators
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
