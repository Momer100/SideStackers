import { page, renderToPng, rrect, text, pill, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'hostinger-coupon';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: pricing with the discount applied (data: pricing table) ──
type Plan = { name: string; price: string; renew: string; off: string; detail: string; best: string; key: NeonKey; star?: boolean };
const plans: Plan[] = [
  { name: 'Premium', price: '$2.99', renew: 'Renews $10.99/mo', off: '~73% off', detail: '3 sites · 20GB SSD', best: 'Blogs, portfolios', key: 'sky' },
  { name: 'Business', price: '$3.99', renew: 'Renews $16.99/mo', off: '~77% off', detail: '50 sites · 50GB NVMe + CDN', best: 'Side hustles, stores', key: 'emerald', star: true },
  { name: 'Cloud Startup', price: '$7.99', renew: 'Renews $25.99/mo', off: '~69% off', detail: '100 sites · 100GB NVMe', best: 'High-traffic sites', key: 'violet' },
];

function chart1(): string {
  const x = 96, w = 1408;
  const top = 380, rowH = 300, gap = 28;
  let s = '';
  plans.forEach((p, i) => {
    const y = top + i * (rowH + gap);
    s += rrect(x, y, w, rowH, { fill: p.star ? C.cardHi : C.card, stroke: p.star ? NEON[p.key] : C.border, sw: p.star ? 3 : 2, rx: 26 });
    s += rrect(x, y, 14, rowH, { fill: NEON[p.key], rx: 7 });
    s += text(x + 48, y + 84, p.name, { size: 46, weight: 700, fill: C.ink });
    if (p.star) s += pill(x + w - 190, y + 66, 'BEST VALUE', NEON[p.key], { w: 236, h: 52, size: 25 });
    s += text(x + 48, y + 190, p.price, { size: 90, weight: 700, fill: NEON[p.key], filter: `url(#glow-${p.key})` });
    s += text(x + 48, y + 234, '/mo · 48-month term', { size: 28, weight: 500, fill: C.sub });
    // right column
    s += pill(x + 640, y + 96, p.off, NEON.amber, { w: 200, h: 54, size: 26 });
    s += text(x + 780, y + 160, p.renew, { size: 30, weight: 600, fill: C.rose });
    s += text(x + 780, y + 214, p.detail, { size: 30, weight: 500, fill: C.ink });
    s += text(x + 780, y + 258, p.best, { size: 28, weight: 500, fill: C.sub });
  });
  return s;
}

// ── Infographic 2: coupon myths vs the honest truth (data: sections + FAQ) ──
type MythRow = { search: string; truth: string };
const rows: MythRow[] = [
  { search: '“First-time user code”', truth: 'It IS the promo price — applies automatically, no code to type' },
  { search: '“Student discount code”', truth: 'The $2.99/mo promo is already the student price — no verification' },
  { search: '“20% off code”', truth: 'The promo is already ~75–80% off; an extra stacked code is rare' },
  { search: '“Renewal coupon code”', truth: 'It does not exist — lock in the 48-month term instead' },
];

function chart2(): string {
  const x = 96, w = 1408;
  const top = 400, rowH = 210, gap = 18;
  const splitX = x + 470;
  let s = '';
  s += text(x + 44, top - 30, 'YOU SEARCH FOR…', { size: 26, weight: 700, fill: NEON.rose, letter: 2 });
  s += text(splitX + 40, top - 30, 'THE HONEST TRUTH', { size: 26, weight: 700, fill: NEON.emerald, letter: 2 });
  rows.forEach((r, i) => {
    const y = top + i * (rowH + gap);
    s += rrect(x, y, w, rowH, { fill: C.card, stroke: C.border, sw: 2, rx: 24 });
    s += rrect(x, y, 12, rowH, { fill: NEON.rose, rx: 6 });
    s += `<line x1="${splitX}" y1="${y + 24}" x2="${splitX}" y2="${y + rowH - 24}" stroke="${C.border}" stroke-width="1.5"/>`;
    // search term (left)
    s += text(x + 44, y + rowH / 2 + 12, r.search, { size: 34, weight: 700, fill: NEON.rose });
    // truth (right) — wrap into up to 2 lines
    const words = r.truth.split(' ');
    const lines: string[] = ['', ''];
    let li = 0;
    for (const wd of words) {
      if ((lines[li] + ' ' + wd).trim().length > 42 && li === 0) li = 1;
      lines[li] = (lines[li] + ' ' + wd).trim();
    }
    if (lines[1]) {
      s += text(splitX + 40, y + rowH / 2 - 6, lines[0], { size: 30, weight: 500, fill: C.ink });
      s += text(splitX + 40, y + rowH / 2 + 38, lines[1], { size: 30, weight: 500, fill: C.ink });
    } else {
      s += text(splitX + 40, y + rowH / 2 + 12, lines[0], { size: 30, weight: 500, fill: C.ink });
    }
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'Discount Applied',
      title: ['Hostinger Pricing', 'With the Discount'],
      kickerColor: 'emerald',
      accents: ['emerald', 'amber'],
      footer: 'Source: Hostinger published pricing, 2026 · verify at checkout',
    }, chart1()),
    `${OUT}/hostinger-coupon-pricing.png`,
  );
  await renderToPng(
    page({
      kicker: 'No Code Needed',
      title: ['Coupon Myths vs', 'the Honest Truth'],
      kickerColor: 'rose',
      accents: ['rose', 'emerald'],
      footer: 'SideStackers · how Hostinger promos actually work',
    }, chart2()),
    `${OUT}/hostinger-coupon-myths.png`,
  );
}

main();
