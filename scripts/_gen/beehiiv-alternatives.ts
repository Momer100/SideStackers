import { page, renderToPng, rrect, text, pill, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'beehiiv-alternatives';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: monthly cost at ~5,000 subscribers (data: comparison table L42-47) ──
type Bar = { name: string; price: number; label: string; note: string; key: NeonKey; variable?: boolean };
const bars: Bar[] = [
  { name: 'Substack', price: 0, label: '$0', note: '+ 10% of revenue', key: 'amber', variable: true },
  { name: 'Buttondown', price: 9, label: '$9/mo', note: '0% revenue share', key: 'sky' },
  { name: 'MailerLite', price: 18, label: '$18/mo', note: '0% revenue share', key: 'sky' },
  { name: 'Ghost', price: 31, label: '$31/mo', note: 'managed · 0%', key: 'sky' },
  { name: 'ConvertKit', price: 41, label: '$41/mo', note: '0% revenue share', key: 'sky' },
  { name: 'Beehiiv', price: 49, label: '$49/mo', note: 'Grow · 0% + ad network', key: 'emerald' },
];

function chart1(): string {
  const nameX = 96, barX = 470, barMaxW = 720, scaleMax = 55, barH = 74, top = 430, rowH = 152;
  let s = '';
  bars.forEach((b, i) => {
    const y = top + i * rowH;
    s += text(nameX, y + 4, b.name, { size: 40, weight: 700, fill: b.key === 'emerald' ? NEON.emerald : C.ink });
    s += text(nameX, y + 46, b.note, { size: 25, weight: 500, fill: C.sub });
    const w = b.variable ? 26 : (b.price / scaleMax) * barMaxW;
    s += rrect(barX, y - 40, barMaxW, barH, { fill: '#ffffff', opacity: 0.05, rx: 16 });
    s += rrect(barX, y - 40, Math.max(w, 26), barH, { fill: NEON[b.key], rx: 16, filter: `url(#glow-${b.key})` });
    s += text(barX + Math.max(w, 26) + 22, y + 6, b.label, { size: 38, weight: 700, fill: NEON[b.key] });
  });
  return s;
}

// ── Infographic 2: best-for matrix (data: L73-77, table bestFor L42-47) ──
type Cell = { name: string; tagline: string; free: string; price: string; key: NeonKey };
const cells: Cell[] = [
  { name: 'Beehiiv', tagline: 'Growth + monetization', free: 'Free 2,500 subs', price: '$49/mo', key: 'emerald' },
  { name: 'Substack', tagline: 'Simple publishing', free: 'Free unlimited', price: '$0 +10%', key: 'sky' },
  { name: 'ConvertKit', tagline: 'Courses + automation', free: 'Free 1,000 subs', price: '$41/mo', key: 'violet' },
  { name: 'Ghost', tagline: 'Full publishing + SEO', free: 'Trial only', price: '$31/mo', key: 'amber' },
  { name: 'MailerLite', tagline: 'Budget newsletters', free: 'Free 1,000 subs', price: '$18/mo', key: 'rose' },
  { name: 'Buttondown', tagline: 'Developer-friendly', free: 'Free 100 subs', price: '$9/mo', key: 'sky' },
];

function chart2(): string {
  const x0 = 96, gap = 30, cols = 3, cw = (1408 - (cols - 1) * gap) / cols, cy = 380, ch = 470, rgap = 40;
  let s = '';
  cells.forEach((c, i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const x = x0 + col * (cw + gap), y = cy + row * (ch + rgap);
    s += rrect(x, y, cw, ch, { fill: C.card, stroke: C.border, sw: 2, rx: 24 });
    s += rrect(x, y, cw, 10, { fill: NEON[c.key], rx: 5, filter: `url(#glow-${c.key})` });
    s += text(x + 30, y + 76, c.name, { size: 38, weight: 700, fill: C.ink });
    s += text(x + 30, y + 130, 'BEST FOR', { size: 21, weight: 700, fill: NEON[c.key], letter: 2 });
    s += text(x + 30, y + 178, c.tagline, { size: 29, weight: 600, fill: C.ink });
    s += `<line x1="${x + 30}" y1="${y + 224}" x2="${x + cw - 30}" y2="${y + 224}" stroke="${C.border}" stroke-width="1.5"/>`;
    s += text(x + 30, y + 288, c.free, { size: 27, weight: 500, fill: C.sub });
    s += text(x + 30, y + 350, c.price, { size: 40, weight: 700, fill: NEON[c.key] });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: '7 Alternatives Compared',
      title: ['Beehiiv Alternatives:', 'Cost at 5,000 Subs'],
      kickerColor: 'emerald',
      accents: ['emerald', 'sky'],
      footer: 'Source: platform pricing pages, 2026',
    }, chart1()),
    `${OUT}/beehiiv-alternatives-pricing.png`,
  );
  await renderToPng(
    page({
      kicker: 'Which One Fits You?',
      title: ['Best Newsletter', 'Tool by Goal'],
      kickerColor: 'sky',
      accents: ['sky', 'violet'],
      footer: 'Source: SideStackers Beehiiv alternatives guide',
    }, chart2()),
    `${OUT}/beehiiv-alternatives-best-for.png`,
  );
}

main();
