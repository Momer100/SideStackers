import { page, renderToPng, rrect, text, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'how-to-start-freelancing-with-no-experience';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: the 5-step path (data: Steps 1-5) ──
type Step = { n: number; name: string; desc: string; key: NeonKey };
const steps: Step[] = [
  { n: 1, name: 'Choose One Skill', desc: 'Writing, design, video, marketing, admin, or tech — pick one, not everything', key: 'sky' },
  { n: 2, name: 'Create Proof (Spec Work)', desc: 'Build 2–3 sample projects in your target client’s exact style', key: 'emerald' },
  { n: 3, name: 'Set Simple Rates', desc: 'Competitive, not rock-bottom — cheap clients are the most demanding', key: 'violet' },
  { n: 4, name: 'Find Your First Client', desc: 'Warm outreach is fastest, then cold pitches, platforms, and local', key: 'amber' },
  { n: 5, name: 'Handle the Business Side', desc: 'A contract, proposal, and invoice on every project — look professional', key: 'rose' },
];

function chart1(): string {
  const x = 96, w = 1408;
  const top = 356, rowH = 178, gap = 18, bs = 96;
  let s = '';
  steps.forEach((st, i) => {
    const y = top + i * (rowH + gap);
    s += rrect(x, y, w, rowH, { fill: C.card, stroke: C.border, sw: 2, rx: 24 });
    const bx = x + 34, by = y + (rowH - bs) / 2;
    s += rrect(bx, by, bs, bs, { fill: NEON[st.key] + '22', stroke: NEON[st.key], sw: 2, rx: 22 });
    s += text(bx + bs / 2, by + bs / 2 + 20, String(st.n), { size: 56, weight: 700, fill: NEON[st.key], anchor: 'middle' });
    const nx = bx + bs + 44;
    s += text(nx, y + 74, st.name, { size: 44, weight: 700, fill: C.ink });
    s += text(nx, y + 122, st.desc, { size: 29, weight: 500, fill: C.sub });
  });
  return s;
}

// ── Infographic 2: your first 30 days (data: week-by-week plan) ──
type Week = { label: string; head: string; tasks: string; key: NeonKey };
const weeks: Week[] = [
  { label: 'WEEK 1', head: 'Choose & prepare', tasks: 'Pick your skill · identify who you serve · create your first spec sample', key: 'sky' },
  { label: 'WEEK 2', head: 'Build proof', tasks: 'Add 1–2 more samples · set up a simple portfolio · set your rate', key: 'emerald' },
  { label: 'WEEK 3', head: 'Start reaching out', tasks: 'Warm outreach to your network · 5–10 cold pitches · set up 1–2 platforms', key: 'violet' },
  { label: 'WEEK 4', head: 'Push & follow up', tasks: 'Pitch daily · follow up on every pitch · close your first client', key: 'amber' },
];

function chart2(): string {
  const x = 96, w = 1408;
  const top = 372, rowH = 214, gap = 20;
  let s = '';
  weeks.forEach((wk, i) => {
    const y = top + i * (rowH + gap);
    s += rrect(x, y, w, rowH, { fill: C.card, stroke: C.border, sw: 2, rx: 24 });
    s += rrect(x, y, 12, rowH, { fill: NEON[wk.key], rx: 6 });
    s += rrect(x + 44, y + rowH / 2 - 34, 170, 68, { fill: NEON[wk.key] + '22', stroke: NEON[wk.key], sw: 1.5, rx: 16 });
    s += text(x + 44 + 85, y + rowH / 2 + 8, wk.label, { size: 28, weight: 700, fill: NEON[wk.key], anchor: 'middle' });
    s += text(x + 264, y + 92, wk.head, { size: 42, weight: 700, fill: C.ink });
    s += text(x + 264, y + 144, wk.tasks, { size: 28, weight: 500, fill: C.sub });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'Zero to First Client',
      title: ['Start Freelancing', 'in 5 Steps'],
      kickerColor: 'sky',
      accents: ['sky', 'emerald'],
      footer: 'Source: SideStackers — 2026 beginner freelancing data',
    }, chart1()),
    `${OUT}/freelancing-5-steps.png`,
  );
  await renderToPng(
    page({
      kicker: 'A Realistic Plan',
      title: ['Your First 30 Days', 'as a Freelancer'],
      kickerColor: 'emerald',
      accents: ['emerald', 'amber'],
      footer: 'Most beginners land a first client in 2–8 weeks',
    }, chart2()),
    `${OUT}/freelancing-first-30-days.png`,
  );
}

main();
