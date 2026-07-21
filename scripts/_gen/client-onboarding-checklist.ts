import { page, renderToPng, rrect, text, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'client-onboarding-checklist';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: 3-phase onboarding roadmap (data: phases/steps L129-346, FAQ L12) ──
type Phase = { name: string; sub: string; key: NeonKey; steps: { n: number; name: string; time: string }[] };
const phases: Phase[] = [
  {
    name: 'Pre-Contract', sub: 'before commitment', key: 'sky', steps: [
      { n: 1, name: 'Discovery call', time: '30–60 min' },
      { n: 2, name: 'Send proposal', time: 'within 24 hrs' },
      { n: 3, name: 'Contract signing', time: 'e-signature' },
      { n: 4, name: 'Invoice + deposit', time: '50% upfront' },
    ],
  },
  {
    name: 'Project Kickoff', sub: 'after deposit clears', key: 'emerald', steps: [
      { n: 5, name: 'Kick-off meeting', time: '60 min' },
      { n: 6, name: 'Project setup', time: 'tools & access' },
      { n: 7, name: 'Comms guidelines', time: 'response times' },
    ],
  },
  {
    name: 'During & After', sub: 'delivery & follow-up', key: 'violet', steps: [
      { n: 8, name: 'Regular check-ins', time: 'weekly' },
      { n: 9, name: 'Final delivery', time: 'sign-off' },
      { n: 10, name: 'Post-project follow-up', time: 'testimonial' },
    ],
  },
];

function chart1(): string {
  const x0 = 96, gap = 32, cw = (1408 - 2 * gap) / 3, cy = 380, ch = 920;
  let s = '';
  phases.forEach((p, i) => {
    const x = x0 + i * (cw + gap);
    s += rrect(x, cy, cw, ch, { fill: C.card, stroke: C.border, sw: 2, rx: 26 });
    s += rrect(x, cy, cw, 12, { fill: NEON[p.key], rx: 6, filter: `url(#glow-${p.key})` });
    s += text(x + 32, cy + 74, `PHASE ${i + 1}`, { size: 24, weight: 700, fill: NEON[p.key], letter: 2 });
    s += text(x + 32, cy + 122, p.name, { size: 38, weight: 700, fill: C.ink });
    s += text(x + 32, cy + 160, p.sub, { size: 25, weight: 500, fill: C.sub });
    s += `<line x1="${x + 32}" y1="${cy + 194}" x2="${x + cw - 32}" y2="${cy + 194}" stroke="${C.border}" stroke-width="1.5"/>`;
    p.steps.forEach((st, j) => {
      const y = cy + 262 + j * 152;
      s += `<circle cx="${x + 60}" cy="${y}" r="28" fill="${NEON[p.key]}22" stroke="${NEON[p.key]}" stroke-width="2"/>`;
      s += text(x + 60, y + 10, String(st.n), { size: 28, weight: 700, fill: NEON[p.key], anchor: 'middle' });
      s += text(x + 104, y - 4, st.name, { size: 30, weight: 700, fill: C.ink });
      s += text(x + 104, y + 34, st.time, { size: 25, weight: 500, fill: C.sub });
    });
  });
  return s;
}

// ── Infographic 2: the payoff (data: L54 8h→45m, 80% problems; L119 95%, L120 91%) ──
function chart2(): string {
  const x = 96, w = 1408;
  let s = '';
  // hero
  s += rrect(x, 380, w, 250, { fill: C.cardHi, stroke: NEON.emerald, sw: 2.5, rx: 28 });
  s += text(x + 56, 452, 'ONBOARDING TIME PER CLIENT', { size: 28, weight: 700, fill: NEON.emerald, letter: 2 });
  s += text(x + 56, 560, '8 hrs', { size: 96, weight: 700, fill: C.sub });
  s += text(x + 360, 560, '→', { size: 80, weight: 700, fill: C.ink });
  s += text(x + 470, 560, '45 min', { size: 96, weight: 700, fill: NEON.emerald, filter: 'url(#glow-emerald)' });
  s += text(x + w - 56, 470, 'with a', { size: 30, weight: 500, fill: C.sub, anchor: 'end' });
  s += text(x + w - 56, 512, 'systematic', { size: 34, weight: 700, fill: C.ink, anchor: 'end' });
  s += text(x + w - 56, 556, 'checklist', { size: 34, weight: 700, fill: C.ink, anchor: 'end' });
  // 3 stat tiles
  const tiles = [
    { value: '95%', label: 'less scope creep', key: 'emerald' as const },
    { value: '91%', label: 'faster onboarding', key: 'sky' as const },
    { value: '80%', label: 'of problems prevented', key: 'violet' as const },
  ];
  const gap = 32, tw = (w - 2 * gap) / 3, th = 300, top = 700;
  tiles.forEach((t, i) => {
    const tx = x + i * (tw + gap);
    s += rrect(tx, top, tw, th, { fill: C.card, stroke: C.border, sw: 2, rx: 24 });
    s += rrect(tx + 32, top + 34, 60, 8, { fill: NEON[t.key], rx: 4, filter: `url(#glow-${t.key})` });
    s += text(tx + tw / 2, top + 170, t.value, { size: 100, weight: 700, fill: NEON[t.key], anchor: 'middle', filter: `url(#glow-${t.key})` });
    s += text(tx + tw / 2, top + 240, t.label, { size: 30, weight: 600, fill: C.ink, anchor: 'middle' });
  });
  // footer note
  s += text(x, 1120, 'A repeatable onboarding process protects you from scope creep, payment', { size: 30, weight: 500, fill: C.sub });
  s += text(x, 1164, 'disputes, and missed deadlines — starting on day one.', { size: 30, weight: 500, fill: C.sub });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'The Full Process',
      title: ['Client Onboarding', 'Roadmap'],
      kickerColor: 'sky',
      accents: ['sky', 'violet'],
      footer: 'Source: SideStackers client onboarding checklist',
    }, chart1()),
    `${OUT}/client-onboarding-roadmap.png`,
  );
  await renderToPng(
    page({
      kicker: 'Why It Pays Off',
      title: ['What Systematic', 'Onboarding Saves'],
      kickerColor: 'emerald',
      accents: ['emerald', 'sky'],
      footer: 'Source: SideStackers client onboarding checklist',
    }, chart2()),
    `${OUT}/client-onboarding-payoff.png`,
  );
}

main();
