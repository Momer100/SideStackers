import { page, renderToPng, rrect, text, pill, C, NEON } from '../render-svg';

const SLUG = 'hostinger-vs-godaddy';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: head-to-head verdict (data: Quick Verdict + speed rows) ──
type Row = { label: string; h: string; g: string };
const rows: Row[] = [
  { label: 'Best for', h: 'Freelancers · value', g: 'All-in-one · phone' },
  { label: 'Entry price', h: '$2.99/mo', g: '$5.99/mo' },
  { label: 'Renewal', h: '$10.99/mo', g: '$10.99/mo' },
  { label: 'Sites (entry)', h: '3', g: '1' },
  { label: 'Free SSL', h: 'Lifetime', g: 'Free yr 1 only' },
  { label: 'Servers', h: 'LiteSpeed + NVMe', g: 'Apache + SSD' },
  { label: 'TTFB (90-day)', h: '289ms', g: '487ms' },
  { label: 'Uptime (Q1 2026)', h: '99.94%', g: '99.89%' },
  { label: 'Phone support', h: 'No', g: 'Yes (24/7)' },
  { label: 'Free migration', h: 'Yes', g: 'No' },
];

function chart1(): string {
  const x = 96, w = 1408;
  const cx1 = x + 780, cx2 = x + 1200;
  let s = '';
  s += pill(cx1, 396, 'HOSTINGER', C.emerald, { w: 300, h: 60, size: 30 });
  s += pill(cx2, 396, 'GODADDY', C.amber, { w: 280, h: 60, size: 30 });
  const top = 468, rowH = 98;
  rows.forEach((r, i) => {
    const y = top + i * rowH;
    if (i % 2 === 0) s += rrect(x, y, w, rowH, { fill: '#ffffff', opacity: 0.03, rx: 16 });
    s += text(x + 40, y + rowH / 2 + 12, r.label, { size: 32, weight: 600, fill: C.sub });
    s += text(cx1, y + rowH / 2 + 12, r.h, { size: 34, weight: 700, fill: C.emerald, anchor: 'middle' });
    s += text(cx2, y + rowH / 2 + 12, r.g, { size: 34, weight: 700, fill: C.amber, anchor: 'middle' });
  });
  const midx = (cx1 + cx2) / 2 + 30;
  s += `<line x1="${midx}" y1="440" x2="${midx}" y2="${top + rows.length * rowH}" stroke="${C.border}" stroke-width="1.5"/>`;
  return s;
}

// ── Infographic 2: the SSL trap (data: "SSL Trap" cost table) ──
function chart2(): string {
  const x = 96, w = 1408, gap = 40;
  const cw = (w - gap) / 2, cy = 372, ch = 720;
  let s = '';
  // GoDaddy card (the trap)
  const gx = x;
  s += rrect(gx, cy, cw, ch, { fill: C.card, stroke: NEON.rose, sw: 2.5, rx: 28 });
  s += rrect(gx, cy, cw, 12, { fill: NEON.rose, rx: 6 });
  s += text(gx + 44, cy + 84, 'GoDaddy Economy', { size: 44, weight: 700, fill: C.ink });
  s += text(gx + 44, cy + 170, 'Year 1', { size: 30, weight: 600, fill: C.sub });
  s += text(gx + 44, cy + 222, '$71.88 hosting  ·  $0 SSL', { size: 34, weight: 500, fill: C.ink });
  s += `<line x1="${gx + 44}" y1="${cy + 268}" x2="${gx + cw - 44}" y2="${cy + 268}" stroke="${C.border}" stroke-width="1.5"/>`;
  s += text(gx + 44, cy + 330, 'Year 2+', { size: 30, weight: 600, fill: C.sub });
  s += text(gx + 44, cy + 382, '$131.88 hosting  +  $119.99 SSL', { size: 32, weight: 500, fill: C.ink });
  s += text(gx + 44, cy + 520, '$251.87', { size: 96, weight: 700, fill: NEON.rose, filter: 'url(#glow-rose)' });
  s += text(gx + 44, cy + 574, 'per year from year 2', { size: 30, weight: 500, fill: C.sub });

  // Hostinger card
  const hx = x + cw + gap;
  s += rrect(hx, cy, cw, ch, { fill: C.cardHi, stroke: NEON.emerald, sw: 2.5, rx: 28 });
  s += rrect(hx, cy, cw, 12, { fill: NEON.emerald, rx: 6 });
  s += text(hx + 44, cy + 84, 'Hostinger Premium', { size: 44, weight: 700, fill: C.ink });
  s += text(hx + 44, cy + 170, 'Year 1', { size: 30, weight: 600, fill: C.sub });
  s += text(hx + 44, cy + 222, '$35.88 hosting  ·  $0 SSL', { size: 34, weight: 500, fill: C.ink });
  s += `<line x1="${hx + 44}" y1="${cy + 268}" x2="${hx + cw - 44}" y2="${cy + 268}" stroke="${C.border}" stroke-width="1.5"/>`;
  s += text(hx + 44, cy + 330, 'Year 2+', { size: 30, weight: 600, fill: C.sub });
  s += text(hx + 44, cy + 382, '$131.88 hosting  +  $0 SSL (lifetime)', { size: 32, weight: 500, fill: C.ink });
  s += text(hx + 44, cy + 520, '$131.88', { size: 96, weight: 700, fill: NEON.emerald, filter: 'url(#glow-emerald)' });
  s += text(hx + 44, cy + 574, 'per year, SSL free for life', { size: 30, weight: 500, fill: C.sub });

  // callout
  const oy = 1150;
  s += rrect(x, oy, w, 240, { fill: '#2a1520', stroke: NEON.rose, sw: 2, rx: 26 });
  s += text(x + 48, oy + 84, 'THE SSL TRAP', { size: 30, weight: 700, fill: NEON.rose, letter: 2 });
  s += text(x + 48, oy + 150, 'GoDaddy Economy adds $119.99/year for SSL from year 2 — SSL is mandatory in 2026.', { size: 32, weight: 500, fill: C.ink });
  s += text(x + 48, oy + 198, 'Hostinger includes free SSL for life. Choose GoDaddy Deluxe, not Economy.', { size: 32, weight: 500, fill: C.ink });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: '2026 Verdict',
      title: ['Hostinger vs GoDaddy', 'Head-to-Head'],
      kickerColor: 'emerald',
      accents: ['emerald', 'amber'],
      footer: 'Sources: hosting-ranked, Cybernews, WPSchool 2026',
    }, chart1()),
    `${OUT}/hostinger-vs-godaddy-verdict.png`,
  );
  await renderToPng(
    page({
      kicker: 'The Hidden Cost',
      title: ['GoDaddy’s SSL Trap', 'vs Hostinger'],
      kickerColor: 'rose',
      accents: ['rose', 'emerald'],
      footer: 'Source: GoDaddy & Hostinger published pricing, 2026',
    }, chart2()),
    `${OUT}/hostinger-vs-godaddy-ssl-trap.png`,
  );
}

main();
