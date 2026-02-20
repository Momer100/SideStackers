'use client';

import { FreelanceRateCalculator } from '@/components/tools/FreelanceRateCalculator';
import { Badge } from '@/components/ui/badge';
import { CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Calculator, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Newsletter } from '@/components/Newsletter';
import { LeadMagnetBox } from '@/components/LeadMagnetBox';

const toolTitle = 'Freelance Rate Calculator (2026): Calculate Your Hourly Rate';
const toolDescription = 'Calculate a realistic freelance hourly rate based on income goals, expenses, platform fees, and taxes.';
const toolUrl = 'https://www.sidestackers.com/freelance-rate-calculator';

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

export default function FreelanceRateCalculatorPage() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Freelance Rate Calculator',
    description: toolDescription,
    url: toolUrl,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web',
    isAccessibleForFree: true,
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

          {/* Render the reusable component, passing hideHeader since we have a custom header above */}
          <FreelanceRateCalculator hideHeader={true} />

          {/* Mega Box Lead Magnet - Centered & Full Width */}
          <LeadMagnetBox />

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
                <p className="text-xs text-slate-500 italic">
                  Results vary. No guarantee of earnings.
                </p>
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
                      // Simple scroll to top or calculator element via ID (which is in the component now)
                      const calculatorElement = document.getElementById('rate-calculator');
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
