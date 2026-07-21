import { page, renderToPng, rrect, text, pill, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'hostinger-review';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: real test-data scorecard (data: L86, L346-378, L395-421) ──
type Tile = { value: string; label: string; source: string; key: NeonKey };
const tiles: Tile[] = [
  { value: '99.99%', label: 'Uptime (2024 & 2025)', source: 'hostingstep.com', key: 'emerald' },
  { value: '223ms', label: 'Global TTFB · Business', source: 'CDN enabled', key: 'sky' },
  { value: '31ms', label: 'Load @ 100 users', source: 'Business plan', key: 'sky' },
  { value: '10/10', label: 'hPanel ease of use', source: 'CNET testing', key: 'violet' },
  { value: '#5 / 34', label: 'WordPress host rank', source: 'hostingstep.com', key: 'amber' },
  { value: '99/100', label: 'GTmetrix PageSpeed', source: 'LiteSpeed + CDN', key: 'emerald' },
];

function chart1(): string {
  const x = 96, w = 1408;
  // hero score card
  let s = rrect(x, 360, w, 220, { fill: C.cardHi, stroke: NEON.emerald, sw: 2.5, rx: 28 });
  s += text(x + 56, 505, '8.7', { size: 150, weight: 700, fill: NEON.emerald, filter: 'url(#glow-emerald)' });
  s += text(x + 320, 505, '/10', { size: 60, weight: 600, fill: C.sub });
  s += `<line x1="${x + 470}" y1="410" x2="${x + 470}" y2="530" stroke="${C.border}" stroke-width="2"/>`;
  s += text(x + 520, 445, 'OVERALL REVIEW SCORE', { size: 30, weight: 700, fill: NEON.emerald, letter: 2 });
  s += text(x + 520, 495, 'Genuine budget host — great for', { size: 30, weight: 500, fill: C.ink });
  s += text(x + 520, 535, 'bloggers, freelancers & side hustlers', { size: 30, weight: 500, fill: C.ink });
  // metric tiles
  const gap = 32, cols = 3, tw = (w - (cols - 1) * gap) / cols, th = 380;
  const top = 620;
  tiles.forEach((t, i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const tx = x + col * (tw + gap), ty = top + row * (th + gap);
    s += rrect(tx, ty, tw, th, { fill: C.card, stroke: C.border, sw: 2, rx: 24 });
    s += rrect(tx + 32, ty + 34, 60, 8, { fill: NEON[t.key], rx: 4, filter: `url(#glow-${t.key})` });
    s += text(tx + 32, ty + 190, t.value, { size: 84, weight: 700, fill: NEON[t.key] });
    s += text(tx + 32, ty + 258, t.label, { size: 33, weight: 600, fill: C.ink });
    s += text(tx + 32, ty + 308, t.source, { size: 27, weight: 500, fill: C.sub });
  });
  return s;
}

// ── Infographic 2: shared-hosting plans, intro vs renewal (data: table L215-238) ──
type Plan = { name: string; intro: string; renew: string; sites: string; storage: string; feat: string; key: NeonKey; best?: boolean };
const plans: Plan[] = [
  { name: 'Premium', intro: '$2.99', renew: '$10.99/mo', sites: '3 websites', storage: '20GB SSD', feat: 'Free domain + SSL', key: 'sky' },
  { name: 'Business', intro: '$3.99', renew: '$16.99/mo', sites: '50 websites', storage: '50GB NVMe', feat: 'CDN + daily backups', key: 'emerald', best: true },
  { name: 'Cloud Startup', intro: '$7.99', renew: '$25.99/mo', sites: '100 websites', storage: '100GB NVMe', feat: 'Dedicated IP + priority', key: 'violet' },
];

function chart2(): string {
  const x0 = 96, gap = 32, cw = (1408 - 2 * gap) / 3, cy = 380, ch = 850;
  let s = '';
  plans.forEach((p, i) => {
    const x = x0 + i * (cw + gap);
    s += rrect(x, cy, cw, ch, { fill: p.best ? C.cardHi : C.card, stroke: p.best ? NEON[p.key] : C.border, sw: p.best ? 3 : 2, rx: 26 });
    s += rrect(x, cy, cw, 12, { fill: NEON[p.key], rx: 6 });
    s += text(x + 36, cy + 82, p.name, { size: 40, weight: 700, fill: C.ink });
    if (p.best) s += pill(x + cw - 130, cy + 62, 'BEST VALUE', NEON[p.key], { w: 210, h: 46, size: 23 });
    // intro price
    s += text(x + 36, cy + 220, p.intro, { size: 92, weight: 700, fill: NEON[p.key], filter: `url(#glow-${p.key})` });
    s += text(x + 36, cy + 264, '/mo intro · 48-month term', { size: 26, weight: 500, fill: C.sub });
    // renewal warning
    s += rrect(x + 36, cy + 300, cw - 72, 62, { fill: '#2a1520', stroke: C.rose, sw: 1.5, rx: 14 });
    s += text(x + 56, cy + 340, 'Renews ' + p.renew, { size: 28, weight: 700, fill: C.rose });
    // features
    s += `<line x1="${x + 36}" y1="${cy + 410}" x2="${x + cw - 36}" y2="${cy + 410}" stroke="${C.border}" stroke-width="1.5"/>`;
    const feats = [p.sites, p.storage, p.feat];
    feats.forEach((f, j) => {
      const fy = cy + 468 + j * 68;
      s += `<circle cx="${x + 48}" cy="${fy - 9}" r="6" fill="${NEON[p.key]}"/>`;
      s += text(x + 70, fy, f, { size: 30, weight: 500, fill: C.ink });
    });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: '2026 Scorecard',
      title: ['Hostinger Review:', 'Real Test Data'],
      kickerColor: 'sky',
      accents: ['sky', 'emerald'],
      footer: 'Sources: hostingstep, CNET, GTmetrix',
    }, chart1()),
    `${OUT}/hostinger-test-scorecard.png`,
  );
  await renderToPng(
    page({
      kicker: 'Intro vs Renewal',
      title: ['Hostinger Plans', '& Pricing 2026'],
      kickerColor: 'emerald',
      accents: ['emerald', 'rose'],
      footer: 'Source: Hostinger published rates, July 2026',
    }, chart2()),
    `${OUT}/hostinger-pricing-tiers.png`,
  );
}

main();
