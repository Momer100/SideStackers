import { page, renderToPng, rrect, text, pill, C, NEON } from '../render-svg';

const SLUG = 'hostinger-vs-namecheap';
const OUT = `public/images/blog/${SLUG}`;

const H = NEON.sky, N = NEON.amber;

// ── Infographic 1: head-to-head (data: side-by-side table L60-122) ──
type Row = { label: string; h: string; n: string; win: 'H' | 'N' | null };
const rows: Row[] = [
  { label: 'Starting price', h: '$2.99/mo', n: '$1.58/mo', win: 'N' },
  { label: 'Renewal price', h: '$10.99/mo', n: '$3.88/mo', win: 'N' },
  { label: 'Sites on entry plan', h: '100 sites', n: '3 sites', win: 'H' },
  { label: 'Storage', h: '100GB NVMe', n: '20GB SSD', win: 'H' },
  { label: 'Free SSL', h: 'For life', n: 'Year 1 only', win: 'H' },
  { label: 'Free WHOIS privacy', h: 'Paid add-on', n: 'Free forever', win: 'N' },
  { label: 'Speed (TTFB)', h: '207ms', n: '280ms', win: 'H' },
  { label: 'Uptime', h: '99.98%', n: '99.93%', win: 'H' },
  { label: 'Support response', h: 'Under 3 min', n: '3–8 min', win: 'H' },
];

function plate(x: number, name: string, score: string, sub: string, col: string): string {
  let s = rrect(x, 350, 448, 190, { fill: col + '1e', stroke: col, sw: 2, rx: 22 });
  const cx = x + 224;
  s += text(cx, 410, name, { size: 38, weight: 700, fill: col, anchor: 'middle' });
  s += text(cx, 476, score, { size: 46, weight: 700, fill: C.ink, anchor: 'middle' });
  s += text(cx, 518, sub, { size: 25, weight: 500, fill: C.sub, anchor: 'middle' });
  return s;
}

function chart1(): string {
  const hcx = 320, mcx = 800, scx = 1280;
  let s = plate(96, 'HOSTINGER', '8.7 / 10', 'Best for hosting', H);
  s += plate(1056, 'NAMECHEAP', '7.4 / 10', 'Best for domains', N);
  s += `<circle cx="${mcx}" cy="445" r="46" fill="${C.card}" stroke="${C.border}" stroke-width="2"/>`;
  s += text(mcx, 460, 'VS', { size: 34, weight: 700, fill: C.ink, anchor: 'middle' });
  const top = 600, rowH = 90;
  rows.forEach((r, i) => {
    const y = top + i * rowH;
    if (i % 2 === 0) s += rrect(96, y - 34, 1408, rowH - 12, { fill: '#ffffff', opacity: 0.03, rx: 16 });
    const hWin = r.win === 'H', nWin = r.win === 'N';
    s += text(mcx, y + 12, r.label, { size: 27, weight: 600, fill: C.sub, anchor: 'middle' });
    s += text(hcx, y + 12, (hWin ? '● ' : '') + r.h, { size: 34, weight: hWin ? 700 : 500, fill: hWin ? H : C.ink, anchor: 'middle', opacity: nWin ? 0.6 : 1 });
    s += text(scx, y + 12, (nWin ? '● ' : '') + r.n, { size: 34, weight: nWin ? 700 : 500, fill: nWin ? N : C.ink, anchor: 'middle', opacity: hWin ? 0.6 : 1 });
  });
  return s;
}

// ── Infographic 2: "use both" split verdict (data: L60-97, L599-616, L631) ──
function panel(x: number, w: number, eyebrow: string, name: string, wins: string[], col: string, key: 'sky' | 'amber'): string {
  const ch = 830, cy = 400;
  let s = rrect(x, cy, w, ch, { fill: C.card, stroke: col, sw: 2.5, rx: 28 });
  s += rrect(x, cy, w, 12, { fill: col, rx: 6, filter: `url(#glow-${key})` });
  s += text(x + 44, cy + 78, eyebrow, { size: 27, weight: 700, fill: col, letter: 2 });
  s += text(x + 44, cy + 150, name, { size: 58, weight: 700, fill: C.ink });
  s += `<line x1="${x + 44}" y1="${cy + 192}" x2="${x + w - 44}" y2="${cy + 192}" stroke="${C.border}" stroke-width="1.5"/>`;
  wins.forEach((wn, j) => {
    const y = cy + 268 + j * 108;
    s += `<circle cx="${x + 58}" cy="${y - 10}" r="9" fill="${col}"/>`;
    s += `<path d="M ${x + 53} ${y - 10} l 4 5 l 8 -11" stroke="#04121f" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += text(x + 92, y, wn, { size: 33, weight: 600, fill: C.ink });
  });
  return s;
}

function chart2(): string {
  const lw = 688;
  let s = panel(96, lw, 'BEST FOR HOSTING', 'Hostinger', [
    '100 sites on entry plan',
    '207ms TTFB — faster',
    '99.98% uptime',
    'Free SSL for life',
    'From $2.99/mo intro',
  ], H, 'sky');
  s += panel(816, lw, 'BEST FOR DOMAINS', 'Namecheap', [
    '.com just $8.88 (year 1)',
    'Free WHOIS privacy forever',
    'Domain-first registrar',
    'Cheaper entry: $1.58/mo',
    'Hosting for 3 sites',
  ], N, 'amber');
  // center plus badge
  s += `<circle cx="800" cy="815" r="52" fill="${C.bg0}" stroke="${C.border}" stroke-width="2"/>`;
  s += text(800, 835, '+', { size: 60, weight: 700, fill: C.ink, anchor: 'middle' });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'Head to Head · 2026',
      title: ['Hostinger vs', 'Namecheap'],
      kickerColor: 'sky',
      accents: ['sky', 'amber'],
      footer: 'Sources: published tests & rates, July 2026',
    }, chart1()),
    `${OUT}/hostinger-vs-namecheap-comparison.png`,
  );
  await renderToPng(
    page({
      kicker: 'Hosting + Domains',
      title: ['The Smart Move:', 'Use Both'],
      kickerColor: 'amber',
      accents: ['amber', 'sky'],
      footer: 'Source: published pricing & tests, July 2026',
    }, chart2()),
    `${OUT}/hostinger-vs-namecheap-use-both.png`,
  );
}

main();
