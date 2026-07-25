import { page, renderToPng, rrect, text, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'side-hustles-for-women';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: the honest income reality (data: intro stats) ──
type Tile = { value: string; per: string; label: string; sub: string; key: NeonKey };
const tiles: Tile[] = [
  { value: '$891', per: 'average / month', label: 'The average side hustler', sub: 'A minority pull the average up', key: 'sky' },
  { value: '$200', per: 'median / month', label: 'What most actually earn', sub: 'The honest anchor — start here', key: 'rose' },
  { value: '1 in 5', per: 'hit $1,000+ quickly', label: 'Everyone else builds over time', sub: 'It compounds with consistency', key: 'amber' },
  { value: '6–12 mo', per: 'to steady income', label: 'Realistic timeline', sub: 'Not overnight — but achievable', key: 'emerald' },
];

function chart1(): string {
  const x = 96, w = 1408;
  const gap = 34, cols = 2, tw = (w - gap) / cols, th = 400, top = 372;
  let s = '';
  tiles.forEach((t, i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const tx = x + col * (tw + gap), ty = top + row * (th + gap);
    s += rrect(tx, ty, tw, th, { fill: C.card, stroke: C.border, sw: 2, rx: 24 });
    s += rrect(tx + 40, ty + 44, 72, 10, { fill: NEON[t.key], rx: 5, filter: `url(#glow-${t.key})` });
    s += text(tx + 40, ty + 178, t.value, { size: 84, weight: 700, fill: NEON[t.key] });
    s += text(tx + 40, ty + 222, t.per, { size: 28, weight: 500, fill: C.sub });
    s += `<line x1="${tx + 40}" y1="${ty + 262}" x2="${tx + tw - 40}" y2="${ty + 262}" stroke="${C.border}" stroke-width="1.5"/>`;
    s += text(tx + 40, ty + 322, t.label, { size: 36, weight: 600, fill: C.ink });
    s += text(tx + 40, ty + 368, t.sub, { size: 27, weight: 500, fill: C.sub });
  });
  // callout strip
  const oy = top + 2 * th + gap + 30;
  s += rrect(x, oy, w, 150, { fill: C.cardHi, stroke: NEON.emerald, sw: 2, rx: 24 });
  s += text(x + 48, oy + 68, '64% of employed adults plan to launch a side hustle in 2026', { size: 34, weight: 700, fill: NEON.emerald });
  s += text(x + 48, oy + 116, 'You don’t need to go viral or quit your job — just the right fit for your skills. (Eneba, 2026)', { size: 28, weight: 500, fill: C.sub });
  return s;
}

// ── Infographic 2: 12 side hustles + earnings (data: the 12-item list) ──
type Hustle = { n: number; name: string; earn: string; key: NeonKey };
const hustles: Hustle[] = [
  { n: 1, name: 'Freelance Writing', earn: '$25–150/hr', key: 'sky' },
  { n: 2, name: 'Virtual Assistance', earn: '$15–40/hr', key: 'emerald' },
  { n: 3, name: 'Graphic Design', earn: '$25–100+/hr', key: 'violet' },
  { n: 4, name: 'UGC Creation', earn: '$50–250/video', key: 'amber' },
  { n: 5, name: 'Online Tutoring', earn: '$20–60/hr', key: 'rose' },
  { n: 6, name: 'Digital Products', earn: '~100% margin', key: 'indigo' },
  { n: 7, name: 'Social Media Mgmt', earn: '$500–2,000+/mo', key: 'sky' },
  { n: 8, name: 'Bookkeeping', earn: '$20–60/hr', key: 'emerald' },
  { n: 9, name: 'Reselling / Flipping', earn: '$100–1,000+/mo', key: 'violet' },
  { n: 10, name: 'Online Coaching', earn: '$50–200+/hr', key: 'amber' },
  { n: 11, name: 'Website Testing', earn: 'spare-moment cash', key: 'rose' },
  { n: 12, name: 'Freelance Services', earn: '$25–150+/hr', key: 'indigo' },
];

function chart2(): string {
  const x = 96, w = 1408, colGap = 32;
  const colW = (w - colGap) / 2;
  const top = 360, rowH = 172, gap = 14, bs = 76;
  let s = '';
  hustles.forEach((h, i) => {
    const col = i < 6 ? 0 : 1;
    const rowIdx = i < 6 ? i : i - 6;
    const cx = x + col * (colW + colGap);
    const y = top + rowIdx * (rowH + gap);
    s += rrect(cx, y, colW, rowH, { fill: C.card, stroke: C.border, sw: 2, rx: 22 });
    s += rrect(cx, y, 10, rowH, { fill: NEON[h.key], rx: 5 });
    const by = y + (rowH - bs) / 2;
    s += rrect(cx + 30, by, bs, bs, { fill: NEON[h.key] + '22', stroke: NEON[h.key], sw: 2, rx: 18 });
    s += text(cx + 30 + bs / 2, by + bs / 2 + 16, String(h.n), { size: 42, weight: 700, fill: NEON[h.key], anchor: 'middle' });
    const nx = cx + 30 + bs + 28;
    s += text(nx, y + rowH / 2 - 6, h.name, { size: 34, weight: 700, fill: C.ink });
    s += text(nx, y + rowH / 2 + 40, h.earn, { size: 28, weight: 500, fill: C.sub });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'Honest Earnings',
      title: ['The Real Side-Hustle', 'Income Picture'],
      kickerColor: 'sky',
      accents: ['sky', 'rose'],
      footer: 'Sources: Vizaca, Eneba 2026',
    }, chart1()),
    `${OUT}/side-hustles-women-income.png`,
  );
  await renderToPng(
    page({
      kicker: '12 Realistic Options',
      title: ['Side Hustles for', 'Women in 2026'],
      kickerColor: 'emerald',
      accents: ['emerald', 'violet'],
      footer: 'Sources: Vizaca, Eneba, SideStackers analysis 2026',
    }, chart2()),
    `${OUT}/side-hustles-women-12.png`,
  );
}

main();
