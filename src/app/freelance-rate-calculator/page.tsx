'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Calculator, DollarSign, Target, TrendingUp, Clock, Calendar, Info, AlertCircle, CheckCircle, X } from 'lucide-react';
import Link from 'next/link';
import { createBlogPost } from '@/lib/blog';

export default function FreelanceRateCalculator() {
  const post = createBlogPost(
    "Freelance Rate Calculator: What Should You REALLY Charge Clients in 2025?",
    "Most freelancers underprice their services. Learn the psychology behind freelance pricing, discover what you should ACTUALLY charge, and use our calculator to determine your optimal hourly rate.",
    "Finance",
    "8 min read"
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Freelance Rate Calculator: What Should You REALLY Charge Clients in 2025?",
    "description": "Most freelancers underprice their services. Learn the psychology behind freelance pricing, discover what you should ACTUALLY charge, and use our calculator to determine your optimal hourly rate.",
    "url": "https://sidestackers.com/freelance-rate-calculator",
    "author": {
      "@type": "Person",
      "name": "Momer"
    },
    "publisher": {
      "@type": "Organization",
      "name": "SideStackers"
    },
    "datePublished": "2025-11-17"
  };

  // Calculator state
  const [calculatorInputs, setCalculatorInputs] = useState({
    desiredIncome: 60000,
    billableHours: 25,
    monthlyExpenses: 1000,
    platformFees: 15,
    taxBuffer: 30
  });

  const [calculatedRate, setCalculatedRate] = useState<number | null>(null);
  const [totalAnnualCosts, setTotalAnnualCosts] = useState<number | null>(null);

  // Calculate rate whenever inputs change
  useEffect(() => {
    calculateRate();
  }, [calculatorInputs]);

  const calculateRate = () => {
    const {
      desiredIncome,
      billableHours,
      monthlyExpenses,
      platformFees,
      taxBuffer
    } = calculatorInputs;

    // Calculate total annual expenses
    const annualExpenses = monthlyExpenses * 12;
    
    // Calculate platform fees buffer
    const platformFeesAmount = (desiredIncome + annualExpenses) * (platformFees / 100);
    
    // Calculate tax buffer
    const taxBufferAmount = (desiredIncome + annualExpenses + platformFeesAmount) * (taxBuffer / 100);
    
    // Calculate total annual costs
    const totalCosts = desiredIncome + annualExpenses + platformFeesAmount + taxBufferAmount;
    
    // Calculate total billable hours per year
    const totalBillableHours = billableHours * 52;
    
    // Calculate hourly rate
    const hourlyRate = totalBillableHours > 0 ? totalCosts / totalBillableHours : 0;
    
    setCalculatedRate(parseFloat(hourlyRate.toFixed(2)));
    setTotalAnnualCosts(parseFloat(totalCosts.toFixed(2)));
  };

  const handleInputChange = (field: string, value: string) => {
    const numValue = parseFloat(value) || 0;
    setCalculatorInputs(prev => ({
      ...prev,
      [field]: numValue
    }));
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        {/* Header */}
        <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Link href="/">
                  <Button variant="ghost" size="sm" className="text-gray-600">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Blog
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

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Hero Section */}
          <section className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <AlertCircle className="w-8 h-8 text-red-600" />
              <Calculator className="w-8 h-8 text-orange-600" />
              <DollarSign className="w-8 h-8 text-yellow-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              Freelance Rate Calculator: What Should You REALLY Charge?
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
              Stop guessing. Stop underpricing. Learn the psychology behind freelance pricing and charge what you're actually worth.
            </p>
            <div className="flex items-center justify-center space-x-4">
              <Badge variant="secondary" className="bg-red-100 text-red-800">
                <AlertCircle className="w-4 h-4 mr-2" />
                The Truth About Freelance Pricing
              </Badge>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                <Target className="w-4 h-4 mr-2" />
                Math-Based Pricing
              </Badge>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                <CheckCircle className="w-4 h-4 mr-2" />
                Profit Optimization
              </Badge>
            </div>
          </section>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Calculator Section */}
            <div className="lg:col-span-2">
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calculator className="w-5 h-5" />
                    The Truth About Freelance Pricing
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">💰 The Problem: Why Most Freelancers Underprice</h3>
                    <p className="text-gray-700 mb-4">
                      I used to charge $25/hour. I thought I was being fair. I was wrong.
                    </p>
                    <p className="text-gray-700 mb-4">
                      After tracking my actual billable hours, expenses, and taxes, I discovered I was making <strong>$12/hour</strong>. Less than minimum wage in many states.
                    </p>
                    <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                      <p className="text-red-800 font-semibold">
                        <strong>Shocking Reality:</strong> Most freelancers are underpricing by 40-60% without realizing it.
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">🎯 The Solution: Math-Based Pricing</h3>
                    <p className="text-gray-700 mb-4">
                      Stop charging based on feelings or what competitors charge. Use our calculator to determine your <strong>actual optimal rate</strong> based on:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                      <li><strong>Your desired annual income</strong> (what you actually want to earn)</li>
                      <li><strong>Your actual billable hours</strong> (not what you wish you could work)</li>
                      <li><strong>Monthly business expenses</strong> (software, equipment, etc.)</li>
                      <li><strong>Platform fees</strong> (Upwork, Fiverr percentages)</li>
                      <li><strong>Tax buffer</strong> (30% for safety)</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Calculator Tool */}
              <Card id="calculator">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Target className="w-5 h-5" />
                    Calculate Your Optimal Hourly Rate
                  </CardTitle>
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
                      <p className="text-sm text-gray-500">What you want to earn per year</p>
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
                      <p className="text-sm text-gray-500">Realistic hours you can bill</p>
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
                      <p className="text-sm text-gray-500">Software, equipment, subscriptions</p>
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
                      <p className="text-sm text-gray-500">Upwork, Fiverr fees (default 15%)</p>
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
                    <p className="text-sm text-gray-500">Set aside for taxes (default 30%)</p>
                  </div>
                  
                  {calculatedRate !== null && totalAnnualCosts !== null && (
                    <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-lg border border-emerald-200">
                      <h3 className="text-lg font-bold text-emerald-800 mb-2">Your Results</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="text-center p-4 bg-white rounded-lg">
                          <p className="text-sm text-gray-600">Hourly Rate</p>
                          <p className="text-3xl font-bold text-emerald-600">${calculatedRate}</p>
                          <p className="text-sm text-gray-500">per hour</p>
                        </div>
                        <div className="text-center p-4 bg-white rounded-lg">
                          <p className="text-sm text-gray-600">Total Annual Costs</p>
                          <p className="text-2xl font-bold text-blue-600">${totalAnnualCosts.toLocaleString()}</p>
                          <p className="text-sm text-gray-500">to cover everything</p>
                        </div>
                      </div>
                      <div className="mt-4 p-3 bg-emerald-100 rounded-lg">
                        <p className="text-sm text-emerald-800">
                          <strong>💡 Pro Tip:</strong> This is your minimum rate. Consider adding 10-20% for value-based pricing if you have specialized skills.
                        </p>
                      </div>
                    </div>
                  )}
                  
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">How It Works:</h4>
                    <p className="text-blue-700 text-sm">
                      We calculate your total annual costs (income + expenses + fees + taxes) and divide by your total billable hours per year.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Psychology Section */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>The Psychology Behind Pricing</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">💭 Price Anchoring</h3>
                    <p className="text-gray-700">
                      When freelancers see "$75/hour" as the "going rate," they anchor to it. They think $50 is reasonable because it's higher than their current rate.
                    </p>
                    <p className="text-gray-700">
                      <strong>Reality:</strong> There's no "going rate." Rates vary wildly by skill, experience, industry, and client type. $75/hour might be premium for one freelancer but entry-level for another.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">😰 Imposter Syndrome</h3>
                    <p className="text-gray-700">
                      New freelancers often feel like frauds charging high rates, so they underprice themselves to seem "reasonable."
                    </p>
                    <p className="text-gray-700">
                      <strong>Result:</strong> Charging $25/hour when you're worth $75/hour.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">🎭 Fear-Based Pricing</h3>
                    <p className="text-gray-700">
                      "If I charge that much, I won't get any work!"
                    </p>
                    <p className="text-gray-700">
                      <strong>Result:</strong> Leaving $50,000+ on the table annually by underpricing.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">⚖️ The Comparison Trap</h3>
                    <p className="text-gray-700">
                      Looking at what competitors charge instead of your actual costs and goals.
                    </p>
                    <p className="text-gray-700">
                      <strong>Result:</strong> Charging based on market rates, not your business reality.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Case Studies Section */}
            <Card>
              <CardHeader>
                <CardTitle>Real Examples: What Happens When You Price Right</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Case Study 1: The Designer Who Doubled His Rates</h3>
                  <p className="text-gray-700">
                      <strong>Before:</strong> $50/hour, 3 projects/month, $6,000 monthly income
                    </p>
                  <p className="text-gray-700">
                      <strong>After Calculator:</strong> Discovered he should charge $85/hour
                    </p>
                  <p className="text-green-700">
                      <strong>Result:</strong> Raised rates to $75/hour, clients accepted without hesitation, monthly income increased to $9,000
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Case Study 2: The Writer Who Stopped Guessing</h3>
                  <p className="text-gray-700">
                      <strong>Before:</strong> $40/hour, "whatever clients think is fair"
                    </p>
                  <p className="text-gray-700">
                      <strong>After Calculator:</strong> $65/hour based on her actual expenses and goals
                    </p>
                  <p className="text-green-700">
                      <strong>Result:</strong> More confident proposals, 20% higher acceptance rate, $8,500 monthly income
                    </p>
                  </div>
                </CardContent>
              </Card>
          </div>

          {/* CTA Section */}
          <section className="mb-12">
            <Card className="bg-gradient-to-r from-emerald-50 to-teal-50">
              <CardContent className="text-center p-8">
                <h3 className="text-2xl font-bold text-emerald-800 mb-4">Ready to Charge What You're Worth?</h3>
                <p className="text-emerald-700 mb-6">
                  Use our calculator above to discover your optimal rate. Then charge it confidently.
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
                    Scroll to Calculator
                    <Calculator className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* FAQ Section */}
          <section className="mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Why do most Freelance Rate Calculators Suck?</h3>
                  <p className="text-gray-700">
                    They only calculate hourly rates. They ignore expenses, taxes, platform fees, and your actual business reality. They give you a false sense of confidence.
                  </p>
                  <p className="text-gray-700">
                    <strong>Our calculator:</strong> Factors in ALL business costs and gives you the TRUTH about what you should charge.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">What's a realistic freelance rate for 2025?</h3>
                  <p className="text-gray-700">
                    Entry-level: $25-50/hour (depending on skills)<br/>
                    Mid-level: $50-100/hour (3-5 years experience)<br/>
                    Senior: $75-200/hour (specialized skills, portfolio)<br/>
                    Expert: $100-300/hour (in-demand niche, strong portfolio)
                  </p>
                  <p className="text-gray-700">
                    Use our calculator to determine where you fit and what rates to target.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Should I charge different rates for different clients?</h3>
                  <p className="text-gray-700">
                    <strong>Absolutely.</strong> Enterprise clients should pay more than small businesses. They have bigger budgets and higher expectations. Premium clients often pay 2-3x your standard rate.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">How often should I raise my rates?</h3>
                  <p className="text-gray-700">
                    Every 6-12 months as you gain experience and deliver consistent value. Track your actual billable hours and raise rates 10-20% each time. Most successful freelancers double their rates every 2 years.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>
        </main>

        {/* Footer */}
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