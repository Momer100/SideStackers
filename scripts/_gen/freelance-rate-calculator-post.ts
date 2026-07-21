import { page, renderToPng, rrect, text, pill, C, NEON, NeonKey, MONO } from '../render-svg';

const SLUG = 'freelance-rate-calculator-post';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: worked-example calculation (data: "The Math" section L737-777) ──
type Row = { label: string; val: string; strong?: boolean; rule?: boolean; color?: string };
const rows: Row[] = [
  { label: 'Desired annual income', val: '$50,000' },
  { label: 'Business expenses  ($1,000/mo × 12)', val: '+ $12,000' },
  { label: 'Tax buffer  (30%)', val: '+ $18,600' },
  { label: 'Gross income needed / year', val: '$80,600', strong: true, rule: true },
  { label: 'Billable hours  (25/wk × 48 wks)', val: '÷ 1,200 hrs' },
  { label: 'Base hourly rate', val: '$67/hr', strong: true, rule: true },
  { label: 'Platform fee adjustment  (÷ 0.85)', val: '15% fee' },
];

function chart1(): string {
  const x = 96, w = 1408, cardY = 360, cardH = 830;
  let s = rrect(x, cardY, w, cardH, { fill: C.card, stroke: C.border, sw: 2, rx: 28 });
  const ix = x + 56, iw = w - 112;
  let y = cardY + 96;
  const step = 82;
  rows.forEach((r) => {
    const strong = r.strong;
    s += text(ix, y, r.label, { size: 31, weight: strong ? 700 : 500, fill: strong ? C.ink : C.sub });
    s += text(ix + iw, y, r.val, { size: 34, weight: strong ? 700 : 600, fill: strong ? C.ink : C.sub, anchor: 'end', family: MONO });
    if (r.rule) s += `<line x1="${ix}" y1="${y + 26}" x2="${ix + iw}" y2="${y + 26}" stroke="${C.border}" stroke-width="1.5"/>`;
    y += step;
  });
  // result block
  const ry = cardY + cardH - 210;
  s += rrect(ix, ry, iw, 150, { fill: '#0c2a22', stroke: NEON.emerald, sw: 2.5, rx: 20 });
  s += text(ix + 40, ry + 58, 'MINIMUM RATE TO CHARGE', { size: 27, weight: 700, fill: NEON.emerald, letter: 2 });
  s += text(ix + 40, ry + 122, 'The number, not guesswork', { size: 27, weight: 500, fill: C.sub });
  s += text(ix + iw - 40, ry + 100, '$79/hr', { size: 78, weight: 700, fill: NEON.emerald, anchor: 'end', filter: 'url(#glow-emerald)' });
  return s;
}

// ── Infographic 2: 3 scenario comparison (data: Examples section L448-534) ──
type Scen = { name: string[]; rate: string; monthly: string; inputs: string[]; key: NeonKey };
const scen: Scen[] = [
  {
    name: ['Full-Time', 'Starting Out'], rate: '$79/hr', monthly: '$4,200 / mo',
    inputs: ['Goal  $50,000/yr', '25 billable hrs/wk', '48 weeks/year', '$1,000/mo expenses', '15% platform fees'], key: 'sky',
  },
  {
    name: ['Side Hustle', '15 hrs/week'], rate: '$34/hr', monthly: '$1,250 / mo',
    inputs: ['Goal  $15,000/yr', '15 billable hrs/wk', '48 weeks/year', '$200/mo expenses', '10% platform fees'], key: 'emerald',
  },
  {
    name: ['Experienced', 'Specialist'], rate: '$115/hr', monthly: '$9,200 / mo',
    inputs: ['Goal  $100,000/yr', '20 billable hrs/wk', '50 weeks/year', '$2,000/mo expenses', '0% platform fees'], key: 'violet',
  },
];

function chart2(): string {
  const x0 = 96, gap = 32, cw = (1408 - 2 * gap) / 3, cy = 380, ch = 800;
  let s = '';
  scen.forEach((sc, i) => {
    const x = x0 + i * (cw + gap);
    s += rrect(x, cy, cw, ch, { fill: C.card, stroke: C.border, sw: 2, rx: 26 });
    s += rrect(x, cy, cw, 12, { fill: NEON[sc.key], rx: 6 });
    // title
    sc.name.forEach((ln, j) => s += text(x + 36, cy + 78 + j * 46, ln, { size: 38, weight: 700, fill: C.ink }));
    // big rate
    s += text(x + 36, cy + 260, sc.rate, { size: 76, weight: 700, fill: NEON[sc.key], filter: `url(#glow-${sc.key})` });
    s += text(x + 36, cy + 312, sc.monthly, { size: 30, weight: 600, fill: C.sub });
    s += `<line x1="${x + 36}" y1="${cy + 356}" x2="${x + cw - 36}" y2="${cy + 356}" stroke="${C.border}" stroke-width="1.5"/>`;
    s += text(x + 36, cy + 404, 'INPUTS', { size: 22, weight: 700, fill: C.sub, letter: 2 });
    sc.inputs.forEach((inp, j) => {
      s += `<circle cx="${x + 46}" cy="${cy + 448 + j * 62 - 8}" r="5" fill="${NEON[sc.key]}"/>`;
      s += text(x + 66, cy + 448 + j * 62, inp, { size: 27, weight: 500, fill: C.ink });
    });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'Worked Example',
      title: ['How to Calculate', 'Your Freelance Rate'],
      kickerColor: 'emerald',
      accents: ['emerald', 'sky'],
      footer: 'Source: SideStackers rate calculator',
    }, chart1()),
    `${OUT}/freelance-rate-formula.png`,
  );
  await renderToPng(
    page({
      kicker: 'Three Real Scenarios',
      title: ['What Should You', 'Actually Charge?'],
      kickerColor: 'sky',
      accents: ['sky', 'violet'],
      footer: 'Source: SideStackers rate calculator',
    }, chart2()),
    `${OUT}/freelance-rate-scenarios.png`,
  );
}

main();
