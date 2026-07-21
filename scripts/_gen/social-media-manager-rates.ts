import { page, renderToPng, rrect, text, pill, C, NEON, NeonKey, FONT } from '../render-svg';

const SLUG = 'social-media-manager-rates';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: hourly rate bar chart by experience (data: post table L80-84) ──
const tiers: { name: string; exp: string; lo: number; hi: number; hiLabel: string; retainer: string; key: NeonKey }[] = [
  { name: 'Beginner', exp: '0–2 years', lo: 25, hi: 40, hiLabel: '$25–40/hr', retainer: '$800–1,200/mo', key: 'sky' },
  { name: 'Intermediate', exp: '2–5 years', lo: 40, hi: 65, hiLabel: '$40–65/hr', retainer: '$1,500–2,500/mo', key: 'emerald' },
  { name: 'Expert', exp: '5–10 years', lo: 65, hi: 90, hiLabel: '$65–90/hr', retainer: '$2,500–4,000/mo', key: 'violet' },
  { name: 'Specialist', exp: '10+ years', lo: 90, hi: 150, hiLabel: '$90–150/hr', retainer: '$4,000–8,000+/mo', key: 'rose' },
];

function chart1(): string {
  const x0 = 96, barX = 470, barMaxW = 620, scaleMax = 150;
  const rowH = 240, top = 400, barH = 78;
  let s = '';
  // axis ticks
  [0, 50, 100, 150].forEach((v) => {
    const x = barX + (v / scaleMax) * barMaxW;
    s += `<line x1="${x}" y1="360" x2="${x}" y2="${top + tiers.length * rowH - 120}" stroke="${C.border}" stroke-width="1" opacity="0.5"/>`;
    s += text(x, 344, `$${v}`, { size: 22, fill: C.sub, anchor: 'middle' });
  });
  tiers.forEach((t, i) => {
    const cy = top + i * rowH;
    const w = (t.hi / scaleMax) * barMaxW;
    s += text(x0, cy + 6, t.name, { size: 46, weight: 700, fill: C.ink });
    s += text(x0, cy + 46, t.exp, { size: 28, weight: 500, fill: C.sub });
    // bar
    s += rrect(barX, cy - 40, w, barH, { fill: NEON[t.key], rx: 14, filter: `url(#glow-${t.key})` });
    s += text(barX + w + 22, cy + 12, t.hiLabel, { size: 34, weight: 700, fill: NEON[t.key] });
    // retainer chip
    s += rrect(x0, cy + 66, 300, 52, { fill: C.card, stroke: C.border, sw: 1.5, rx: 26 });
    s += text(x0 + 24, cy + 100, 'Retainer  ' + t.retainer, { size: 25, weight: 600, fill: C.sub });
  });
  return s;
}

// ── Infographic 2: monthly retainer package cards (data: post L160-217) ──
const pkgs: { name: string; price: string; hours: string; who: string; key: NeonKey; star?: boolean }[] = [
  { name: 'Starter', price: '$800–1,200', hours: '15–25 hrs/month', who: 'Small & local businesses', key: 'sky' },
  { name: 'Growth', price: '$1,500–2,500', hours: '30–50 hrs/month', who: 'Coaches & course creators', key: 'emerald', star: true },
  { name: 'Premium', price: '$2,500–5,000', hours: '50–80 hrs/month', who: 'Established brands', key: 'violet' },
  { name: 'Enterprise', price: '$5,000–15,000+', hours: '80–160+ hrs/month', who: 'Large brands & startups', key: 'rose' },
];

function chart2(): string {
  const gx = 40, gy = 40;
  const x0 = 96, y0 = 360;
  const cw = (1408 - gx) / 2, ch = (1000 - gy) / 2;
  let s = '';
  pkgs.forEach((p, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = x0 + col * (cw + gx);
    const y = y0 + row * (ch + gy);
    s += rrect(x, y, cw, ch, { fill: p.star ? C.cardHi : C.card, stroke: p.star ? NEON[p.key] : C.border, sw: p.star ? 3 : 2, rx: 28 });
    s += rrect(x + 36, y + 40, 74, 10, { fill: NEON[p.key], rx: 5, filter: `url(#glow-${p.key})` });
    s += text(x + 36, y + 118, p.name, { size: 44, weight: 700, fill: C.ink });
    if (p.star) s += pill(x + cw - 150, y + 60, '★ POPULAR', NEON[p.key], { w: 200, h: 46, size: 24 });
    s += text(x + 36, y + 210, p.price, { size: 62, weight: 700, fill: NEON[p.key] });
    s += text(x + 36, y + 254, '/month', { size: 30, weight: 500, fill: C.sub });
    s += `<line x1="${x + 36}" y1="${y + 296}" x2="${x + cw - 36}" y2="${y + 296}" stroke="${C.border}" stroke-width="1.5"/>`;
    s += text(x + 36, y + 350, p.hours, { size: 30, weight: 600, fill: C.ink });
    s += text(x + 36, y + 402, p.who, { size: 28, weight: 500, fill: C.sub });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: '2026 Pricing Guide',
      title: ['Social Media Manager', 'Rates by Experience'],
      kickerColor: 'sky',
      accents: ['sky', 'rose'],
      footer: 'Source: SideStackers rate guide',
    }, chart1()),
    `${OUT}/smm-rate-tiers.png`,
  );
  await renderToPng(
    page({
      kicker: 'Monthly Retainer Packages',
      title: ['What to Charge:', 'SMM Package Pricing'],
      kickerColor: 'emerald',
      accents: ['emerald', 'violet'],
      footer: 'Source: SideStackers rate guide',
    }, chart2()),
    `${OUT}/smm-retainer-packages.png`,
  );
}

main();
