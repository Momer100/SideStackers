import { page, renderToPng, rrect, text, C, NEON } from '../render-svg';

const SLUG = 'hostinger-vs-hostgator';
const OUT = `public/images/blog/${SLUG}`;

const H = NEON.sky, G = NEON.amber;

// ── Infographic 1: head-to-head (data: side-by-side table L155-207) ──
type Row = { label: string; h: string; g: string; win: 'H' | 'G' | null };
const rows: Row[] = [
  { label: 'Entry price', h: '$2.99/mo', g: '$3.75/mo', win: 'H' },
  { label: 'Server tech', h: 'LiteSpeed + NVMe', g: 'Apache + SSD', win: 'H' },
  { label: 'GTmetrix TTFB', h: '271ms', g: '545ms', win: 'H' },
  { label: 'GTmetrix performance', h: '98%', g: '81%', win: 'H' },
  { label: 'Data centers', h: '11+ · 4 continents', g: 'US only', win: 'H' },
  { label: 'WordPress.org pick', h: 'Yes', g: 'No', win: 'H' },
  { label: 'Phone support', h: 'No', g: '24/7', win: 'G' },
  { label: 'Free email', h: '1 year (Titan)', g: '1-mo M365 trial', win: 'H' },
  { label: 'Uptime guarantee', h: '99.9%', g: '99%', win: 'H' },
];

function plate(x: number, name: string, sub: string, col: string): string {
  let s = rrect(x, 360, 448, 150, { fill: col + '1e', stroke: col, sw: 2, rx: 22 });
  const cx = x + 224;
  s += text(cx, 428, name, { size: 40, weight: 700, fill: col, anchor: 'middle' });
  s += text(cx, 476, sub, { size: 24, weight: 500, fill: C.sub, anchor: 'middle' });
  return s;
}

function chart1(): string {
  const hcx = 320, mcx = 800, scx = 1280;
  let s = plate(96, 'HOSTINGER', 'Most users · global · WP', H);
  s += plate(1056, 'HOSTGATOR', 'US sites · cPanel · phone', G);
  s += `<circle cx="${mcx}" cy="435" r="46" fill="${C.card}" stroke="${C.border}" stroke-width="2"/>`;
  s += text(mcx, 450, 'VS', { size: 34, weight: 700, fill: C.ink, anchor: 'middle' });
  const top = 580, rowH = 90;
  rows.forEach((r, i) => {
    const y = top + i * rowH;
    if (i % 2 === 0) s += rrect(96, y - 34, 1408, rowH - 12, { fill: '#ffffff', opacity: 0.03, rx: 16 });
    const hWin = r.win === 'H', gWin = r.win === 'G';
    s += text(mcx, y + 12, r.label, { size: 27, weight: 600, fill: C.sub, anchor: 'middle' });
    s += text(hcx, y + 12, (hWin ? '● ' : '') + r.h, { size: 33, weight: hWin ? 700 : 500, fill: hWin ? H : C.ink, anchor: 'middle', opacity: gWin ? 0.6 : 1 });
    s += text(scx, y + 12, (gWin ? '● ' : '') + r.g, { size: 33, weight: gWin ? 700 : 500, fill: gWin ? G : C.ink, anchor: 'middle', opacity: hWin ? 0.6 : 1 });
  });
  return s;
}

// ── Infographic 2: performance bars (data: L294 GTmetrix TTFB 271 vs 545; L176 perf 98 vs 81) ──
function labeledBar(x: number, y: number, brand: string, valueLabel: string, w: number, key: 'sky' | 'amber'): string {
  const barX = 430, barH = 72;
  let s = text(x, y + 48, brand, { size: 32, weight: 700, fill: NEON[key] });
  s += rrect(barX, y, 830, barH, { fill: '#ffffff', opacity: 0.05, rx: 16 });
  s += rrect(barX, y, w, barH, { fill: NEON[key], rx: 16, filter: `url(#glow-${key})` });
  s += text(barX + w - 24, y + 50, valueLabel, { size: 40, weight: 700, fill: '#04121f', anchor: 'end' });
  return s;
}

function chart2(): string {
  const x = 96;
  let s = '';
  // Section 1: TTFB (lower is better)
  s += text(x, 420, 'GTmetrix TTFB', { size: 40, weight: 700, fill: C.ink });
  s += text(x, 464, 'lower is better', { size: 27, weight: 500, fill: C.sub });
  const ttfbMax = 600, ttfbW = 830;
  s += labeledBar(x, 510, 'Hostinger', '271ms', (271 / ttfbMax) * ttfbW, 'sky');
  s += labeledBar(x, 612, 'HostGator', '545ms', (545 / ttfbMax) * ttfbW, 'amber');
  // Section 2: performance score (higher is better)
  s += text(x, 800, 'GTmetrix Performance Score', { size: 40, weight: 700, fill: C.ink });
  s += text(x, 844, 'higher is better', { size: 27, weight: 500, fill: C.sub });
  const scoreW = 830;
  s += labeledBar(x, 890, 'Hostinger', '98%', (98 / 100) * scoreW, 'sky');
  s += labeledBar(x, 992, 'HostGator', '81%', (81 / 100) * scoreW, 'amber');
  // banner
  const by = 1130;
  s += rrect(x, by, 1408, 150, { fill: '#04212e', stroke: NEON.sky, sw: 2.5, rx: 24 });
  s += text(x + 48, by + 66, 'RESPONSE TIME', { size: 28, weight: 700, fill: NEON.sky, letter: 2 });
  s += text(x + 48, by + 120, 'Hostinger responded about twice as fast', { size: 30, weight: 500, fill: C.ink });
  s += text(x + 1408 - 48, by + 108, '2× faster', { size: 66, weight: 700, fill: NEON.sky, anchor: 'end', filter: 'url(#glow-sky)' });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'Head to Head · 2026',
      title: ['Hostinger vs', 'HostGator'],
      kickerColor: 'sky',
      accents: ['sky', 'amber'],
      footer: 'Sources: GTmetrix, hostadvice.com, published rates',
    }, chart1()),
    `${OUT}/hostinger-vs-hostgator-comparison.png`,
  );
  await renderToPng(
    page({
      kicker: 'Real Test Data',
      title: ['Speed &', 'Performance'],
      kickerColor: 'sky',
      accents: ['sky', 'amber'],
      footer: 'Sources: GTmetrix + hostadvice.com testing',
    }, chart2()),
    `${OUT}/hostinger-vs-hostgator-performance.png`,
  );
}

main();
