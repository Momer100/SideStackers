import type { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calculator, TrendingUp, DollarSign } from 'lucide-react';
import Link from 'next/link';

const ogImage = 'https://www.sidestackers.com/tools/opengraph-image';

export const metadata: Metadata = {
  title: 'SideStackers Tools: Free Freelance Calculators',
  description: 'Explore free calculators to set your freelance rate and track multiple income streams. Built for freelancers and side hustlers.',
  alternates: {
    canonical: 'https://www.sidestackers.com/tools',
  },
  openGraph: {
    title: 'SideStackers Tools: Free Freelance Calculators',
    description: 'Explore free calculators to set your freelance rate and track multiple income streams.',
    url: 'https://www.sidestackers.com/tools',
    siteName: 'SideStackers',
    type: 'website',
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'SideStackers Tools',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SideStackers Tools: Free Freelance Calculators',
    description: 'Explore free calculators to set your freelance rate and track multiple income streams.',
    images: [ogImage],
  },
};

interface Tool {
  title: string;
  description: string;
  category: string;
  icon: React.ReactNode;
  href: string;
}

export default function ToolsPage() {
  const tools: Tool[] = [
    {
      title: "Freelance Rate Calculator",
      description: "Calculate your optimal hourly rate based on desired income, expenses, and market rates. Avoid underpricing your services.",
      category: "Finance",
      icon: <Calculator className="w-6 h-6" />,
      href: "/freelance-rate-calculator"
    },
    {
      title: "Income Tracker Calculator",
      description: "Track multiple income streams from freelancing, side hustles, and passive income. Calculate your total monthly and annual earnings.",
      category: "Finance",
      icon: <TrendingUp className="w-6 h-6" />,
      href: "/income-tracker-calculator"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">

      {/* Tools Content */}
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Financial Tools
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Free calculators and tools to help you manage your finances, optimize your rates, and track your income streams.
            <Link href="/blog" className="text-blue-600 hover:underline ml-2">
              Learn strategies in our blog →
            </Link>
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {tools.map((tool, index) => (
            <Card key={index} className="group relative overflow-hidden border border-slate-200/70 bg-white/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge 
                    variant="default"
                    className="bg-emerald-100 text-emerald-800"
                  >
                    {tool.category}
                  </Badge>
                </div>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600">
                    {tool.icon}
                  </div>
                  <CardTitle className="text-xl">
                    {tool.title}
                  </CardTitle>
                </div>
                <CardDescription className="text-gray-600">
                  {tool.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href={tool.href}>
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                    Use Tool
                  </Button>
                </Link>
                {tool.title === "Freelance Rate Calculator" && (
                  <div className="mt-3 text-sm">
                    <Link href="/blog/freelance-rate-calculator-post" className="text-blue-600 hover:underline">
                      Learn how to use this calculator effectively →
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Coming Soon Section */}
        <div className="text-center mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">More Tools Coming Soon</h2>
          <p className="text-gray-600 mb-4">
            We're constantly building new tools to help you optimize your finances and side hustles.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email for updates"
              className="flex-1 px-4 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
