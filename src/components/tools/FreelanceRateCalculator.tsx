'use client';

import { useMemo, useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Target, DollarSign, CheckCircle, Copy, Calculator } from 'lucide-react';

interface FreelanceRateCalculatorProps {
    defaultIncome?: number;
    defaultExpenses?: number;
    defaultFees?: number;
    defaultTax?: number;
    defaultHours?: number;
    profession?: string;
    hideHeader?: boolean;
    className?: string;
}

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

export function FreelanceRateCalculator({
    defaultIncome = 60000,
    defaultHours = 25,
    defaultExpenses = 1000,
    defaultFees = 15,
    defaultTax = 30,
    profession,
    hideHeader = false,
    className = '',
}: FreelanceRateCalculatorProps) {
    const [calculatorInputs, setCalculatorInputs] = useState({
        desiredIncome: defaultIncome,
        billableHours: defaultHours,
        monthlyExpenses: defaultExpenses,
        platformFees: defaultFees,
        taxBuffer: defaultTax,
    });

    // Update state if props change (e.g. navigation between different rate pages)
    useEffect(() => {
        setCalculatorInputs({
            desiredIncome: defaultIncome,
            billableHours: defaultHours,
            monthlyExpenses: defaultExpenses,
            platformFees: defaultFees,
            taxBuffer: defaultTax,
        });
    }, [defaultIncome, defaultHours, defaultExpenses, defaultFees, defaultTax]);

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
        // Calculation: (Income + Expenses) / (1 - Fees% - Tax%) is technically more accurate for "NET" goal,
        // but the original logic was additive. Let's stick to the original logic to avoid changing math behavior unexpectedly.
        // Original: 
        // const platformFeesAmount = (desiredIncome + annualExpenses) * (platformFees / 100);
        // const taxBufferAmount = (desiredIncome + annualExpenses + platformFeesAmount) * (taxBuffer / 100);
        // const totalCosts = desiredIncome + annualExpenses + platformFeesAmount + taxBufferAmount;

        // Re-implementing exact logic matching original file:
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

    const embedCode = `<iframe src="https://www.sidestackers.com/freelance-rate-calculator" title="Freelance Rate Calculator" style="width:100%;height:900px;border:0;border-radius:16px;" loading="lazy"></iframe>`;

    const handleCopyEmbed = async () => {
        try {
            await navigator.clipboard.writeText(embedCode);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            setCopied(false);
        }
    };

    return (
        <div className={`space-y-8 ${className}`} id="rate-calculator">
            {!hideHeader && (
                <div className="text-center space-y-4">
                    <div className="flex flex-wrap items-center justify-center gap-2">
                        <Badge className="bg-emerald-100 text-emerald-700">Updated 2026</Badge>
                        {profession && <Badge className="bg-blue-100 text-blue-700">{profession} data</Badge>}
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        {profession ? `Calculate Your ${profession} Rate` : 'Freelance Rate Calculator'}
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Set a rate you can actually sustain. Based on income goals, expenses, fees, and taxes.
                    </p>
                </div>
            )}

            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
                <Card className="border-slate-200/70 bg-white/90 shadow-sm h-fit">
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
                                    aria-describedby="desiredIncome-hint"
                                    value={calculatorInputs.desiredIncome}
                                    onChange={(e) => handleInputChange('desiredIncome', e.target.value)}
                                    placeholder="60000"
                                />
                                <p id="desiredIncome-hint" className="text-sm text-gray-500">What you want to take home per year</p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="billableHours">Billable Hours Per Week</Label>
                                <Input
                                    id="billableHours"
                                    type="number"
                                    aria-describedby="billableHours-hint"
                                    value={calculatorInputs.billableHours}
                                    onChange={(e) => handleInputChange('billableHours', e.target.value)}
                                    placeholder="25"
                                />
                                <p id="billableHours-hint" className="text-sm text-gray-500">Real client hours you can invoice</p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="monthlyExpenses">Monthly Business Expenses ($)</Label>
                                <Input
                                    id="monthlyExpenses"
                                    type="number"
                                    aria-describedby="monthlyExpenses-hint"
                                    value={calculatorInputs.monthlyExpenses}
                                    onChange={(e) => handleInputChange('monthlyExpenses', e.target.value)}
                                    placeholder="1000"
                                />
                                <p id="monthlyExpenses-hint" className="text-sm text-gray-500">Software, tools, equipment, subscriptions</p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="platformFees">Platform Fees (%)</Label>
                                <Input
                                    id="platformFees"
                                    type="number"
                                    aria-describedby="platformFees-hint"
                                    value={calculatorInputs.platformFees}
                                    onChange={(e) => handleInputChange('platformFees', e.target.value)}
                                    placeholder="15"
                                />
                                <p id="platformFees-hint" className="text-sm text-gray-500">Upwork, Fiverr, or marketplace fees</p>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="taxBuffer">Tax Buffer (%)</Label>
                            <Input
                                id="taxBuffer"
                                type="number"
                                aria-describedby="taxBuffer-hint"
                                value={calculatorInputs.taxBuffer}
                                onChange={(e) => handleInputChange('taxBuffer', e.target.value)}
                                placeholder="30"
                            />
                            <p id="taxBuffer-hint" className="text-sm text-gray-500">Set aside for taxes and surprises</p>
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
                        <CardContent role="region" aria-live="polite">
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

                    {!hideHeader && (
                        <Card className="border-slate-200/70 bg-white/80 shadow-sm mt-8">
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
                                <Button variant="outline" className="gap-2 w-full" onClick={handleCopyEmbed}>
                                    <Copy className="w-4 h-4" />
                                    {copied ? 'Embed code copied' : 'Copy embed code'}
                                </Button>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}
