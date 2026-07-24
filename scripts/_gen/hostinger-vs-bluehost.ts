import { page, renderToPng, rrect, text, pill, hbar, C, NEON } from '../render-svg';

const SLUG = 'hostinger-vs-bluehost';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: head-to-head verdict (data: Quick Verdict table) ──
type Row = { label: string; h: string; b: string };
const rows: Row[] = [
  { label: 'Best for', h: 'Global · value', b: 'US · phone' },
  { label: 'Start price', h: '$2.99/mo', b: '~$1.99–3.99' },
  { label: 'Renewal', h: '$10.99/mo', b: '~$9.99/mo' },
  { label: 'Sites (entry)', h: '3', b: '10' },
  { label: 'Storage (entry)', h: '20GB SSD', b: '10GB SSD' },
  { label: 'Free CDN', h: 'Business+', b: 'All plans' },
  { label: 'Phone support', h: 'No', b: 'Yes (24/7)' },
  { label: 'WordPress.org', h: 'Yes', b: 'Yes (2005)' },
  { label: 'Daily backups', h: 'Business', b: 'Choice Plus+' },
];

function chart1(): string {
  const x = 96, w = 1408;
  const cx1 = x + 780, cx2 = x + 1200;
  let s = '';
  // column headers
  s += pill(cx1, 396, 'HOSTINGER', C.emerald, { w: 300, h: 60, size: 30 });
  s += pill(cx2, 396, 'BLUEHOST', C.sky, { w: 280, h: 60, size: 30 });
  const top = 470, rowH = 104;
  rows.forEach((r, i) => {
    const y = top + i * rowH;
    if (i % 2 === 0) s += rrect(x, y, w, rowH, { fill: '#ffffff', opacity: 0.03, rx: 16 });
    s += text(x + 40, y + rowH / 2 + 12, r.label, { size: 32, weight: 600, fill: C.sub });
    s += text(cx1, y + rowH / 2 + 12, r.h, { size: 36, weight: 700, fill: C.emerald, anchor: 'middle' });
    s += text(cx2, y + rowH / 2 + 12, r.b, { size: 36, weight: 700, fill: C.sky, anchor: 'middle' });
  });
  // divider between the two value columns
  const midx = (cx1 + cx2) / 2 + 30;
  s += `<line x1="${midx}" y1="440" x2="${midx}" y2="${top + rows.length * rowH}" stroke="${C.border}" stroke-width="1.5"/>`;
  return s;
}

// ── Infographic 2: why the tests disagree (data: speed section) ──
function chart2(): string {
  const x = 96, w = 1408;
  let s = '';
  // Section 1: Cybernews response-time bars
  s += text(x + 8, 372, 'CYBERNEWS · 2-MONTH RESPONSE TIME', { size: 28, weight: 700, fill: C.sub, letter: 2 });
  const barX = x + 320, maxW = 1000, maxMs = 1550;
  // Hostinger
  s += text(x + 8, 452, 'Hostinger', { size: 34, weight: 700, fill: C.emerald });
  s += hbar(barX, 424, Math.round(181 / maxMs * maxW), 44, 'emerald', { track: maxW });
  s += text(barX + Math.round(181 / maxMs * maxW) + 24, 458, '181ms', { size: 32, weight: 700, fill: C.ink });
  // Bluehost
  s += text(x + 8, 542, 'Bluehost', { size: 34, weight: 700, fill: C.sky });
  s += hbar(barX, 514, maxW, 44, 'rose', { track: maxW });
  s += text(barX + maxW - 20, 548, '1,550ms', { size: 32, weight: 700, fill: '#ffffff', anchor: 'end' });
  s += text(x + 8, 606, '≈ 8.5× slower in this test window', { size: 26, weight: 500, fill: C.rose });

  // Section 2: three reconciling stat tiles
  const tiles = [
    { label: 'Reachability (Cybernews)', h: '100%', b: '85.22%', bad: true },
    { label: 'Load time (webseotrends)', h: '935ms', b: '1,100ms', bad: false },
    { label: '6-mo uptime (aggregated)', h: '99.97%', b: '99.98%', bad: false },
  ];
  const gap = 32, tw = (w - 2 * gap) / 3, ty = 700, th = 320;
  tiles.forEach((t, i) => {
    const tx = x + i * (tw + gap);
    s += rrect(tx, ty, tw, th, { fill: C.card, stroke: C.border, sw: 2, rx: 24 });
    s += text(tx + 32, ty + 62, t.label, { size: 26, weight: 600, fill: C.sub });
    s += text(tx + 32, ty + 150, 'H', { size: 30, weight: 700, fill: C.emerald });
    s += text(tx + 80, ty + 150, t.h, { size: 46, weight: 700, fill: C.emerald });
    s += text(tx + 32, ty + 232, 'B', { size: 30, weight: 700, fill: t.bad ? C.rose : C.sky });
    s += text(tx + 80, ty + 232, t.b, { size: 46, weight: 700, fill: t.bad ? C.rose : C.sky });
  });

  // Section 3: CDN factor callout
  const cy = 1090;
  s += rrect(x, cy, w, 300, { fill: C.cardHi, stroke: NEON.amber, sw: 2, rx: 26 });
  s += text(x + 48, cy + 78, 'THE CDN FACTOR — why US tests can favor Bluehost', { size: 30, weight: 700, fill: NEON.amber });
  s += text(x + 48, cy + 150, 'Bluehost bundles Cloudflare CDN on every plan; Hostinger only on Business+', { size: 32, weight: 500, fill: C.ink });
  s += text(x + 48, cy + 200, '($3.99/mo). Comparing Hostinger Premium (no CDN) vs Bluehost Starter (CDN)', { size: 32, weight: 500, fill: C.ink });
  s += text(x + 48, cy + 250, 'is not apples-to-apples. Add CDN to Hostinger Business and the gap narrows or reverses.', { size: 32, weight: 500, fill: C.ink });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: '2026 Verdict',
      title: ['Hostinger vs Bluehost', 'Head-to-Head'],
      kickerColor: 'emerald',
      accents: ['emerald', 'sky'],
      footer: 'Sources: Hostinger & Bluehost published pricing, July 2026',
    }, chart1()),
    `${OUT}/hostinger-vs-bluehost-verdict.png`,
  );
  await renderToPng(
    page({
      kicker: 'Why Tests Disagree',
      title: ['The Honest Speed', 'Situation'],
      kickerColor: 'sky',
      accents: ['sky', 'rose'],
      footer: 'Sources: Cybernews, webseotrends, Indie Hackers aggregation 2026',
    }, chart2()),
    `${OUT}/hostinger-vs-bluehost-speed.png`,
  );
}

main();
