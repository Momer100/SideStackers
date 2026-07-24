import { page, renderToPng, rrect, text, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'business-directory-website-make-money';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: earnings by stage (data: post earnings table + timeline/cost) ──
type Tile = { value: string; per: string; label: string; sub: string; key: NeonKey };
const tiles: Tile[] = [
  { value: '$100–$500', per: 'per month', label: 'Small niche (starting)', sub: 'Just launched, seeding listings', key: 'sky' },
  { value: '$2,500–$3,000', per: 'per month', label: '1,000+ daily visitors', sub: 'Largely passive at this stage', key: 'emerald' },
  { value: '$2,500–$50,000+', per: 'per month', label: 'Established niche', sub: 'Paid listings + ads live', key: 'violet' },
  { value: '$10,000–$50,000+', per: 'per month', label: 'High-value B2B niche', sub: 'Featured listings + lead fees', key: 'amber' },
];

function chart1(): string {
  const x = 96, w = 1408;
  // hero band: time-to-revenue + startup cost
  let s = rrect(x, 340, w, 200, { fill: C.cardHi, stroke: NEON.sky, sw: 2.5, rx: 28 });
  s += text(x + 56, 452, '3–6 mo', { size: 92, weight: 700, fill: NEON.sky, filter: 'url(#glow-sky)' });
  s += text(x + 58, 500, 'to consistent revenue', { size: 28, weight: 500, fill: C.sub });
  s += `<line x1="${x + 560}" y1="380" x2="${x + 560}" y2="500" stroke="${C.border}" stroke-width="2"/>`;
  s += text(x + 610, 452, '$100–$500', { size: 92, weight: 700, fill: NEON.emerald, filter: 'url(#glow-emerald)' });
  s += text(x + 612, 500, 'first-year startup cost · WordPress + plugin', { size: 28, weight: 500, fill: C.sub });

  // earnings tiles (2x2)
  const gap = 34, cols = 2, tw = (w - (cols - 1) * gap) / cols, th = 420, top = 580;
  tiles.forEach((t, i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const tx = x + col * (tw + gap), ty = top + row * (th + gap);
    s += rrect(tx, ty, tw, th, { fill: C.card, stroke: C.border, sw: 2, rx: 24 });
    s += rrect(tx + 40, ty + 44, 72, 10, { fill: NEON[t.key], rx: 5, filter: `url(#glow-${t.key})` });
    s += text(tx + 40, ty + 178, t.value, { size: 58, weight: 700, fill: NEON[t.key] });
    s += text(tx + 40, ty + 222, t.per, { size: 27, weight: 500, fill: C.sub });
    s += `<line x1="${tx + 40}" y1="${ty + 262}" x2="${tx + tw - 40}" y2="${ty + 262}" stroke="${C.border}" stroke-width="1.5"/>`;
    s += text(tx + 40, ty + 322, t.label, { size: 38, weight: 600, fill: C.ink });
    s += text(tx + 40, ty + 370, t.sub, { size: 28, weight: 500, fill: C.sub });
  });
  return s;
}

// ── Infographic 2: the 7 revenue models (data: post "7 Ways" section) ──
type Model = { n: number; name: string; desc: string; key: NeonKey };
const models: Model[] = [
  { n: 1, name: 'Paid & Featured Listings', desc: '$200–$500/mo per business in high-value B2B niches', key: 'sky' },
  { n: 2, name: 'Subscription / Membership', desc: 'Recurring monthly or annual fees — predictable revenue', key: 'emerald' },
  { n: 3, name: 'Lead Generation', desc: '$10–$100+ per lead in real estate, legal & home services', key: 'violet' },
  { n: 4, name: 'Display Advertising', desc: 'AdSense + direct ad sales — scales with traffic', key: 'amber' },
  { n: 5, name: 'Affiliate Commissions', desc: '20–50% on SaaS & software referrals', key: 'rose' },
  { n: 6, name: 'Claim Listing Fees', desc: 'Pre-populate, then charge owners to claim their listing', key: 'indigo' },
  { n: 7, name: 'Add-On Modules', desc: 'Paid events, classifieds, deals & direct selling', key: 'sky' },
];

function chart2(): string {
  const x = 96, w = 1408;
  const top = 336, rowH = 140, gap = 14, bs = 88;
  let s = '';
  models.forEach((m, i) => {
    const y = top + i * (rowH + gap);
    s += rrect(x, y, w, rowH, { fill: C.card, stroke: C.border, sw: 2, rx: 22 });
    // number badge
    const bx = x + 32, by = y + (rowH - bs) / 2;
    s += rrect(bx, by, bs, bs, { fill: NEON[m.key] + '22', stroke: NEON[m.key], sw: 2, rx: 20 });
    s += text(bx + bs / 2, by + bs / 2 + 18, String(m.n), { size: 50, weight: 700, fill: NEON[m.key], anchor: 'middle' });
    // name + descriptor
    const nx = bx + bs + 40;
    s += text(nx, y + 60, m.name, { size: 40, weight: 700, fill: C.ink });
    s += text(nx, y + 106, m.desc, { size: 28, weight: 500, fill: C.sub });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: '2026 Revenue',
      title: ['Business Directory', 'Earnings by Stage'],
      kickerColor: 'emerald',
      accents: ['emerald', 'sky'],
      footer: 'Sources: Directorist, eDirectory 2026',
    }, chart1()),
    `${OUT}/directory-earnings-by-stage.png`,
  );
  await renderToPng(
    page({
      kicker: 'Revenue Models',
      title: ['7 Ways Directory', 'Websites Make Money'],
      kickerColor: 'sky',
      accents: ['sky', 'violet'],
      footer: 'Sources: Directorist, eDirectory, weDevs 2026',
    }, chart2()),
    `${OUT}/directory-7-revenue-models.png`,
  );
}

main();
