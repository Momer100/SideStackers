import { page, renderToPng, rrect, text, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'best-freelance-writing-platforms';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: hourly earnings ranges (data: earnings fields L44-244) ──
type Row = { name: string; lo: number; hi: number; label: string; key: NeonKey };
const rows: Row[] = [
  { name: 'The Copywriter', lo: 75, hi: 250, label: '$75–250', key: 'emerald' },
  { name: 'LinkedIn Marketplace', lo: 75, hi: 200, label: '$75–200', key: 'emerald' },
  { name: 'Contently', lo: 50, hi: 200, label: '$50–200', key: 'emerald' },
  { name: 'Upwork', lo: 30, hi: 100, label: '$30–100', key: 'sky' },
  { name: 'ProBlogger Job Board', lo: 25, hi: 75, label: '$25–75', key: 'sky' },
  { name: 'Fiverr', lo: 20, hi: 60, label: '$20–60', key: 'sky' },
  { name: 'Scripted', lo: 20, hi: 50, label: '$20–50', key: 'sky' },
  { name: 'WriterAccess', lo: 15, hi: 40, label: '$15–40', key: 'amber' },
  { name: 'Content mills', lo: 5, hi: 15, label: '$5–15', key: 'rose' },
];

function chart1(): string {
  const nameX = 96, axisX = 520, axisW = 820, scaleMax = 250, barH = 48, top = 410, rowH = 118;
  let s = '';
  // ticks
  [0, 50, 100, 150, 200, 250].forEach((v) => {
    const x = axisX + (v / scaleMax) * axisW;
    s += `<line x1="${x}" y1="370" x2="${x}" y2="${top + rows.length * rowH - 90}" stroke="${C.border}" stroke-width="1" opacity="0.5"/>`;
    s += text(x, 352, `$${v}`, { size: 21, fill: C.sub, anchor: 'middle' });
  });
  rows.forEach((r, i) => {
    const y = top + i * rowH;
    s += text(nameX, y + 4, r.name, { size: 31, weight: 600, fill: C.ink });
    const x1 = axisX + (r.lo / scaleMax) * axisW;
    const x2 = axisX + (r.hi / scaleMax) * axisW;
    s += rrect(x1, y - 28, Math.max(x2 - x1, barH), barH, { fill: NEON[r.key], rx: barH / 2, filter: `url(#glow-${r.key})` });
    s += text(x2 + 22, y + 4, r.label + '/hr', { size: 29, weight: 700, fill: NEON[r.key] });
  });
  return s;
}

// ── Infographic 2: three platform tiers (data: earnings + bestFor fields) ──
type Tier = { name: string; rate: string; who: string; platforms: string[]; key: NeonKey };
const tiers: Tier[] = [
  { name: 'Premium', rate: '$75–250/hr', who: 'Experienced writers with a portfolio', platforms: ['Contently', 'The Copywriter', 'LinkedIn Marketplace'], key: 'emerald' },
  { name: 'Mid-range', rate: '$25–100/hr', who: 'Building a portfolio & steady work', platforms: ['Upwork', 'ProBlogger', 'Scripted'], key: 'sky' },
  { name: 'Entry', rate: '$5–60/hr', who: 'Beginners & high-volume writers', platforms: ['Fiverr', 'WriterAccess', 'Content mills'], key: 'amber' },
];

function chart2(): string {
  const x0 = 96, gap = 32, cw = (1408 - 2 * gap) / 3, cy = 380, ch = 840;
  let s = '';
  tiers.forEach((t, i) => {
    const x = x0 + i * (cw + gap);
    s += rrect(x, cy, cw, ch, { fill: C.card, stroke: C.border, sw: 2, rx: 26 });
    s += rrect(x, cy, cw, 12, { fill: NEON[t.key], rx: 6, filter: `url(#glow-${t.key})` });
    s += text(x + 36, cy + 82, t.name, { size: 42, weight: 700, fill: C.ink });
    s += text(x + 36, cy + 168, t.rate, { size: 52, weight: 700, fill: NEON[t.key], filter: `url(#glow-${t.key})` });
    s += `<line x1="${x + 36}" y1="${cy + 212}" x2="${x + cw - 36}" y2="${cy + 212}" stroke="${C.border}" stroke-width="1.5"/>`;
    t.platforms.forEach((p, j) => {
      const y = cy + 280 + j * 74;
      s += `<circle cx="${x + 46}" cy="${y - 10}" r="6" fill="${NEON[t.key]}"/>`;
      s += text(x + 68, y, p, { size: 31, weight: 600, fill: C.ink });
    });
    s += text(x + 36, cy + 560, 'BEST FOR', { size: 22, weight: 700, fill: NEON[t.key], letter: 2 });
    // wrap who into up to 2 lines
    const words = t.who.split(' ');
    const mid = Math.ceil(words.length / 2);
    s += text(x + 36, cy + 614, words.slice(0, mid).join(' '), { size: 29, weight: 500, fill: C.sub });
    s += text(x + 36, cy + 654, words.slice(mid).join(' '), { size: 29, weight: 500, fill: C.sub });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'Where Writers Earn',
      title: ['Freelance Writing:', 'Pay by Platform'],
      kickerColor: 'emerald',
      accents: ['emerald', 'rose'],
      footer: 'Source: SideStackers freelance writing platforms guide',
    }, chart1()),
    `${OUT}/writing-platform-rates.png`,
  );
  await renderToPng(
    page({
      kicker: 'Pick Your Tier',
      title: ['3 Tiers of Writing', 'Platforms'],
      kickerColor: 'sky',
      accents: ['sky', 'amber'],
      footer: 'Source: SideStackers freelance writing platforms guide',
    }, chart2()),
    `${OUT}/writing-platform-tiers.png`,
  );
}

main();
