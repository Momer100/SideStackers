'use client';

import { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Download, Plus, X, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';

interface LineItem {
    id: number;
    description: string;
    qty: string;
    rate: string;
}

const CURRENCIES = [
    { symbol: '$', label: 'USD ($)' },
    { symbol: '£', label: 'GBP (£)' },
    { symbol: '€', label: 'EUR (€)' },
    { symbol: 'CA$', label: 'CAD (CA$)' },
    { symbol: 'AU$', label: 'AUD (AU$)' },
    { symbol: '₹', label: 'INR (₹)' },
];

// jsPDF's built-in fonts use WinAnsi encoding, which has no rupee glyph
const pdfSymbol = (symbol: string) => (symbol === '₹' ? 'Rs.' : symbol);

const isoToday = (offsetDays = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().split('T')[0];
};

const fmtDate = (value: string) => {
    if (!value) return '—';
    const d = new Date(`${value}T00:00:00`);
    return d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
};

export function InvoiceGenerator() {
    const [yourName, setYourName] = useState('');
    const [yourEmail, setYourEmail] = useState('');
    const [yourAddress, setYourAddress] = useState('');
    const [clientName, setClientName] = useState('');
    const [clientEmail, setClientEmail] = useState('');
    const [clientAddress, setClientAddress] = useState('');
    const [invoiceNumber, setInvoiceNumber] = useState('INV-001');
    const [currency, setCurrency] = useState('$');
    const [invoiceDate, setInvoiceDate] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [lineItems, setLineItems] = useState<LineItem[]>([
        { id: 1, description: '', qty: '1', rate: '' },
        { id: 2, description: '', qty: '1', rate: '' },
    ]);
    const [nextId, setNextId] = useState(3);
    const [taxRate, setTaxRate] = useState('');
    const [taxName, setTaxName] = useState('');
    const [discount, setDiscount] = useState('');
    const [notes, setNotes] = useState('');

    // Dates are set client-side after mount to avoid SSR/client mismatch
    useEffect(() => {
        setInvoiceDate(isoToday());
        setDueDate(isoToday(14));
    }, []);

    const totals = useMemo(() => {
        const sub = lineItems.reduce(
            (sum, item) => sum + (parseFloat(item.qty) || 0) * (parseFloat(item.rate) || 0),
            0
        );
        const discountRate = parseFloat(discount) || 0;
        const taxRateNum = parseFloat(taxRate) || 0;
        const discountAmt = sub * (discountRate / 100);
        const taxable = sub - discountAmt;
        const tax = taxable * (taxRateNum / 100);
        return { sub, discountAmt, tax, total: taxable + tax, discountRate, taxRateNum };
    }, [lineItems, discount, taxRate]);

    const updateLine = (id: number, field: keyof LineItem, value: string) => {
        setLineItems(items => items.map(item => (item.id === id ? { ...item, [field]: value } : item)));
    };

    const addLine = () => {
        setLineItems(items => [...items, { id: nextId, description: '', qty: '1', rate: '' }]);
        setNextId(id => id + 1);
    };

    const removeLine = (id: number) => {
        setLineItems(items => items.filter(item => item.id !== id));
    };

    const resetForm = () => {
        setYourName(''); setYourEmail(''); setYourAddress('');
        setClientName(''); setClientEmail(''); setClientAddress('');
        setInvoiceNumber('INV-001');
        setLineItems([
            { id: 1, description: '', qty: '1', rate: '' },
            { id: 2, description: '', qty: '1', rate: '' },
        ]);
        setNextId(3);
        setTaxRate(''); setTaxName(''); setDiscount(''); setNotes('');
        toast.success('Invoice cleared');
    };

    const visibleItems = lineItems.filter(
        item => item.description || parseFloat(item.qty) || parseFloat(item.rate)
    );

    const downloadPDF = async () => {
        const { jsPDF } = await import('jspdf');
        const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });

        const W = 210;
        const margin = 18;
        let y = 0;

        const sym = pdfSymbol(currency);
        const { sub, discountAmt, tax, total, discountRate, taxRateNum } = totals;
        const taxLabel = taxName || 'Tax';

        // Header background
        doc.setFillColor(13, 17, 23);
        doc.rect(0, 0, W, 40, 'F');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(16);
        doc.setTextColor(255, 255, 255);
        doc.text(yourName || 'Your Name', margin, 18);

        doc.setFontSize(9);
        doc.setTextColor(139, 148, 158);
        doc.text(yourEmail || '', margin, 25);
        yourAddress.split('\n').forEach((line, i) => {
            doc.text(line, margin, 30 + i * 4);
        });

        doc.setFontSize(26);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(16, 185, 129);
        doc.text('INVOICE', W - margin, 18, { align: 'right' });

        doc.setFontSize(9);
        doc.setTextColor(139, 148, 158);
        doc.text(invoiceNumber || 'INV-001', W - margin, 26, { align: 'right' });

        y = 50;

        // Addresses
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(139, 148, 158);
        doc.text('BILLED TO', margin, y);
        doc.text('FROM', W / 2 + 4, y);

        y += 5;
        doc.setFontSize(11);
        doc.setTextColor(13, 17, 23);
        doc.text(clientName || 'Client Name', margin, y);
        doc.text(yourName || 'Your Name', W / 2 + 4, y);

        y += 5;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(68, 76, 86);
        doc.text(clientEmail || '', margin, y);
        doc.text(yourEmail || '', W / 2 + 4, y);
        clientAddress.split('\n').forEach((line, i) => {
            doc.text(line, margin, y + 4 + i * 4);
        });

        y += 18;

        // Dates bar
        doc.setFillColor(246, 248, 250);
        doc.rect(margin, y, W - margin * 2, 12, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(139, 148, 158);
        doc.text('INVOICE DATE', margin + 4, y + 4.5);
        doc.text('DUE DATE', margin + 55, y + 4.5);
        doc.setFontSize(10);
        doc.setTextColor(13, 17, 23);
        doc.text(fmtDate(invoiceDate), margin + 4, y + 10);
        doc.text(fmtDate(dueDate), margin + 55, y + 10);

        y += 20;

        // Line items table header
        doc.setFillColor(13, 17, 23);
        doc.rect(margin, y, W - margin * 2, 8, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(139, 148, 158);
        doc.text('DESCRIPTION', margin + 3, y + 5.5);
        doc.text('QTY', margin + 95, y + 5.5, { align: 'right' });
        doc.text('RATE', margin + 125, y + 5.5, { align: 'right' });
        doc.text('AMOUNT', W - margin - 2, y + 5.5, { align: 'right' });
        y += 11;

        visibleItems.forEach((item, idx) => {
            const qty = parseFloat(item.qty) || 0;
            const rate = parseFloat(item.rate) || 0;
            const amt = qty * rate;
            if (idx % 2 === 0) {
                doc.setFillColor(250, 251, 252);
                doc.rect(margin, y - 3, W - margin * 2, 9, 'F');
            }
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(9);
            doc.setTextColor(28, 33, 40);
            doc.text(item.description || 'Service', margin + 3, y + 2.5);
            doc.setTextColor(68, 76, 86);
            doc.text(String(qty), margin + 95, y + 2.5, { align: 'right' });
            doc.text(sym + rate.toFixed(2), margin + 125, y + 2.5, { align: 'right' });
            doc.text(sym + amt.toFixed(2), W - margin - 2, y + 2.5, { align: 'right' });
            y += 9;
        });

        y += 4;

        // Totals
        const totalsX = W - margin - 60;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(139, 148, 158);
        doc.text('Subtotal', totalsX, y);
        doc.setTextColor(28, 33, 40);
        doc.text(sym + sub.toFixed(2), W - margin - 2, y, { align: 'right' });
        y += 6;

        if (discountRate > 0) {
            doc.setTextColor(139, 148, 158);
            doc.text(`Discount (${discountRate}%)`, totalsX, y);
            doc.setTextColor(16, 185, 129);
            doc.text('-' + sym + discountAmt.toFixed(2), W - margin - 2, y, { align: 'right' });
            y += 6;
        }

        if (taxRateNum > 0) {
            doc.setTextColor(139, 148, 158);
            doc.text(`${taxLabel} (${taxRateNum}%)`, totalsX, y);
            doc.setTextColor(28, 33, 40);
            doc.text(sym + tax.toFixed(2), W - margin - 2, y, { align: 'right' });
            y += 6;
        }

        doc.setDrawColor(13, 17, 23);
        doc.setLineWidth(0.5);
        doc.line(totalsX, y, W - margin, y);
        y += 5;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(13, 17, 23);
        doc.text('Total Due', totalsX, y);
        doc.setTextColor(16, 185, 129);
        doc.setFontSize(14);
        doc.text(sym + total.toFixed(2), W - margin - 2, y, { align: 'right' });
        y += 10;

        // Notes
        if (notes) {
            doc.setDrawColor(234, 238, 242);
            doc.setLineWidth(0.3);
            doc.line(margin, y, W - margin, y);
            y += 6;
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(8);
            doc.setTextColor(139, 148, 158);
            doc.text('NOTES & PAYMENT TERMS', margin, y);
            y += 5;
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(9);
            doc.setTextColor(68, 76, 86);
            const splitNotes = doc.splitTextToSize(notes, W - margin * 2);
            doc.text(splitNotes, margin, y);
        }

        // Footer
        doc.setFillColor(13, 17, 23);
        doc.rect(0, 282, W, 15, 'F');
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(139, 148, 158);
        doc.text(
            'Generated with the SideStackers Free Invoice Generator — sidestackers.com/invoice-generator',
            W / 2,
            291,
            { align: 'center' }
        );

        doc.save(`${invoiceNumber || 'invoice'}-${(clientName || 'client').replace(/\s+/g, '-')}.pdf`);
        toast.success('Invoice downloaded!');

        if (typeof window !== 'undefined' && (window as any).gtag) {
            (window as any).gtag('event', 'invoice_downloaded', {
                event_category: 'Tools',
                event_label: 'invoice-generator',
            });
        }
    };

    const sym = currency;

    return (
        <div className="grid lg:grid-cols-2 gap-6 items-start">
            {/* LEFT: Form */}
            <div className="space-y-5">
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-emerald-600">Your Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="your-name">Your Name / Business Name</Label>
                            <Input id="your-name" placeholder="Jane Smith Design" value={yourName} onChange={e => setYourName(e.target.value)} />
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="your-email">Your Email</Label>
                            <Input id="your-email" type="email" placeholder="jane@janesmith.com" value={yourEmail} onChange={e => setYourEmail(e.target.value)} />
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="your-address">Your Address (optional)</Label>
                            <Textarea id="your-address" placeholder={'123 Freelance Lane\nAustin, TX'} rows={2} value={yourAddress} onChange={e => setYourAddress(e.target.value)} />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-emerald-600">Client Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="client-name">Client Name / Company</Label>
                            <Input id="client-name" placeholder="Acme Corp" value={clientName} onChange={e => setClientName(e.target.value)} />
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="client-email">Client Email</Label>
                            <Input id="client-email" type="email" placeholder="billing@acmecorp.com" value={clientEmail} onChange={e => setClientEmail(e.target.value)} />
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="client-address">Client Address (optional)</Label>
                            <Textarea id="client-address" placeholder={'456 Client Street\nNew York, NY'} rows={2} value={clientAddress} onChange={e => setClientAddress(e.target.value)} />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-emerald-600">Invoice Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="invoice-number">Invoice Number</Label>
                                <Input id="invoice-number" placeholder="INV-001" value={invoiceNumber} onChange={e => setInvoiceNumber(e.target.value)} />
                            </div>
                            <div className="space-y-1.5">
                                <Label>Currency</Label>
                                <Select value={currency} onValueChange={setCurrency}>
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        {CURRENCIES.map(c => (
                                            <SelectItem key={c.symbol} value={c.symbol}>{c.label}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="invoice-date">Invoice Date</Label>
                                <Input id="invoice-date" type="date" value={invoiceDate} onChange={e => setInvoiceDate(e.target.value)} />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="due-date">Due Date</Label>
                                <Input id="due-date" type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-emerald-600">Services / Line Items</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="hidden sm:grid grid-cols-[2fr_70px_90px_100px_36px] gap-2 pb-2 border-b border-slate-100 mb-2">
                            {['Description', 'Qty', 'Rate', 'Amount', ''].map((h, i) => (
                                <span key={i} className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{h}</span>
                            ))}
                        </div>
                        <div className="space-y-2">
                            {lineItems.map(item => {
                                const amount = (parseFloat(item.qty) || 0) * (parseFloat(item.rate) || 0);
                                return (
                                    <div key={item.id} className="grid grid-cols-2 sm:grid-cols-[2fr_70px_90px_100px_36px] gap-2 items-center bg-slate-50 sm:bg-transparent rounded-lg p-2 sm:p-0">
                                        <Input className="col-span-2 sm:col-span-1" placeholder="Service description" value={item.description} onChange={e => updateLine(item.id, 'description', e.target.value)} />
                                        <Input type="number" min="0" step="0.5" placeholder="1" value={item.qty} onChange={e => updateLine(item.id, 'qty', e.target.value)} />
                                        <Input type="number" min="0" step="0.01" placeholder="0.00" value={item.rate} onChange={e => updateLine(item.id, 'rate', e.target.value)} />
                                        <div className="flex items-center px-3 h-9 rounded-md border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-600 overflow-hidden">
                                            {sym}{amount.toFixed(2)}
                                        </div>
                                        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-500 col-span-2 sm:col-span-1" onClick={() => removeLine(item.id)} title="Remove line">
                                            <X className="w-4 h-4" />
                                        </Button>
                                    </div>
                                );
                            })}
                        </div>
                        <Button variant="outline" className="w-full mt-3 border-dashed text-emerald-600 hover:text-emerald-700" onClick={addLine}>
                            <Plus className="w-4 h-4 mr-1" /> Add Line Item
                        </Button>

                        <div className="mt-5 pt-4 border-t border-slate-100 space-y-1 text-sm">
                            <div className="flex justify-end gap-8">
                                <span className="text-slate-400 min-w-[120px] text-right">Subtotal</span>
                                <span className="font-semibold min-w-[90px] text-right">{sym}{totals.sub.toFixed(2)}</span>
                            </div>
                            {totals.discountRate > 0 && (
                                <div className="flex justify-end gap-8">
                                    <span className="text-slate-400 min-w-[120px] text-right">Discount ({totals.discountRate}%)</span>
                                    <span className="font-semibold min-w-[90px] text-right text-emerald-600">-{sym}{totals.discountAmt.toFixed(2)}</span>
                                </div>
                            )}
                            {totals.taxRateNum > 0 && (
                                <div className="flex justify-end gap-8">
                                    <span className="text-slate-400 min-w-[120px] text-right">{taxName || 'Tax'} ({totals.taxRateNum}%)</span>
                                    <span className="font-semibold min-w-[90px] text-right">{sym}{totals.tax.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="flex justify-end gap-8 border-t-2 border-slate-900 mt-2 pt-3 text-lg">
                                <span className="font-bold text-slate-900 min-w-[120px] text-right">Total Due</span>
                                <span className="font-extrabold text-emerald-600 min-w-[90px] text-right text-xl">{sym}{totals.total.toFixed(2)}</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-emerald-600">Tax &amp; Discount (optional)</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="tax-rate">Tax Rate (%)</Label>
                                <Input id="tax-rate" type="number" min="0" max="100" step="0.1" placeholder="0" value={taxRate} onChange={e => setTaxRate(e.target.value)} />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="tax-name">Tax Label</Label>
                                <Input id="tax-name" placeholder="VAT / GST / Sales Tax" value={taxName} onChange={e => setTaxName(e.target.value)} />
                            </div>
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="discount">Discount (%)</Label>
                            <Input id="discount" type="number" min="0" max="100" step="0.1" placeholder="0" value={discount} onChange={e => setDiscount(e.target.value)} />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-emerald-600">Notes &amp; Payment Terms</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-1.5">
                            <Label htmlFor="notes">Notes (visible on invoice)</Label>
                            <Textarea id="notes" rows={3} placeholder={'Payment due within 14 days. Bank transfer preferred.\nAccount: 12345678 | Routing: 000000000'} value={notes} onChange={e => setNotes(e.target.value)} />
                        </div>
                    </CardContent>
                </Card>

                <div className="flex gap-3 flex-wrap">
                    <Button size="lg" className="flex-1 bg-emerald-600 hover:bg-emerald-700 font-bold" onClick={downloadPDF}>
                        <Download className="w-4 h-4 mr-2" /> Download PDF Invoice
                    </Button>
                    <Button size="lg" variant="outline" onClick={resetForm}>
                        <RotateCcw className="w-4 h-4 mr-2" /> Clear
                    </Button>
                </div>
            </div>

            {/* RIGHT: Live preview */}
            <div className="lg:sticky lg:top-24">
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
                    <div className="bg-slate-900 px-5 py-3 flex items-center justify-between">
                        <div className="flex gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                            <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                            <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                        </div>
                        <span className="text-xs font-semibold text-slate-400">Live Preview</span>
                        <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 h-8 text-xs font-bold" onClick={downloadPDF}>
                            <Download className="w-3.5 h-3.5 mr-1" /> PDF
                        </Button>
                    </div>

                    <div className="p-6 md:p-10 text-[13px]">
                        <div className="flex justify-between items-start flex-wrap gap-4 mb-8">
                            <div>
                                <div className="text-xl font-extrabold text-slate-900">{yourName || 'Your Name'}</div>
                                <div className="text-xs text-slate-400 mt-1">{yourEmail}</div>
                                <div className="text-xs text-slate-600 whitespace-pre-line">{yourAddress}</div>
                            </div>
                            <div className="text-right">
                                <div className="text-2xl font-extrabold text-emerald-600 uppercase tracking-[0.15em]">Invoice</div>
                                <div className="text-xs text-slate-400 mt-1">{invoiceNumber || 'INV-001'}</div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-7">
                            <div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Billed To</div>
                                <div className="font-bold text-slate-900 text-sm">{clientName || 'Client Name'}</div>
                                <div className="text-xs text-slate-600">{clientEmail}</div>
                                <div className="text-xs text-slate-600 whitespace-pre-line">{clientAddress}</div>
                            </div>
                            <div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">From</div>
                                <div className="font-bold text-slate-900 text-sm">{yourName || 'Your Name'}</div>
                                <div className="text-xs text-slate-600">{yourEmail}</div>
                            </div>
                        </div>

                        <div className="flex gap-8 bg-slate-50 rounded-lg px-4 py-3 mb-7 flex-wrap">
                            <div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Invoice Date</div>
                                <div className="font-bold text-slate-900 text-[13px]">{fmtDate(invoiceDate)}</div>
                            </div>
                            <div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Payment Due</div>
                                <div className="font-bold text-slate-900 text-[13px]">{fmtDate(dueDate)}</div>
                            </div>
                        </div>

                        <table className="w-full border-collapse mb-5">
                            <thead>
                                <tr>
                                    <th className="text-left text-[10px] uppercase tracking-wider text-slate-400 font-bold pb-2 border-b-2 border-slate-100">Description</th>
                                    <th className="text-right text-[10px] uppercase tracking-wider text-slate-400 font-bold pb-2 border-b-2 border-slate-100">Qty</th>
                                    <th className="text-right text-[10px] uppercase tracking-wider text-slate-400 font-bold pb-2 border-b-2 border-slate-100">Rate</th>
                                    <th className="text-right text-[10px] uppercase tracking-wider text-slate-400 font-bold pb-2 border-b-2 border-slate-100">Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {visibleItems.length === 0 ? (
                                    <tr><td colSpan={4} className="text-center text-slate-300 py-5">Add line items on the left</td></tr>
                                ) : (
                                    visibleItems.map(item => {
                                        const qty = parseFloat(item.qty) || 0;
                                        const rate = parseFloat(item.rate) || 0;
                                        return (
                                            <tr key={item.id}>
                                                <td className="py-2.5 border-b border-slate-100 text-slate-900">{item.description || 'Service'}</td>
                                                <td className="py-2.5 border-b border-slate-100 text-right">{qty}</td>
                                                <td className="py-2.5 border-b border-slate-100 text-right">{sym}{rate.toFixed(2)}</td>
                                                <td className="py-2.5 border-b border-slate-100 text-right">{sym}{(qty * rate).toFixed(2)}</td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>

                        <div className="flex flex-col items-end gap-1 mb-7">
                            <div className="flex gap-10 text-[13px]">
                                <span className="text-slate-400 min-w-[90px] text-right">Subtotal</span>
                                <span className="font-semibold min-w-[80px] text-right">{sym}{totals.sub.toFixed(2)}</span>
                            </div>
                            {totals.discountRate > 0 && (
                                <div className="flex gap-10 text-[13px]">
                                    <span className="text-slate-400 min-w-[90px] text-right">Discount ({totals.discountRate}%)</span>
                                    <span className="font-semibold min-w-[80px] text-right text-emerald-600">-{sym}{totals.discountAmt.toFixed(2)}</span>
                                </div>
                            )}
                            {totals.taxRateNum > 0 && (
                                <div className="flex gap-10 text-[13px]">
                                    <span className="text-slate-400 min-w-[90px] text-right">{taxName || 'Tax'} ({totals.taxRateNum}%)</span>
                                    <span className="font-semibold min-w-[80px] text-right">{sym}{totals.tax.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="flex gap-10 border-t-2 border-slate-900 pt-2.5 mt-1.5">
                                <span className="font-bold text-slate-900 text-sm min-w-[90px] text-right">Total Due</span>
                                <span className="font-extrabold text-emerald-600 text-lg min-w-[80px] text-right">{sym}{totals.total.toFixed(2)}</span>
                            </div>
                        </div>

                        {notes && (
                            <div className="border-t border-slate-100 pt-4">
                                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Notes &amp; Payment Terms</div>
                                <div className="text-xs text-slate-600 whitespace-pre-line">{notes}</div>
                            </div>
                        )}

                        <div className="mt-8 text-center text-[11px] text-slate-300">
                            Generated with the SideStackers Free Invoice Generator
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
