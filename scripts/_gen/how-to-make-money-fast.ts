import { page, renderToPng, rrect, text, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'how-to-make-money-fast';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: hourly pay by method (data: earnings fields, hourly methods only) ──
type Row = { name: string; lo: number; hi: number; label: string; key: NeonKey };
const rows: Row[] = [
  { name: 'Freelancing', lo: 20, hi: 150, label: '$20–150', key: 'emerald' },
  { name: 'Local odd jobs', lo: 17, hi: 45, label: '$17–45', key: 'sky' },
  { name: 'Babysitting', lo: 13, hi: 36, label: '$13–36', key: 'sky' },
  { name: 'Food delivery', lo: 16, hi: 27, label: '$16–27', key: 'sky' },
  { name: 'Virtual assistant', lo: 26.2, hi: 26.2, label: '$26 avg', key: 'violet' },
  { name: 'Rideshare driving', lo: 15, hi: 25, label: '$15–25', key: 'sky' },
  { name: 'Online surveys', lo: 1, hi: 2, label: '$1–2', key: 'rose' },
];

function chart1(): string {
  const nameX = 96, axisX = 520, axisW = 820, scaleMax = 150, barH = 52, top = 430, rowH = 138;
  let s = '';
  [0, 50, 100, 150].forEach((v) => {
    const x = axisX + (v / scaleMax) * axisW;
    s += `<line x1="${x}" y1="392" x2="${x}" y2="${top + rows.length * rowH - 110}" stroke="${C.border}" stroke-width="1" opacity="0.5"/>`;
    s += text(x, 374, `$${v}`, { size: 21, fill: C.sub, anchor: 'middle' });
  });
  rows.forEach((r, i) => {
    const y = top + i * rowH;
    s += text(nameX, y + 4, r.name, { size: 32, weight: 600, fill: C.ink });
    const x1 = axisX + (r.lo / scaleMax) * axisW;
    const x2 = axisX + (r.hi / scaleMax) * axisW;
    s += rrect(x1, y - 30, Math.max(x2 - x1, barH), barH, { fill: NEON[r.key], rx: barH / 2, filter: `url(#glow-${r.key})` });
    s += text(Math.max(x2, x1 + barH) + 22, y + 4, r.label + '/hr', { size: 30, weight: 700, fill: NEON[r.key] });
  });
  return s;
}

// ── Infographic 2: speed to first payout (data: speed fields per method) ──
type Tier = { label: string; sub: string; methods: string[]; key: NeonKey };
const tiers: Tier[] = [
  { label: 'Same day', sub: 'cash today', methods: ['Online surveys', 'Food delivery'], key: 'emerald' },
  { label: 'Within a week', sub: '1–7 days', methods: ['Rideshare', 'Sell your stuff', 'Local odd jobs', 'App testing', 'Dog walking', 'Yard sale'], key: 'sky' },
  { label: '1–3 weeks', sub: 'set-up needed', methods: ['Freelancing', 'Virtual assistant', 'Babysitting'], key: 'violet' },
  { label: '3+ months', sub: 'builds over time', methods: ['Affiliate marketing'], key: 'amber' },
];

function chart2(): string {
  const x0 = 96, gap = 24, cols = 4, cw = (1408 - (cols - 1) * gap) / cols, cy = 380, ch = 930;
  let s = '';
  tiers.forEach((t, i) => {
    const x = x0 + i * (cw + gap);
    s += rrect(x, cy, cw, ch, { fill: C.card, stroke: C.border, sw: 2, rx: 22 });
    s += rrect(x, cy, cw, 12, { fill: NEON[t.key], rx: 6, filter: `url(#glow-${t.key})` });
    s += text(x + 28, cy + 74, t.label, { size: 33, weight: 700, fill: NEON[t.key] });
    s += text(x + 28, cy + 116, t.sub, { size: 24, weight: 500, fill: C.sub });
    s += `<line x1="${x + 28}" y1="${cy + 148}" x2="${x + cw - 28}" y2="${cy + 148}" stroke="${C.border}" stroke-width="1.5"/>`;
    t.methods.forEach((m, j) => {
      const y = cy + 210 + j * 74;
      s += `<circle cx="${x + 38}" cy="${y - 10}" r="6" fill="${NEON[t.key]}"/>`;
      s += text(x + 58, y, m, { size: 27, weight: 500, fill: C.ink });
    });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: '12 Methods · 2026',
      title: ['Make Money Fast:', 'Pay per Hour'],
      kickerColor: 'emerald',
      accents: ['emerald', 'rose'],
      footer: 'Source: SideStackers make-money-fast guide',
    }, chart1()),
    `${OUT}/make-money-fast-hourly.png`,
  );
  await renderToPng(
    page({
      kicker: 'How Fast You Get Paid',
      title: ['Speed to Your', 'First Dollar'],
      kickerColor: 'sky',
      accents: ['emerald', 'amber'],
      footer: 'Source: SideStackers make-money-fast guide',
    }, chart2()),
    `${OUT}/make-money-fast-speed.png`,
  );
}

main();
