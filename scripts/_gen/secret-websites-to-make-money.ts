import { page, renderToPng, rrect, text, pill, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'secret-websites-to-make-money';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: honest earnings summary (data: earnings summary table) ──
type Row = { cat: string; range: string; effort: string; ceiling: string; ck: NeonKey; key: NeonKey };
const rows: Row[] = [
  { cat: 'AI training', range: '$25–100/hr', effort: 'High focus', ceiling: 'Strong', key: 'emerald', ck: 'emerald' },
  { cat: 'Skill-based / direct', range: '$25–150/hr', effort: 'Skill req’d', ceiling: 'Highest', key: 'sky', ck: 'emerald' },
  { cat: 'Research interviews', range: '$50–150/hr', effort: 'Infrequent', ceiling: 'Bonus', key: 'violet', ck: 'amber' },
  { cat: 'Usability testing', range: '~$10 / test', effort: 'Low', ceiling: 'Modest', key: 'amber', ck: 'amber' },
  { cat: 'Surveys & micro-tasks', range: '$4–15/hr', effort: 'Low', ceiling: 'Capped', key: 'rose', ck: 'rose' },
  { cat: 'Passive apps', range: '$15–45/mo', effort: 'None', ceiling: 'Very low', key: 'indigo', ck: 'rose' },
];

function chart1(): string {
  const x = 96, w = 1408;
  const top = 380, rowH = 158, gap = 12;
  let s = '';
  s += text(x + 40, top - 24, 'CATEGORY', { size: 24, weight: 700, fill: C.sub, letter: 2 });
  s += text(x + 540, top - 24, 'HOURLY / RANGE', { size: 24, weight: 700, fill: C.sub, letter: 2 });
  s += text(x + 900, top - 24, 'EFFORT', { size: 24, weight: 700, fill: C.sub, letter: 2 });
  s += text(x + w - 40, top - 24, 'CEILING', { size: 24, weight: 700, fill: C.sub, letter: 2, anchor: 'end' });
  rows.forEach((r, i) => {
    const y = top + i * (rowH + gap);
    const cy = y + rowH / 2;
    s += rrect(x, y, w, rowH, { fill: C.card, stroke: C.border, sw: 2, rx: 22 });
    s += rrect(x, y, 12, rowH, { fill: NEON[r.key], rx: 6 });
    s += text(x + 40, cy + 12, r.cat, { size: 38, weight: 700, fill: C.ink });
    s += text(x + 540, cy + 12, r.range, { size: 40, weight: 700, fill: NEON[r.key] });
    s += text(x + 900, cy + 12, r.effort, { size: 30, weight: 500, fill: C.sub });
    s += pill(x + w - 118, cy, r.ceiling, NEON[r.ck], { w: 196, h: 46, size: 24 });
  });
  return s;
}

// ── Infographic 2: 15 platforms in 5 categories (data: category sections) ──
type Cat = { title: string; platforms: string; key: NeonKey };
const cats: Cat[] = [
  { title: 'AI Training & Data', platforms: 'DataAnnotation.tech · Outlier · TaskVerse', key: 'emerald' },
  { title: 'Research & Usability', platforms: 'Prolific · UserTesting · Trymata · Paid Interviews', key: 'sky' },
  { title: 'Skill-Based', platforms: 'PeoplePerHour · Contra · Direct Freelancing', key: 'violet' },
  { title: 'Surveys & Micro-Tasks', platforms: 'Swagbucks · Slice the Pie · Micro-task sites', key: 'amber' },
  { title: 'Passive & Asset', platforms: 'Neighbor.com · Honeygain · Rover · Airtasker', key: 'rose' },
];

function chart2(): string {
  const x = 96, w = 1408;
  const top = 372, rowH = 196, gap = 16;
  let s = '';
  cats.forEach((c, i) => {
    const y = top + i * (rowH + gap);
    s += rrect(x, y, w, rowH, { fill: C.card, stroke: C.border, sw: 2, rx: 24 });
    s += rrect(x, y, 12, rowH, { fill: NEON[c.key], rx: 6 });
    s += text(x + 48, y + 74, `${i + 1}.  ${c.title}`, { size: 42, weight: 700, fill: NEON[c.key] });
    s += text(x + 48, y + 134, c.platforms, { size: 32, weight: 500, fill: C.ink });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'Honest Ceilings',
      title: ['What These Sites', 'Really Pay'],
      kickerColor: 'emerald',
      accents: ['emerald', 'rose'],
      footer: 'Sources: Side Hustle Nation, Shopify, acemoneytransfer 2026',
    }, chart1()),
    `${OUT}/secret-sites-earnings.png`,
  );
  await renderToPng(
    page({
      kicker: '15 Platforms',
      title: ['5 Categories of', 'Legit Money Sites'],
      kickerColor: 'sky',
      accents: ['sky', 'violet'],
      footer: 'Source: SideStackers analysis of 2026 platform data',
    }, chart2()),
    `${OUT}/secret-sites-categories.png`,
  );
}

main();
