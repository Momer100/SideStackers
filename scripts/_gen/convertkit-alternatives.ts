import { page, renderToPng, rrect, text, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'convertkit-alternatives';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: monthly cost at 5,000 subs (data: comparison table L128-136) ──
type Bar = { name: string; price: number; label: string; key: NeonKey };
const bars: Bar[] = [
  { name: 'MailerLite', price: 18, label: '$18/mo', key: 'sky' },
  { name: 'Brevo', price: 25, label: '$25/mo', key: 'sky' },
  { name: 'AWeber', price: 30, label: '$30/mo', key: 'sky' },
  { name: 'ConvertKit', price: 41, label: '$41/mo', key: 'amber' },
  { name: 'Beehiiv', price: 49, label: '$49/mo', key: 'emerald' },
  { name: 'GetResponse', price: 49, label: '$49/mo', key: 'sky' },
  { name: 'Mailchimp', price: 60, label: '$60/mo', key: 'sky' },
  { name: 'ActiveCampaign', price: 79, label: '$79/mo', key: 'sky' },
  { name: 'Drip', price: 154, label: '$154/mo', key: 'rose' },
];

function chart1(): string {
  const nameX = 96, barX = 500, barMaxW = 660, scaleMax = 160, barH = 62, top = 400, rowH = 116;
  let s = '';
  bars.forEach((b, i) => {
    const y = top + i * rowH;
    const isCK = b.name === 'ConvertKit';
    s += text(nameX, y + 8, b.name, { size: 34, weight: isCK ? 700 : 600, fill: b.key === 'amber' ? NEON.amber : b.key === 'emerald' ? NEON.emerald : b.key === 'rose' ? NEON.rose : C.ink });
    s += rrect(barX, y - 34, barMaxW, barH, { fill: '#ffffff', opacity: 0.05, rx: 14 });
    const w = (b.price / scaleMax) * barMaxW;
    s += rrect(barX, y - 34, Math.max(w, 22), barH, { fill: NEON[b.key], rx: 14, filter: `url(#glow-${b.key})` });
    s += text(barX + Math.max(w, 22) + 20, y + 8, b.label, { size: 32, weight: 700, fill: NEON[b.key] });
  });
  return s;
}

// ── Infographic 2: best-for matrix, 8 alternatives (data: quick-answer L60-67 + table) ──
type Cell = { name: string; tag: string; price: string; key: NeonKey };
const cells: Cell[] = [
  { name: 'Beehiiv', tag: 'Newsletter growth', price: '$49/mo', key: 'emerald' },
  { name: 'MailerLite', tag: 'Budget-friendly', price: '$18/mo', key: 'sky' },
  { name: 'ActiveCampaign', tag: 'Automation + CRM', price: '$79/mo', key: 'violet' },
  { name: 'Mailchimp', tag: 'All-in-one marketing', price: '$60/mo', key: 'amber' },
  { name: 'Drip', tag: 'E-commerce email', price: '$154/mo', key: 'rose' },
  { name: 'AWeber', tag: 'Simple & reliable', price: '$30/mo', key: 'sky' },
  { name: 'GetResponse', tag: 'Webinars + email', price: '$49/mo', key: 'violet' },
  { name: 'Brevo', tag: 'Email + SMS', price: '$25/mo', key: 'emerald' },
];

function chart2(): string {
  const x0 = 96, gap = 36, cw = (1408 - gap) / 2, cy = 372, ch = 200, rgap = 28;
  let s = '';
  cells.forEach((c, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = x0 + col * (cw + gap), y = cy + row * (ch + rgap);
    s += rrect(x, y, cw, ch, { fill: C.card, stroke: C.border, sw: 2, rx: 22 });
    s += rrect(x, y, 12, ch, { fill: NEON[c.key], rx: 6, filter: `url(#glow-${c.key})` });
    s += text(x + 44, y + 84, c.name, { size: 38, weight: 700, fill: C.ink });
    s += text(x + 44, y + 138, c.tag, { size: 30, weight: 500, fill: C.sub });
    s += text(x + cw - 40, y + 118, c.price, { size: 46, weight: 700, fill: NEON[c.key], anchor: 'end' });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: '8 Alternatives Compared',
      title: ['ConvertKit Alts:', 'Cost at 5,000 Subs'],
      kickerColor: 'sky',
      accents: ['sky', 'rose'],
      footer: 'Source: platform pricing pages, 2026',
    }, chart1()),
    `${OUT}/convertkit-alternatives-pricing.png`,
  );
  await renderToPng(
    page({
      kicker: 'Which One Fits You?',
      title: ['Best ConvertKit', 'Alternative by Goal'],
      kickerColor: 'emerald',
      accents: ['emerald', 'violet'],
      footer: 'Source: SideStackers ConvertKit alternatives guide',
    }, chart2()),
    `${OUT}/convertkit-alternatives-best-for.png`,
  );
}

main();
