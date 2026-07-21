import { page, renderToPng, rrect, text, pill, C, NEON } from '../render-svg';

const SLUG = 'hostinger-vs-siteground';
const OUT = `public/images/blog/${SLUG}`;

const H = NEON.sky, S = NEON.emerald;

// ── Infographic 1: head-to-head (data: side-by-side table L178-236) ──
type Row = { label: string; h: string; s: string; win: 'H' | 'S' | null };
const rows: Row[] = [
  { label: 'Entry price', h: '$2.99/mo', s: '$3.99/mo', win: 'H' },
  { label: 'Entry renewal', h: '$10.99/mo', s: '$14.99/mo', win: 'H' },
  { label: 'Sites on entry plan', h: 'Multiple', s: '1 website', win: 'H' },
  { label: 'Free domain', h: 'Yes · 1 year', s: 'No', win: 'H' },
  { label: 'Daily backups', h: 'Business+', s: 'All plans', win: 'S' },
  { label: 'Support channels', h: 'Chat only', s: 'Chat + phone', win: 'S' },
  { label: 'US TTFB (tests)', h: '~470ms', s: '~200ms', win: 'S' },
  { label: 'Global TTFB · CDN', h: '223ms', s: 'CDN incl.', win: 'H' },
  { label: 'Uptime', h: '99.99%', s: '99.9% SLA', win: null },
];

function chart1(): string {
  const hcx = 320, mcx = 800, scx = 1280;
  let s = '';
  // header plates
  s += rrect(96, 360, 448, 150, { fill: H + '1e', stroke: H, sw: 2, rx: 22 });
  s += text(hcx, 428, 'HOSTINGER', { size: 40, weight: 700, fill: H, anchor: 'middle' });
  s += text(hcx, 476, 'Your own sites · budgets', { size: 26, weight: 500, fill: C.sub, anchor: 'middle' });
  s += rrect(1056, 360, 448, 150, { fill: S + '1e', stroke: S, sw: 2, rx: 22 });
  s += text(scx, 428, 'SITEGROUND', { size: 40, weight: 700, fill: S, anchor: 'middle' });
  s += text(scx, 476, 'Client work · agencies', { size: 26, weight: 500, fill: C.sub, anchor: 'middle' });
  // vs badge
  s += `<circle cx="${mcx}" cy="435" r="46" fill="${C.card}" stroke="${C.border}" stroke-width="2"/>`;
  s += text(mcx, 450, 'VS', { size: 34, weight: 700, fill: C.ink, anchor: 'middle' });
  // rows
  const top = 570, rowH = 92;
  rows.forEach((r, i) => {
    const y = top + i * rowH;
    if (i % 2 === 0) s += rrect(96, y - 34, 1408, rowH - 12, { fill: '#ffffff', opacity: 0.03, rx: 16 });
    const hWin = r.win === 'H', sWin = r.win === 'S';
    s += text(mcx, y + 12, r.label, { size: 27, weight: 600, fill: C.sub, anchor: 'middle' });
    s += text(hcx, y + 12, (hWin ? '● ' : '') + r.h, { size: 34, weight: hWin ? 700 : 500, fill: hWin ? H : C.ink, anchor: 'middle', opacity: sWin ? 0.6 : 1 });
    s += text(scx, y + 12, (sWin ? '● ' : '') + r.s, { size: 34, weight: sWin ? 700 : 500, fill: sWin ? S : C.ink, anchor: 'middle', opacity: hWin ? 0.6 : 1 });
  });
  return s;
}

// ── Infographic 2: 4-year cost on entry plans (data: L31, L349) ──
function chart2(): string {
  const bars = [
    { name: 'Hostinger Premium', sub: '$2.99/mo × 48-mo prepay · renews $10.99', cost: 143.52, key: 'emerald' as const },
    { name: 'SiteGround StartUp', sub: '$3.99/mo intro (12mo) · renews $14.99', cost: 587.52, key: 'indigo' as const },
  ];
  const x = 96, barX = 96, barMaxW = 1408, max = 640;
  const top = 470, rowGap = 330;
  let s = '';
  bars.forEach((b, i) => {
    const y = top + i * rowGap;
    s += text(barX, y, b.name, { size: 42, weight: 700, fill: C.ink });
    s += text(barX, y + 46, b.sub, { size: 27, weight: 500, fill: C.sub });
    const w = (b.cost / max) * barMaxW;
    s += rrect(barX, y + 76, barMaxW, 92, { fill: '#ffffff', opacity: 0.05, rx: 20 });
    s += rrect(barX, y + 76, w, 92, { fill: NEON[b.key], rx: 20, filter: `url(#glow-${b.key})` });
    s += text(barX + Math.min(w - 30, barMaxW - 30), y + 138, '$' + b.cost.toFixed(2), { size: 52, weight: 700, fill: '#04121f', anchor: 'end' });
  });
  // savings banner
  const by = top + 2 * rowGap - 20;
  s += rrect(x, by, 1408, 150, { fill: '#0c2a22', stroke: NEON.emerald, sw: 2.5, rx: 24 });
  s += text(x + 48, by + 66, 'YOU SAVE OVER 4 YEARS', { size: 28, weight: 700, fill: NEON.emerald, letter: 2 });
  s += text(x + 48, by + 120, 'Hostinger is about 4× cheaper on the entry plan', { size: 30, weight: 500, fill: C.ink });
  s += text(x + 1408 - 48, by + 108, '$444', { size: 82, weight: 700, fill: NEON.emerald, anchor: 'end', filter: 'url(#glow-emerald)' });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'Head to Head · 2026',
      title: ['Hostinger vs', 'SiteGround'],
      kickerColor: 'sky',
      accents: ['sky', 'emerald'],
      footer: 'Sources: hostingstep.com + published rates, July 2026',
    }, chart1()),
    `${OUT}/hostinger-vs-siteground-comparison.png`,
  );
  await renderToPng(
    page({
      kicker: 'The 4-Year Cost',
      title: ['Entry-Plan Total', 'Over 4 Years'],
      kickerColor: 'emerald',
      accents: ['emerald', 'indigo'],
      footer: 'Source: published intro & renewal rates, July 2026',
    }, chart2()),
    `${OUT}/hostinger-vs-siteground-4yr-cost.png`,
  );
}

main();
