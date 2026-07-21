import { page, renderToPng, rrect, text, pill, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'beehiiv-review';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: 8-month creator scorecard (data: L62-76, L237, L274-296, L312-313) ──
type Tile = { value: string; label: string; sub: string; key: NeonKey };
const tiles: Tile[] = [
  { value: '$2,040', label: 'Ad network', sub: '6 months · ~$340/mo', key: 'sky' },
  { value: '$3,132', label: 'Paid subscriptions', sub: '58 subs × $9/mo', key: 'sky' },
  { value: '$1,480', label: 'Affiliate income', sub: '~$185/mo · 8 mo', key: 'amber' },
  { value: '89%', label: 'Inbox rate', sub: '+7 vs Mailchimp', key: 'violet' },
  { value: '43%', label: 'Open rate', sub: '+5 vs Mailchimp', key: 'emerald' },
  { value: '1,280', label: 'Referral subs', sub: '$0.23 each', key: 'rose' },
];

function chart1(): string {
  const x = 96, w = 1408;
  // hero card
  let s = rrect(x, 350, w, 230, { fill: C.cardHi, stroke: NEON.emerald, sw: 2.5, rx: 28 });
  s += text(x + 56, 418, 'SUBSCRIBERS · 8 MONTHS', { size: 27, weight: 700, fill: NEON.sky, letter: 2 });
  s += text(x + 56, 500, '3,200 → 8,400', { size: 74, weight: 700, fill: C.ink });
  s += text(x + 56, 550, '+163% growth on the Grow plan ($49/mo)', { size: 28, weight: 500, fill: C.sub });
  s += `<line x1="${x + w - 470}" y1="392" x2="${x + w - 470}" y2="540" stroke="${C.border}" stroke-width="2"/>`;
  s += text(x + w - 56, 418, 'TOTAL REVENUE', { size: 27, weight: 700, fill: NEON.emerald, letter: 2, anchor: 'end' });
  s += text(x + w - 56, 500, '$6,652', { size: 84, weight: 700, fill: NEON.emerald, anchor: 'end', filter: 'url(#glow-emerald)' });
  s += text(x + w - 56, 550, 'net profit $6,260 after $392 cost', { size: 27, weight: 500, fill: C.sub, anchor: 'end' });
  // tiles
  const gap = 32, cols = 3, tw = (w - (cols - 1) * gap) / cols, th = 360, top = 620;
  tiles.forEach((t, i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const tx = x + col * (tw + gap), ty = top + row * (th + gap);
    s += rrect(tx, ty, tw, th, { fill: C.card, stroke: C.border, sw: 2, rx: 24 });
    s += rrect(tx + 32, ty + 34, 60, 8, { fill: NEON[t.key], rx: 4, filter: `url(#glow-${t.key})` });
    s += text(tx + 32, ty + 180, t.value, { size: 82, weight: 700, fill: NEON[t.key] });
    s += text(tx + 32, ty + 246, t.label, { size: 33, weight: 600, fill: C.ink });
    s += text(tx + 32, ty + 296, t.sub, { size: 27, weight: 500, fill: C.sub });
  });
  return s;
}

// ── Infographic 2: Beehiiv pricing tiers (data: L136-139) ──
type Plan = { name: string; price: string; subs: string; who: string; key: NeonKey; best?: boolean };
const plans: Plan[] = [
  { name: 'Launch', price: 'Free', subs: 'Up to 2,500 subs', who: 'Testing / starting out', key: 'sky' },
  { name: 'Grow', price: '$49/mo', subs: '2,500–10,000 subs', who: 'Serious about monetization', key: 'emerald', best: true },
  { name: 'Scale', price: '$99/mo', subs: '10,000–100,000 subs', who: 'Established newsletters', key: 'violet' },
  { name: 'Max', price: '~$300/mo', subs: '100,000+ subs', who: 'Media companies', key: 'rose' },
];

function chart2(): string {
  const gx = 40, gy = 40, x0 = 96, y0 = 360;
  const cw = (1408 - gx) / 2, ch = (1000 - gy) / 2;
  let s = '';
  plans.forEach((p, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = x0 + col * (cw + gx), y = y0 + row * (ch + gy);
    s += rrect(x, y, cw, ch, { fill: p.best ? C.cardHi : C.card, stroke: p.best ? NEON[p.key] : C.border, sw: p.best ? 3 : 2, rx: 28 });
    s += rrect(x + 36, y + 40, 74, 10, { fill: NEON[p.key], rx: 5, filter: `url(#glow-${p.key})` });
    s += text(x + 36, y + 118, p.name, { size: 44, weight: 700, fill: C.ink });
    if (p.best) s += pill(x + cw - 150, y + 60, '★ BEST VALUE', NEON[p.key], { w: 220, h: 46, size: 22 });
    s += text(x + 36, y + 214, p.price, { size: 62, weight: 700, fill: NEON[p.key] });
    s += `<line x1="${x + 36}" y1="${y + 258}" x2="${x + cw - 36}" y2="${y + 258}" stroke="${C.border}" stroke-width="1.5"/>`;
    s += text(x + 36, y + 316, p.subs, { size: 32, weight: 700, fill: C.ink });
    s += text(x + 36, y + 368, p.who, { size: 28, weight: 500, fill: C.sub });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'Real Creator Data',
      title: ['Beehiiv Review:', '8 Months of Results'],
      kickerColor: 'emerald',
      accents: ['emerald', 'sky'],
      footer: 'Source: documented creator data, Jun 2024–Feb 2026',
    }, chart1()),
    `${OUT}/beehiiv-8-month-results.png`,
  );
  await renderToPng(
    page({
      kicker: 'Plans & Pricing 2026',
      title: ['Beehiiv Pricing', 'by Subscriber Tier'],
      kickerColor: 'sky',
      accents: ['sky', 'violet'],
      footer: 'Source: Beehiiv published pricing, 2026',
    }, chart2()),
    `${OUT}/beehiiv-pricing-tiers.png`,
  );
}

main();
