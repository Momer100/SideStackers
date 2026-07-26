import { page, renderToPng, rrect, text, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'how-to-make-money-as-a-college-student';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: the honest income curve (data: income curve section) ──
type Stage = { when: string; income: string; note: string; key: NeonKey };
const stages: Stage[] = [
  { when: 'Months 1–2', income: 'Minimal / $0', note: 'Learning tools, building samples or first listings', key: 'rose' },
  { when: 'Months 3–6', income: '$100–$500/mo', note: 'First clients or sales, if you stay consistent', key: 'amber' },
  { when: 'Months 6–12', income: '$500–$2,000/mo', note: 'Income scales with reputation', key: 'emerald' },
  { when: 'Year 2+', income: 'Scales further', note: 'The best student operators earn well beyond', key: 'sky' },
];

function chart1(): string {
  const x = 96, w = 1408;
  // hero band
  let s = rrect(x, 340, w, 200, { fill: C.cardHi, stroke: NEON.emerald, sw: 2.5, rx: 28 });
  s += text(x + 56, 452, '$400–$1,200', { size: 92, weight: 700, fill: NEON.emerald, filter: 'url(#glow-emerald)' });
  s += text(x + 58, 500, 'per month within 60–90 days', { size: 30, weight: 500, fill: C.sub });
  s += `<line x1="${x + 720}" y1="380" x2="${x + 720}" y2="500" stroke="${C.border}" stroke-width="2"/>`;
  s += text(x + 770, 440, '8–12 hrs', { size: 60, weight: 700, fill: NEON.sky });
  s += text(x + 772, 490, 'per week, around classes', { size: 28, weight: 500, fill: C.sub });
  // 4 stage rows
  const top = 592, rowH = 170, gap = 16;
  stages.forEach((st, i) => {
    const y = top + i * (rowH + gap);
    const cy = y + rowH / 2;
    s += rrect(x, y, w, rowH, { fill: C.card, stroke: C.border, sw: 2, rx: 22 });
    s += rrect(x, y, 12, rowH, { fill: NEON[st.key], rx: 6 });
    s += text(x + 44, cy + 12, st.when, { size: 40, weight: 700, fill: C.ink });
    s += text(x + 470, cy + 12, st.income, { size: 46, weight: 700, fill: NEON[st.key] });
    s += text(x + 900, cy + 12, st.note, { size: 27, weight: 500, fill: C.sub });
  });
  return s;
}

// ── Infographic 2: 15 ways by category (data: the 15-item list) ──
type Item = { name: string; earn: string };
const online: Item[] = [
  { name: 'Freelancing (your skill)', earn: '$400–1,200+/mo' },
  { name: 'Freelance Writing', earn: '$25–200+/article' },
  { name: 'Tutoring & TA Roles', earn: '$20–60/hr' },
  { name: 'UGC Creation', earn: '$50–200/video' },
  { name: 'Digital Products', earn: 'near-passive' },
  { name: 'Social Media Mgmt', earn: '$500–2,000+/mo' },
  { name: 'Blog / Website', earn: 'passive (6–12 mo)' },
  { name: 'Graphic Design', earn: '$25–100+/hr' },
];
const local: Item[] = [
  { name: 'Work-Study & Campus Jobs', earn: 'steady hourly' },
  { name: 'Tech Support', earn: '~$48/hr' },
  { name: 'Event / Portrait Photography', earn: 'per booking' },
  { name: 'Rideshare & Delivery', earn: '~$19/hr' },
  { name: 'House Cleaning & Local', earn: '~$17/hr' },
  { name: 'Community Management', earn: 'recurring' },
  { name: 'Micro-Tasks & Apps', earn: 'spare-moment cash' },
];

function chart2(): string {
  const x = 96, w = 1408, colGap = 32;
  const colW = (w - colGap) / 2;
  const top = 356, ch = 1064;
  let s = '';
  const cols: { title: string; key: NeonKey; items: Item[] }[] = [
    { title: 'Online & Skill-Based', key: 'emerald', items: online },
    { title: 'Campus & Local', key: 'sky', items: local },
  ];
  cols.forEach((col, ci) => {
    const cx = x + ci * (colW + colGap);
    s += rrect(cx, top, colW, ch, { fill: C.card, stroke: C.border, sw: 2, rx: 24 });
    s += rrect(cx, top, colW, 88, { fill: NEON[col.key] + '1e', rx: 24 });
    s += rrect(cx, top + 64, colW, 24, { fill: C.card });
    s += rrect(cx, top, 12, ch, { fill: NEON[col.key], rx: 6 });
    s += text(cx + 34, top + 56, col.title, { size: 34, weight: 700, fill: NEON[col.key] });
    col.items.forEach((it, j) => {
      const iy = top + 152 + j * 114;
      s += `<circle cx="${cx + 46}" cy="${iy - 10}" r="6" fill="${NEON[col.key]}"/>`;
      s += text(cx + 68, iy, it.name, { size: 30, weight: 600, fill: C.ink });
      s += text(cx + 68, iy + 38, it.earn, { size: 25, weight: 500, fill: C.sub });
    });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'The Honest Curve',
      title: ['What Students', 'Really Earn'],
      kickerColor: 'emerald',
      accents: ['emerald', 'sky'],
      footer: 'Sources: The Interview Guys, The College Investor 2026',
    }, chart1()),
    `${OUT}/college-income-curve.png`,
  );
  await renderToPng(
    page({
      kicker: '15 Realistic Ways',
      title: ['Make Money in', 'College 2026'],
      kickerColor: 'sky',
      accents: ['sky', 'emerald'],
      footer: 'Sources: Upwork, Glassdoor, SelfEmployed 2026',
    }, chart2()),
    `${OUT}/college-15-ways.png`,
  );
}

main();
