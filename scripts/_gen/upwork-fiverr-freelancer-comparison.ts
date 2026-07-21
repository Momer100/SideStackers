import { page, renderToPng, rrect, text, pill, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'upwork-fiverr-freelancer-comparison';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: fee comparison cards (data: feesData L89-92, comparison L97-103) ──
type Plat = { name: string; tag?: string; fee: string; buyer: string; minPayout: string; payout: string; key: NeonKey; best?: boolean };
const plats: Plat[] = [
  { name: 'Freelancer.com', tag: 'LOWEST FEES', fee: '10%', buyer: '~3%', minPayout: '$30', payout: '2–7 days', key: 'emerald', best: true },
  { name: 'Upwork', fee: '10–15%', buyer: '5%', minPayout: '$100', payout: '5–10 days', key: 'sky' },
  { name: 'Fiverr', fee: '20%', buyer: '5.5%', minPayout: '$5', payout: '7–14 days', key: 'amber' },
];

function chart1(): string {
  const x0 = 96, gap = 32, cw = (1408 - 2 * gap) / 3, cy = 380, ch = 860;
  let s = '';
  plats.forEach((p, i) => {
    const x = x0 + i * (cw + gap);
    s += rrect(x, cy, cw, ch, { fill: p.best ? C.cardHi : C.card, stroke: p.best ? NEON[p.key] : C.border, sw: p.best ? 3 : 2, rx: 26 });
    s += rrect(x, cy, cw, 12, { fill: NEON[p.key], rx: 6, filter: `url(#glow-${p.key})` });
    s += text(x + 36, cy + 80, p.name, { size: 36, weight: 700, fill: C.ink });
    if (p.tag) s += pill(x + cw / 2, cy + 130, p.tag, NEON[p.key], { w: 230, h: 46, size: 23 });
    s += text(x + 36, cy + 300, p.fee, { size: 100, weight: 700, fill: NEON[p.key], filter: `url(#glow-${p.key})` });
    s += text(x + 36, cy + 348, 'freelancer commission', { size: 27, weight: 500, fill: C.sub });
    s += `<line x1="${x + 36}" y1="${cy + 400}" x2="${x + cw - 36}" y2="${cy + 400}" stroke="${C.border}" stroke-width="1.5"/>`;
    const rowsD: [string, string][] = [['Buyer fee', p.buyer], ['Min. payout', p.minPayout], ['Payout speed', p.payout]];
    rowsD.forEach((r, j) => {
      const y = cy + 470 + j * 78;
      s += text(x + 36, y, r[0], { size: 28, weight: 500, fill: C.sub });
      s += text(x + cw - 36, y, r[1], { size: 30, weight: 700, fill: C.ink, anchor: 'end' });
    });
  });
  return s;
}

// ── Infographic 2: net take-home on a $1,000 project (derived from commission rates) ──
type Bar = { name: string; keep: number; keepLabel: string; feeLabel: string; key: NeonKey };
const bars: Bar[] = [
  { name: 'Freelancer.com', keep: 900, keepLabel: '$900', feeLabel: '−$100 fee', key: 'emerald' },
  { name: 'Upwork', keep: 875, keepLabel: '$850–900', feeLabel: '−$100–150 fee', key: 'sky' },
  { name: 'Fiverr', keep: 800, keepLabel: '$800', feeLabel: '−$200 fee', key: 'amber' },
];

function chart2(): string {
  const barX = 96, barW = 1408, barH = 118, top = 470, gapY = 250;
  let s = '';
  bars.forEach((b, i) => {
    const by = top + i * gapY;
    s += text(barX, by - 18, b.name, { size: 36, weight: 700, fill: C.ink });
    // track (full = $1,000)
    s += rrect(barX, by, barW, barH, { fill: C.rose + '22', rx: 20 });
    const keepW = (b.keep / 1000) * barW;
    s += rrect(barX, by, keepW, barH, { fill: NEON[b.key], rx: 20, filter: `url(#glow-${b.key})` });
    s += text(barX + 30, by + 74, b.keepLabel, { size: 46, weight: 700, fill: '#04121f' });
    s += text(barX + barW - 30, by + 72, b.feeLabel, { size: 30, weight: 700, fill: C.rose, anchor: 'end' });
  });
  // note
  const ny = top + 3 * gapY - 30;
  s += text(barX, ny, 'Take-home pay after platform commission on a $1,000 project.', { size: 30, weight: 500, fill: C.sub });
  s += text(barX, ny + 46, 'Lower fees = more in your pocket — but Upwork wins the biggest long-term contracts.', { size: 28, weight: 500, fill: C.sub });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'Platform Fees · 2026',
      title: ['Upwork vs Fiverr', 'vs Freelancer'],
      kickerColor: 'sky',
      accents: ['emerald', 'amber'],
      footer: 'Source: platform fee schedules, 2026',
    }, chart1()),
    `${OUT}/freelance-platform-fees.png`,
  );
  await renderToPng(
    page({
      kicker: 'The Money Math',
      title: ['What You Keep', 'on a $1,000 Project'],
      kickerColor: 'emerald',
      accents: ['emerald', 'rose'],
      footer: 'Derived from each platform’s commission rate',
    }, chart2()),
    `${OUT}/freelance-platform-take-home.png`,
  );
}

main();
