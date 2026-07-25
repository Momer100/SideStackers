import { page, renderToPng, rrect, text, pill, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'how-to-become-a-freelance-writer';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: the 5-step path (data: Steps 1-5) ──
type Step = { n: number; name: string; desc: string; key: NeonKey };
const steps: Step[] = [
  { n: 1, name: 'Choose One Niche', desc: 'Where your knowledge meets what businesses pay for — specialists earn more', key: 'sky' },
  { n: 2, name: 'Write 3 Sample Articles', desc: 'Your instant portfolio — no paid clips needed, you create your own', key: 'emerald' },
  { n: 3, name: 'Set Your Rates', desc: 'Competitive, not rock-bottom; trade a lower rate for early testimonials', key: 'violet' },
  { n: 4, name: 'Find Your First Client', desc: 'Direct outreach is fastest; platforms build your first reviews', key: 'amber' },
  { n: 5, name: 'Land Your First $1,000', desc: '30 days of consistent pitching — the system, not the talent, wins', key: 'rose' },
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

// ── Infographic 2: writer rates by experience (data: rates table) ──
type Rate = { level: string; per: string; word: string; key: NeonKey; star?: boolean };
const rates: Rate[] = [
  { level: 'Beginner (short posts)', per: '$25–75', word: '5–10¢/word', key: 'sky' },
  { level: 'Beginner (longer articles)', per: '$75–200', word: '10¢/word', key: 'emerald' },
  { level: 'After ~5 published samples', per: '$150–400+', word: '25¢+/word', key: 'violet' },
  { level: 'Experienced / niched', per: '$400–1,000+', word: '50¢–$1+/word', key: 'amber', star: true },
];

function chart2(): string {
  const x = 96, w = 1408;
  const top = 372, rowH = 210, gap = 20;
  let s = '';
  s += text(x + 40, top - 26, 'EXPERIENCE LEVEL', { size: 24, weight: 700, fill: C.sub, letter: 2 });
  s += text(x + 800, top - 26, 'PER ARTICLE', { size: 24, weight: 700, fill: C.sub, letter: 2 });
  s += text(x + w - 40, top - 26, 'PER WORD', { size: 24, weight: 700, fill: C.sub, letter: 2, anchor: 'end' });
  rates.forEach((r, i) => {
    const y = top + i * (rowH + gap);
    const cy = y + rowH / 2;
    s += rrect(x, y, w, rowH, { fill: r.star ? C.cardHi : C.card, stroke: r.star ? NEON[r.key] : C.border, sw: r.star ? 3 : 2, rx: 24 });
    s += rrect(x, y, 12, rowH, { fill: NEON[r.key], rx: 6 });
    s += text(x + 44, cy + 12, r.level, { size: 36, weight: 700, fill: C.ink });
    if (r.star) s += pill(x + 44 + 200, cy + 58, 'TOP TIER', NEON[r.key], { w: 180, h: 44, size: 22 });
    s += text(x + 800, cy + 12, r.per, { size: 46, weight: 700, fill: NEON[r.key] });
    s += text(x + w - 40, cy + 12, r.word, { size: 34, weight: 600, fill: C.ink, anchor: 'end' });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'Zero to First Client',
      title: ['Become a Freelance', 'Writer in 5 Steps'],
      kickerColor: 'sky',
      accents: ['sky', 'emerald'],
      footer: 'Source: SideStackers — 2026 freelance writing data',
    }, chart1()),
    `${OUT}/freelance-writer-5-steps.png`,
  );
  await renderToPng(
    page({
      kicker: 'Real 2026 Numbers',
      title: ['What Freelance', 'Writers Charge'],
      kickerColor: 'emerald',
      accents: ['emerald', 'amber'],
      footer: 'Sources: Peak Freelance, SelfEmployed 2026',
    }, chart2()),
    `${OUT}/freelance-writer-rates.png`,
  );
}

main();
