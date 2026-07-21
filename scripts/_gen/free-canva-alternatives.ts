import { page, renderToPng, rrect, text, pill, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'free-canva-alternatives';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: 7 tools, best-for + price (data: comparison table L219-266 + sections) ──
type Tool = { name: string; tag: string; price: string; key: NeonKey; best?: boolean };
const tools: Tool[] = [
  { name: 'Visme', tag: 'Presentations & data viz', price: 'Free / $12.25', key: 'emerald', best: true },
  { name: 'Pixlr', tag: 'Quick edits + AI bg removal', price: 'Free / $7.99', key: 'sky' },
  { name: 'Inkscape', tag: 'Vector design & logos', price: '100% Free', key: 'violet' },
  { name: 'Figma', tag: 'UI/UX + collaboration', price: 'Free / $12', key: 'amber' },
  { name: 'VistaCreate', tag: 'Marketing graphics', price: 'Free / $10', key: 'rose' },
  { name: 'Photopea', tag: 'Free Photoshop alternative', price: 'Free / $5', key: 'sky' },
  { name: 'GIMP', tag: 'Advanced photo editing', price: '100% Free', key: 'emerald' },
];

function chart1(): string {
  const x = 96, w = 1408, top = 372, rowH = 145, cardH = 122;
  let s = '';
  tools.forEach((t, i) => {
    const y = top + i * rowH;
    s += rrect(x, y, w, cardH, { fill: t.best ? C.cardHi : C.card, stroke: t.best ? NEON[t.key] : C.border, sw: t.best ? 2.5 : 2, rx: 22 });
    s += rrect(x, y, 12, cardH, { fill: NEON[t.key], rx: 6, filter: `url(#glow-${t.key})` });
    s += text(x + 46, y + 56, t.name, { size: 40, weight: 700, fill: C.ink });
    if (t.best) s += pill(x + 330, y + 44, '★ BEST OVERALL', NEON[t.key], { w: 250, h: 44, size: 22 });
    s += text(x + 46, y + 100, t.tag, { size: 29, weight: 500, fill: C.sub });
    s += text(x + w - 40, y + 76, t.price, { size: 38, weight: 700, fill: NEON[t.key], anchor: 'end' });
  });
  return s;
}

// ── Infographic 2: savings vs Canva Pro (data: L148 $14.99/mo, $179.88/yr, save $180/yr) ──
function chart2(): string {
  const x = 96, w = 1408;
  let s = '';
  // two cost blocks
  const bw = (w - 40) / 2;
  s += rrect(x, 400, bw, 300, { fill: C.card, stroke: C.rose, sw: 2.5, rx: 26 });
  s += text(x + bw / 2, 470, 'CANVA PRO', { size: 28, weight: 700, fill: C.rose, letter: 2, anchor: 'middle' });
  s += text(x + bw / 2, 585, '$179.88', { size: 96, weight: 700, fill: C.rose, anchor: 'middle', filter: 'url(#glow-rose)' });
  s += text(x + bw / 2, 645, 'per year · $14.99/mo', { size: 30, weight: 500, fill: C.sub, anchor: 'middle' });
  const x2 = x + bw + 40;
  s += rrect(x2, 400, bw, 300, { fill: C.cardHi, stroke: NEON.emerald, sw: 2.5, rx: 26 });
  s += text(x2 + bw / 2, 470, 'FREE ALTERNATIVES', { size: 28, weight: 700, fill: NEON.emerald, letter: 2, anchor: 'middle' });
  s += text(x2 + bw / 2, 585, '$0', { size: 96, weight: 700, fill: NEON.emerald, anchor: 'middle', filter: 'url(#glow-emerald)' });
  s += text(x2 + bw / 2, 645, 'per year · 7 free tools', { size: 30, weight: 500, fill: C.sub, anchor: 'middle' });
  // savings banner
  s += rrect(x, 760, w, 160, { fill: '#0c2a22', stroke: NEON.emerald, sw: 3, rx: 26 });
  s += text(x + 56, 830, 'YOU SAVE EVERY YEAR', { size: 30, weight: 700, fill: NEON.emerald, letter: 2 });
  s += text(x + 56, 888, '80–90% of Canva’s functionality — for nothing', { size: 30, weight: 500, fill: C.ink });
  s += text(x + w - 56, 872, '$180/yr', { size: 84, weight: 700, fill: NEON.emerald, anchor: 'end', filter: 'url(#glow-emerald)' });
  // "still get" bullets
  const perks = ['No watermarks on exports', 'Commercial use allowed', 'Nothing to install (browser-based)'];
  s += text(x, 1010, 'What you still get for free:', { size: 30, weight: 700, fill: C.ink });
  perks.forEach((p, i) => {
    const y = 1080 + i * 78;
    s += `<circle cx="${x + 20}" cy="${y - 10}" r="11" fill="${NEON.emerald}"/>`;
    s += `<path d="M ${x + 14} ${y - 11} l 5 6 l 9 -12" stroke="#04121f" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += text(x + 48, y, p, { size: 32, weight: 500, fill: C.ink });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: '7 Free Tools · 2026',
      title: ['Free Canva', 'Alternatives'],
      kickerColor: 'emerald',
      accents: ['emerald', 'violet'],
      footer: 'Source: SideStackers free Canva alternatives guide',
    }, chart1()),
    `${OUT}/free-canva-alternatives-tools.png`,
  );
  await renderToPng(
    page({
      kicker: 'The Savings',
      title: ['Skip Canva Pro,', 'Keep $180/Year'],
      kickerColor: 'emerald',
      accents: ['rose', 'emerald'],
      footer: 'Source: Canva Pro published pricing, 2026',
    }, chart2()),
    `${OUT}/free-canva-alternatives-savings.png`,
  );
}

main();
