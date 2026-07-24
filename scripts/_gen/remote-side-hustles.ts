import { page, renderToPng, rrect, text, pill, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'remote-side-hustles';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: honest income by category (data: income table) ──
type Row = { name: string; sub: string; range: string; time: string; type: string; key: NeonKey };
const rows: Row[] = [
  { name: 'Skill services', sub: 'writing, VA, design', range: '$500–4,000/mo', time: 'Days–weeks', type: 'Active', key: 'emerald' },
  { name: 'Editing & transcription', sub: 'podcast, video, audio', range: '$20–50/hr', time: 'Weeks', type: 'Active', key: 'sky' },
  { name: 'Affiliate & blogging', sub: 'content that compounds', range: '$0 → $2,000+/mo', time: '6–12 months', type: 'Semi-passive', key: 'violet' },
  { name: 'Digital products & POD', sub: 'made once, sold often', range: '$400+/mo', time: '1–3 months', type: 'Semi-passive', key: 'amber' },
  { name: 'Surveys & microtasks', sub: 'spare-moment cash', range: '$150–200/mo', time: 'Days', type: 'Active · low', key: 'rose' },
];

function chart1(): string {
  const x = 96, w = 1408;
  const top = 372, rowH = 196, gap = 16;
  let s = '';
  s += text(x + 40, top - 24, 'CATEGORY', { size: 24, weight: 700, fill: C.sub, letter: 2 });
  s += text(x + 560, top - 24, 'REALISTIC RANGE', { size: 24, weight: 700, fill: C.sub, letter: 2 });
  s += text(x + 940, top - 24, 'TO FIRST $', { size: 24, weight: 700, fill: C.sub, letter: 2 });
  s += text(x + w - 40, top - 24, 'TYPE', { size: 24, weight: 700, fill: C.sub, letter: 2, anchor: 'end' });
  rows.forEach((r, i) => {
    const y = top + i * (rowH + gap);
    const cy = y + rowH / 2;
    s += rrect(x, y, w, rowH, { fill: C.card, stroke: C.border, sw: 2, rx: 24 });
    s += rrect(x, y, 12, rowH, { fill: NEON[r.key], rx: 6 });
    s += text(x + 40, cy - 8, r.name, { size: 40, weight: 700, fill: C.ink });
    s += text(x + 40, cy + 34, r.sub, { size: 25, weight: 500, fill: C.sub });
    s += text(x + 560, cy + 12, r.range, { size: 44, weight: 700, fill: NEON[r.key] });
    s += text(x + 940, cy + 12, r.time, { size: 30, weight: 500, fill: C.ink });
    s += pill(x + w - 130, cy, r.type, r.type.startsWith('Active') ? C.emerald : C.violet, { w: 240, h: 46, size: 22 });
  });
  return s;
}

// ── Infographic 2: the 15 hustles grouped (data: 15-hustle list) ──
type Col = { title: string; key: NeonKey; items: [string, string][] };
const cols: Col[] = [
  { title: 'Skill-Based', key: 'emerald', items: [
    ['Freelance Writing', '$75–150+/hr'],
    ['Virtual Assistant', '$20–50/hr'],
    ['Graphic Design', '$25–75/hr'],
    ['Social Media Mgmt', '$50+/hr'],
    ['Podcast/Video Editing', '$20–50/hr'],
    ['Bookkeeping', '$20–60/hr'],
    ['Transcription', '$20–40/hr'],
  ] },
  { title: 'Passive & Product', key: 'sky', items: [
    ['Affiliate Marketing', '20–50% / sale'],
    ['Digital Products', '$400+/mo'],
    ['Print on Demand', '30–60% margin'],
    ['Stock Photography', 'per-download'],
    ['Blogging', '$0 → passive'],
  ] },
  { title: 'Beginner & Low-Barrier', key: 'amber', items: [
    ['Online Tutoring', '$20–60/hr'],
    ['Website/App Testing', 'spotty, easy'],
    ['Surveys/Microtasks', '$150–200/mo'],
  ] },
];

function chart2(): string {
  const x0 = 96, gap = 28, cw = (1408 - 2 * gap) / 3, cy = 372, ch = 1044;
  let s = '';
  cols.forEach((col, i) => {
    const x = x0 + i * (cw + gap);
    s += rrect(x, cy, cw, ch, { fill: C.card, stroke: C.border, sw: 2, rx: 24 });
    s += rrect(x, cy, cw, 90, { fill: NEON[col.key] + '1e', rx: 24 });
    s += rrect(x, cy + 66, cw, 24, { fill: C.card });
    s += rrect(x, cy, 12, ch, { fill: NEON[col.key], rx: 6 });
    s += text(x + 34, cy + 56, col.title, { size: 32, weight: 700, fill: NEON[col.key] });
    col.items.forEach(([name, earn], j) => {
      const iy = cy + 148 + j * 122;
      s += `<circle cx="${x + 46}" cy="${iy - 10}" r="6" fill="${NEON[col.key]}"/>`;
      s += text(x + 68, iy, name, { size: 30, weight: 600, fill: C.ink });
      s += text(x + 68, iy + 40, earn, { size: 26, weight: 500, fill: C.sub });
    });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'Honest Earnings',
      title: ['Remote Side Hustle', 'Income by Type'],
      kickerColor: 'emerald',
      accents: ['emerald', 'violet'],
      footer: 'Sources: Remote.co, Upwork, Side Hustle Nation 2026',
    }, chart1()),
    `${OUT}/remote-side-hustle-income.png`,
  );
  await renderToPng(
    page({
      kicker: '15 Ways',
      title: ['Remote Side Hustles', 'by Category'],
      kickerColor: 'sky',
      accents: ['sky', 'amber'],
      footer: 'Source: SideStackers analysis of 2026 platform data',
    }, chart2()),
    `${OUT}/remote-side-hustles-15.png`,
  );
}

main();
