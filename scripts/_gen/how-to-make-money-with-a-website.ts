import { page, renderToPng, rrect, text, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'how-to-make-money-with-a-website';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: 12 monetization methods (data: methods array L22-34) ──
type M = { n: number; name: string; earn: string; time: string; key: NeonKey };
const methods: M[] = [
  { n: 1, name: 'Display ads', earn: '$15–55 RPM', time: '2–6 mo', key: 'sky' },
  { n: 2, name: 'Affiliate marketing', earn: '1–60% per sale', time: '1–6 mo', key: 'emerald' },
  { n: 3, name: 'Sell services', earn: '$30–200/hr', time: 'Days', key: 'amber' },
  { n: 4, name: 'Digital products', earn: '$5–200/sale', time: '1–3 mo', key: 'violet' },
  { n: 5, name: 'Sponsored content', earn: '$50–500+/post', time: '3–12 mo', key: 'sky' },
  { n: 6, name: 'Newsletter', earn: 'Ads + paid subs', time: '1–6 mo', key: 'emerald' },
  { n: 7, name: 'Sell the website', earn: '30–45× monthly profit', time: '12+ mo', key: 'rose' },
  { n: 8, name: 'Memberships', earn: '$5–50/member/mo', time: '3–12 mo', key: 'violet' },
  { n: 9, name: 'Online courses', earn: '$50–500/sale', time: '3–12 mo', key: 'sky' },
  { n: 10, name: 'Lead generation', earn: '$10–100+/lead', time: '2–6 mo', key: 'emerald' },
  { n: 11, name: 'Directory sites', earn: 'Listing fees + ads', time: '3–12 mo', key: 'amber' },
  { n: 12, name: 'Web design services', earn: '$500–5,000+/site', time: 'Days', key: 'rose' },
];

function chart1(): string {
  const x0 = 96, gap = 40, cw = (1408 - gap) / 2, cy = 366, ch = 142, rgap = 22;
  let s = '';
  methods.forEach((m, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = x0 + col * (cw + gap), y = cy + row * (ch + rgap);
    s += rrect(x, y, cw, ch, { fill: C.card, stroke: C.border, sw: 2, rx: 20 });
    s += `<circle cx="${x + 52}" cy="${y + 56}" r="30" fill="${NEON[m.key]}22" stroke="${NEON[m.key]}" stroke-width="2"/>`;
    s += text(x + 52, y + 66, String(m.n), { size: 30, weight: 700, fill: NEON[m.key], anchor: 'middle' });
    s += text(x + 104, y + 58, m.name, { size: 33, weight: 700, fill: C.ink });
    s += text(x + 104, y + 104, m.earn, { size: 27, weight: 500, fill: NEON[m.key] });
    s += text(x + cw - 28, y + 58, m.time, { size: 25, weight: 600, fill: C.sub, anchor: 'end' });
  });
  return s;
}

// ── Infographic 2: income stacking at 25k sessions (data: L44, L252, L134) ──
function chart2(): string {
  const x = 96, w = 1408;
  let s = '';
  // hero context
  s += rrect(x, 366, w, 130, { fill: C.card, stroke: C.border, sw: 2, rx: 22 });
  s += text(x + 40, 432, 'AT 25,000 SESSIONS / MONTH', { size: 30, weight: 700, fill: NEON.sky, letter: 2 });
  s += text(x + 40, 476, 'Stacking methods roughly triples the same traffic’s income', { size: 28, weight: 500, fill: C.sub });
  // bars
  const barX = 96, barMaxW = 1408, scaleMax = 2400, barH = 118;
  const bars = [
    { name: 'Display ads only', val: 625, draw: 625, label: '$625/mo', key: 'sky' as const },
    { name: 'Full monetization stack', val: 1925, draw: 1925, label: '$1,600–2,250/mo', key: 'emerald' as const },
  ];
  bars.forEach((b, i) => {
    const y = 590 + i * 240;
    s += text(barX, y - 16, b.name, { size: 36, weight: 700, fill: C.ink });
    s += rrect(barX, y, barMaxW, barH, { fill: '#ffffff', opacity: 0.05, rx: 20 });
    const wpx = (b.draw / scaleMax) * barMaxW;
    s += rrect(barX, y, wpx, barH, { fill: NEON[b.key], rx: 20, filter: `url(#glow-${b.key})` });
    s += text(barX + 30, y + 76, b.label, { size: 46, weight: 700, fill: '#04121f' });
  });
  // callouts
  const cy = 1090;
  s += rrect(x, cy, (w - 40) / 2, 150, { fill: C.cardHi, stroke: NEON.emerald, sw: 2, rx: 22 });
  s += text(x + 40, cy + 66, '82%', { size: 62, weight: 700, fill: NEON.emerald });
  s += text(x + 170, cy + 58, 'of top earners', { size: 28, weight: 500, fill: C.ink });
  s += text(x + 170, cy + 96, 'stack multiple methods', { size: 28, weight: 500, fill: C.ink });
  const x2 = x + (w - 40) / 2 + 40;
  s += rrect(x2, cy, (w - 40) / 2, 150, { fill: C.cardHi, stroke: NEON.sky, sw: 2, rx: 22 });
  s += text(x2 + 40, cy + 66, '$18–50', { size: 58, weight: 700, fill: NEON.sky });
  s += text(x2 + 260, cy + 58, 'ad RPM range,', { size: 28, weight: 500, fill: C.ink });
  s += text(x2 + 260, cy + 96, 'by niche & audience', { size: 28, weight: 500, fill: C.ink });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: '12 Real Methods · 2026',
      title: ['Make Money With', 'a Website'],
      kickerColor: 'emerald',
      accents: ['emerald', 'violet'],
      footer: 'Source: SideStackers website monetization guide',
    }, chart1()),
    `${OUT}/website-money-methods.png`,
  );
  await renderToPng(
    page({
      kicker: 'The Income Math',
      title: ['What a Website', 'Really Earns'],
      kickerColor: 'sky',
      accents: ['sky', 'emerald'],
      footer: 'Source: published RPM data & publisher surveys, 2026',
    }, chart2()),
    `${OUT}/website-money-income.png`,
  );
}

main();
