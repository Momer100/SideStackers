import { page, renderToPng, rrect, text, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'graphic-design-portfolio-examples';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: portfolio anatomy checklist (data: L10-15, L59-66, L11) ──
const items: { title: string; note: string }[] = [
  { title: '8–12 diverse projects', note: 'quality over quantity' },
  { title: 'Case studies', note: 'challenge → process → solution → results' },
  { title: 'Measurable results', note: 'e.g. “increased engagement 45%”' },
  { title: 'One clear specialty', note: 'a niche beats “all design”' },
  { title: 'About section', note: 'your story, process & rates' },
  { title: 'Obvious contact info', note: 'email on every page' },
];

function checkRow(x: number, y: number, w: number, title: string, note: string): string {
  let s = rrect(x, y, w, 96, { fill: C.card, stroke: C.border, sw: 1.5, rx: 18 });
  const cx = x + 56, cy = y + 48;
  s += `<circle cx="${cx}" cy="${cy}" r="20" fill="${NEON.emerald}"/>`;
  s += `<path d="M ${cx - 10} ${cy} l 7 8 l 14 -17" stroke="#04121f" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += text(x + 100, y + 42, title, { size: 33, weight: 700, fill: C.ink });
  s += text(x + 100, y + 78, note, { size: 26, weight: 500, fill: C.sub });
  return s;
}

function chart1(): string {
  const x = 96, w = 1408, top = 372, rowH = 116;
  let s = '';
  items.forEach((it, i) => { s += checkRow(x, top + i * rowH, w, it.title, it.note); });
  // stat cards
  const cy = top + items.length * rowH + 10;
  const cw = (w - 40) / 2;
  s += rrect(x, cy, cw, 160, { fill: C.cardHi, stroke: NEON.sky, sw: 2, rx: 22 });
  s += text(x + 40, cy + 82, '5–6', { size: 74, weight: 700, fill: NEON.sky });
  s += text(x + 190, cy + 66, 'projects viewed', { size: 28, weight: 500, fill: C.ink });
  s += text(x + 190, cy + 104, 'per visit — lead with your best', { size: 28, weight: 500, fill: C.ink });
  const x2 = x + cw + 40;
  s += rrect(x2, cy, cw, 160, { fill: C.cardHi, stroke: NEON.emerald, sw: 2, rx: 22 });
  s += text(x2 + 40, cy + 82, '3–5×', { size: 74, weight: 700, fill: NEON.emerald });
  s += text(x2 + 220, cy + 66, 'more that specialists', { size: 28, weight: 500, fill: C.ink });
  s += text(x2 + 220, cy + 104, 'charge vs generalists', { size: 28, weight: 500, fill: C.ink });
  return s;
}

// ── Infographic 2: 5-step build flow (data: steps L447-451) ──
const steps: { title: string; time: string; key: NeonKey }[] = [
  { title: 'Choose your platform', time: '15 min', key: 'sky' },
  { title: 'Select 8–12 projects', time: '1 hour', key: 'emerald' },
  { title: 'Write case studies', time: '4–6 hours', key: 'violet' },
  { title: 'Add your about section', time: '30 min', key: 'amber' },
  { title: 'Add contact info', time: '5 min', key: 'rose' },
];

function chart2(): string {
  const x = 130, top = 440, rowH = 168, circleR = 46;
  let s = '';
  // connector line
  const firstY = top, lastY = top + (steps.length - 1) * rowH;
  s += `<line x1="${x}" y1="${firstY}" x2="${x}" y2="${lastY}" stroke="${C.border}" stroke-width="4"/>`;
  steps.forEach((st, i) => {
    const y = top + i * rowH;
    s += `<circle cx="${x}" cy="${y}" r="${circleR}" fill="${C.bg0}" stroke="${NEON[st.key]}" stroke-width="4" filter="url(#glow-${st.key})"/>`;
    s += text(x, y + 18, String(i + 1), { size: 46, weight: 700, fill: NEON[st.key], anchor: 'middle' });
    s += text(x + 90, y - 6, st.title, { size: 42, weight: 700, fill: C.ink });
    // time badge
    const bw = st.time.length * 20 + 70;
    s += rrect(x + 92, y + 22, bw, 52, { fill: NEON[st.key] + '22', stroke: NEON[st.key], sw: 1.5, rx: 26 });
    s += text(x + 92 + bw / 2, y + 57, '⏱ ' + st.time, { size: 27, weight: 600, fill: NEON[st.key], anchor: 'middle' });
  });
  // total
  const ty = lastY + 130;
  s += rrect(96, ty, 1408, 130, { fill: C.cardHi, stroke: NEON.emerald, sw: 2, rx: 22 });
  s += text(96 + 40, ty + 58, 'TOTAL TIME', { size: 27, weight: 700, fill: NEON.emerald, letter: 2 });
  s += text(96 + 40, ty + 100, 'A client-ready portfolio in well under a day', { size: 30, weight: 500, fill: C.ink });
  s += text(1504 - 40, ty + 88, '~6–8 hrs', { size: 56, weight: 700, fill: NEON.emerald, anchor: 'end', filter: 'url(#glow-emerald)' });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'What Lands Clients',
      title: ['Anatomy of a Portfolio', 'That Wins Work'],
      kickerColor: 'emerald',
      accents: ['emerald', 'sky'],
      footer: 'Source: SideStackers portfolio examples guide',
    }, chart1()),
    `${OUT}/portfolio-anatomy.png`,
  );
  await renderToPng(
    page({
      kicker: 'Step by Step',
      title: ['Build Your Portfolio', 'in 5 Steps'],
      kickerColor: 'sky',
      accents: ['sky', 'rose'],
      footer: 'Source: SideStackers portfolio examples guide',
    }, chart2()),
    `${OUT}/portfolio-5-steps.png`,
  );
}

main();
