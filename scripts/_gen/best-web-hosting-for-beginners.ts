import { page, renderToPng, rrect, text, pill, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'best-web-hosting-for-beginners';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: 5-host comparison (data: post comparison table) ──
type Host = { name: string; bestFor: string; price: string; uptime: string; key: NeonKey; win?: boolean };
const hosts: Host[] = [
  { name: 'Hostinger', bestFor: 'Overall value', price: '$2.99/mo', uptime: '99.9%+', key: 'emerald', win: true },
  { name: 'SiteGround', bestFor: 'Reliability', price: '$2.99/mo', uptime: '99.99%', key: 'sky' },
  { name: 'Bluehost', bestFor: 'WordPress purists', price: '$1.99–3.99/mo', uptime: '99.97%', key: 'violet' },
  { name: 'GoDaddy', bestFor: 'Brand + domains', price: '$5.99/mo', uptime: '99.89%', key: 'amber' },
  { name: 'HostGator', bestFor: 'Simple US sites', price: '$3.75/mo', uptime: '~99.9%', key: 'rose' },
];

function chart1(): string {
  const x = 96, w = 1408;
  const top = 356, rowH = 210, gap = 18;
  let s = '';
  // column headers
  s += text(x + 40, top - 26, 'HOST', { size: 24, weight: 700, fill: C.sub, letter: 2 });
  s += text(x + 470, top - 26, 'BEST FOR', { size: 24, weight: 700, fill: C.sub, letter: 2 });
  s += text(x + 900, top - 26, 'START PRICE', { size: 24, weight: 700, fill: C.sub, letter: 2 });
  s += text(x + w - 40, top - 26, 'UPTIME', { size: 24, weight: 700, fill: C.sub, letter: 2, anchor: 'end' });
  hosts.forEach((h, i) => {
    const y = top + i * (rowH + gap);
    const cy = y + rowH / 2;
    s += rrect(x, y, w, rowH, { fill: h.win ? C.cardHi : C.card, stroke: h.win ? NEON[h.key] : C.border, sw: h.win ? 3 : 2, rx: 24 });
    s += rrect(x, y, 12, rowH, { fill: NEON[h.key], rx: 6 });
    if (h.win) {
      s += text(x + 40, cy - 8, h.name, { size: 46, weight: 700, fill: C.ink });
      s += pill(x + 40 + 84, cy + 52, 'WINNER', NEON[h.key], { w: 168, h: 44, size: 22 });
    } else {
      s += text(x + 40, cy + 14, h.name, { size: 46, weight: 700, fill: C.ink });
    }
    s += text(x + 470, cy + 14, h.bestFor, { size: 34, weight: 500, fill: C.ink });
    s += text(x + 900, cy + 14, h.price, { size: 40, weight: 700, fill: NEON[h.key] });
    s += text(x + w - 40, cy + 14, h.uptime, { size: 40, weight: 700, fill: C.ink, anchor: 'end' });
  });
  return s;
}

// ── Infographic 2: hosting tiers (data: "Hosting Tiers Explained") ──
type Tier = { name: string; price: string; note: string; examples: string; key: NeonKey; star?: boolean };
const tiers: Tier[] = [
  { name: 'Shared hosting', price: '$1.99–$5.45', note: '95% of new sites start here · under 25k visits', examples: 'Hostinger Premium/Business, Bluehost Basic', key: 'emerald', star: true },
  { name: 'Managed WordPress', price: '$5.99–$30', note: 'Better caching, auto-updates, staging', examples: 'Consider once you are growing', key: 'sky' },
  { name: 'Premium managed', price: '$30–$200+', note: 'Built for high-traffic publications', examples: 'Kinsta, WP Engine — not needed to start', key: 'violet' },
];

function chart2(): string {
  const x = 96, w = 1408;
  const top = 380, rowH = 300, gap = 28;
  let s = '';
  tiers.forEach((t, i) => {
    const y = top + i * (rowH + gap);
    s += rrect(x, y, w, rowH, { fill: t.star ? C.cardHi : C.card, stroke: t.star ? NEON[t.key] : C.border, sw: t.star ? 3 : 2, rx: 26 });
    s += rrect(x, y, 14, rowH, { fill: NEON[t.key], rx: 7 });
    s += text(x + 48, y + 86, t.name, { size: 48, weight: 700, fill: C.ink });
    if (t.star) s += pill(x + w - 190, y + 66, 'START HERE', NEON[t.key], { w: 240, h: 52, size: 26 });
    s += text(x + 48, y + 182, t.price, { size: 78, weight: 700, fill: NEON[t.key], filter: `url(#glow-${t.key})` });
    s += text(x + 48, y + 224, '/month', { size: 30, weight: 500, fill: C.sub });
    s += text(x + 520, y + 172, t.note, { size: 32, weight: 600, fill: C.ink });
    s += text(x + 520, y + 218, t.examples, { size: 28, weight: 500, fill: C.sub });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: '2026 Comparison',
      title: ['Best Web Hosting', 'for Beginners'],
      kickerColor: 'emerald',
      accents: ['emerald', 'sky'],
      footer: 'Sources: WebSEOTrends, websiteplanet, Truescho 2026',
    }, chart1()),
    `${OUT}/best-hosting-comparison.png`,
  );
  await renderToPng(
    page({
      kicker: 'Do Not Overpay',
      title: ['Hosting Tiers', 'Explained'],
      kickerColor: 'sky',
      accents: ['sky', 'violet'],
      footer: 'Source: Truescho 2026',
    }, chart2()),
    `${OUT}/hosting-tiers-explained.png`,
  );
}

main();
