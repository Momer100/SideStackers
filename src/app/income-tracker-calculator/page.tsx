'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Calculator, Plus, Trash2, TrendingUp, DollarSign, Target, Users, HelpCircle } from 'lucide-react';
import Link from 'next/link';
import Head from 'next/head';

interface IncomeStream {
  id: string;
  name: string;
  amount: number;
  frequency: 'monthly' | 'yearly';
}

interface CalculationResults {
  totalMonthly: number;
  totalYearly: number;
  topSource: string;
  topPercentage: number;
}

export default function IncomeTrackerCalculator() {
  const [incomeStreams, setIncomeStreams] = useState<IncomeStream[]>([
    { id: '1', name: 'Freelance Work', amount: 0, frequency: 'monthly' },
    { id: '2', name: 'Side Hustle', amount: 0, frequency: 'monthly' },
    { id: '3', name: 'Passive Income', amount: 0, frequency: 'monthly' },
  ]);

  const [results, setResults] = useState<CalculationResults | null>(null);

  const addIncomeStream = () => {
    const newId = (incomeStreams.length + 1).toString();
    setIncomeStreams([...incomeStreams, { 
      id: newId, 
      name: `Income Stream ${newId}`, 
      amount: 0, 
      frequency: 'monthly' 
    }]);
  };

  const removeIncomeStream = (id: string) => {
    setIncomeStreams(incomeStreams.filter(stream => stream.id !== id));
  };

  const updateIncomeStream = (id: string, field: keyof IncomeStream, value: string | number) => {
    setIncomeStreams(incomeStreams.map(stream => 
      stream.id === id ? { ...stream, [field]: value } : stream
    ));
  };

  const calculateResults = () => {
    const monthlyIncomes = incomeStreams.map(stream => 
      stream.frequency === 'monthly' ? stream.amount : stream.amount / 12
    );
    
    const totalMonthly = monthlyIncomes.reduce((sum, amount) => sum + amount, 0);
    const totalYearly = totalMonthly * 12;
    
    if (totalMonthly > 0) {
      const topStream = incomeStreams.reduce((top, current) => {
        const currentMonthly = current.frequency === 'monthly' ? current.amount : current.amount / 12;
        const topMonthly = top.frequency === 'monthly' ? top.amount : top.amount / 12;
        return currentMonthly > topMonthly ? current : top;
      });
      
      setResults({
        totalMonthly,
        totalYearly,
        topSource: topStream.name,
        topPercentage: (topStream.frequency === 'monthly' ? topStream.amount : topStream.amount / 12) / totalMonthly * 100
      });
    } else {
      setResults(null);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Income Tracker Calculator",
    "description": "Track multiple income streams from freelancing, side hustles, and passive income sources",
    "url": "https://momersblog.com/income-tracker-calculator",
    "applicationCategory": "FinanceApplication",
    "operatingSystem": "Any",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  };

  return (
    <>
      <Head>
        <title>Income Tracker Calculator | Track Multiple Income Streams - SideStackers</title>
        <meta name="description" content="Free income tracker calculator for freelancers and side hustlers. Track multiple income streams, calculate totals, and project annual earnings instantly." />
        <meta name="keywords" content="income tracker calculator, multiple income streams, freelancer income, side hustle calculator, passive income tracker" />
        <meta property="og:title" content="Income Tracker Calculator | Track Multiple Income Streams" />
        <meta property="og:description" content="Free income tracker calculator for freelancers and side hustlers. Track multiple income streams and calculate totals instantly." />
        <meta property="og:type" content="website" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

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
              <Calculator className="w-8 h-8 text-emerald-600" />
              <TrendingUp className="w-8 h-8 text-blue-600" />
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              Income Tracker Calculator
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
              Track multiple income streams from freelancing, side hustles, and passive income. Calculate your total monthly and annual earnings instantly.
            </p>
            <div className="flex items-center justify-center space-x-4">
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
                <Target className="w-4 h-4 mr-2" />
                Perfect for Freelancers
              </Badge>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                <Users className="w-4 h-4 mr-2" />
                Side Hustle Friendly
              </Badge>
              <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                <TrendingUp className="w-4 h-4 mr-2" />
                Passive Income Tracking
              </Badge>
            </div>
          </section>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Calculator Section */}
            <div className="lg:col-span-2">
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calculator className="w-5 h-5" />
                    Income Streams
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {incomeStreams.map((stream, index) => (
                    <div key={stream.id} className="p-4 border rounded-lg bg-gray-50">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <Label htmlFor={`name-${stream.id}`} className="font-semibold">
                            Stream {index + 1}
                          </Label>
                          {incomeStreams.length > 3 && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeIncomeStream(stream.id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor={`name-${stream.id}`}>Income Source Name</Label>
                          <Input
                            id={`name-${stream.id}`}
                            value={stream.name}
                            onChange={(e) => updateIncomeStream(stream.id, 'name', e.target.value)}
                            placeholder="e.g., Freelance Work"
                            className="w-full"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`amount-${stream.id}`}>Amount ($)</Label>
                          <Input
                            id={`amount-${stream.id}`}
                            type="number"
                            value={stream.amount || ''}
                            onChange={(e) => updateIncomeStream(stream.id, 'amount', parseFloat(e.target.value) || 0)}
                            placeholder="0.00"
                            className="w-full"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor={`frequency-${stream.id}`}>Frequency</Label>
                        <select
                          id={`frequency-${stream.id}`}
                          value={stream.frequency}
                          onChange={(e) => updateIncomeStream(stream.id, 'frequency', e.target.value as 'monthly' | 'yearly')}
                          className="w-full p-2 border rounded-md"
                        >
                          <option value="monthly">Monthly</option>
                          <option value="yearly">Yearly</option>
                        </select>
                      </div>
                    </div>
                  ))}
                  
                  <div className="flex justify-center pt-4">
                    <Button onClick={addIncomeStream} variant="outline" className="w-full">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Income Stream
                    </Button>
                  </div>
                  
                  <div className="flex justify-center pt-4">
                    <Button onClick={calculateResults} className="w-full bg-emerald-600 hover:bg-emerald-700">
                      <Calculator className="w-4 h-4 mr-2" />
                      Calculate Total Income
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Results Section */}
              {results && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <TrendingUp className="w-5 h-5" />
                      Your Income Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="text-center p-6 bg-emerald-50 rounded-lg">
                        <h3 className="text-lg font-semibold text-emerald-800 mb-2">Monthly Income</h3>
                        <p className="text-3xl font-bold text-emerald-600">
                          {formatCurrency(results.totalMonthly)}
                        </p>
                      </div>
                      <div className="text-center p-6 bg-blue-50 rounded-lg">
                        <h3 className="text-lg font-semibold text-blue-800 mb-2">Annual Income</h3>
                        <p className="text-3xl font-bold text-blue-600">
                          {formatCurrency(results.totalYearly)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="mt-6 p-4 bg-purple-50 rounded-lg">
                      <h4 className="font-semibold text-purple-800 mb-2">Top Income Source</h4>
                      <p className="text-xl text-purple-600 mb-2">{results.topSource}</p>
                      <p className="text-sm text-purple-700">
                        {results.topPercentage.toFixed(1)}% of your total income
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* SEO Content Sidebar */}
            <div className="space-y-8">
              {/* How to Use Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <HelpCircle className="w-5 h-5" />
                    How to Use
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <h3 className="font-semibold text-gray-900">Step-by-Step Guide</h3>
                  <ol className="list-decimal list-inside space-y-2 text-gray-700">
                    <li>Enter your income source names (e.g., "Freelance Work", "Side Hustle")</li>
                    <li>Input the amount you earn from each source</li>
                    <li>Select frequency (monthly or yearly)</li>
                    <li>Add as many income streams as needed</li>
                    <li>Click "Calculate Total Income" to see your summary</li>
                  </ol>
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Pro Tip:</strong> Track all income sources, even small ones, to get a complete picture of your earnings.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Benefits Section */}
              <Card>
                <CardHeader>
                  <CardTitle>Why Track Multiple Income Streams?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-gray-900">📊 Complete Financial Picture</h4>
                      <p className="text-gray-700">See all your income sources in one place instead of guessing your total earnings.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">🎯 Income Optimization</h4>
                      <p className="text-gray-700">Identify which income streams perform best so you can focus your energy strategically.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">📈 Growth Tracking</h4>
                      <p className="text-gray-700">Monitor how your total income grows over time across all revenue sources.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">💰 Tax Planning</h4>
                      <p className="text-gray-700">Know your annual income for accurate tax estimates and quarterly payments.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* FAQ Section */}
          <section className="mt-12">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">What counts as an income stream?</h3>
                  <p className="text-gray-700">
                    Any regular source of money counts as an income stream. This includes freelance work, salary, side hustles, 
                    passive income from investments, rental income, affiliate marketing, digital product sales, or any other 
                    consistent revenue source.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">How often should I update my income tracker?</h3>
                  <p className="text-gray-700">
                    Update your tracker monthly for the most accurate financial picture. For variable income (like freelance work), 
                    update whenever you complete significant projects or when monthly amounts change substantially.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Should I include business expenses?</h3>
                  <p className="text-gray-700">
                    This calculator focuses on gross income tracking. For net income calculations, track expenses separately 
                    and subtract them from your total. Many freelancers use this calculator alongside expense tracking 
                    tools for complete financial management.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Is this calculator free?</h3>
                  <p className="text-gray-700">
                    Yes, this income tracker calculator is completely free to use. No registration required, no hidden fees. 
                    Calculate your multiple income streams instantly without any cost.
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
              Free financial tools for side hustlers, stackers, and entrepreneurs
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}