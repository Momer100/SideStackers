import { page, renderToPng, rrect, text, C, NEON, NeonKey } from '../render-svg';

const SLUG = 'cold-email-subject-lines';
const OUT = `public/images/blog/${SLUG}`;

// ── Infographic 1: what the 2026 data says (data: data section) ──
type Tile = { value: string; label: string; key: NeonKey };
const tiles: Tile[] = [
  { value: '64%', label: 'decide to open on the subject line alone', key: 'sky' },
  { value: '46% vs 35%', label: 'open rate — personalized vs generic', key: 'emerald' },
  { value: '+57%', label: 'more opens with a number in the line', key: 'amber' },
  { value: '49.1%', label: 'open rate at 21–40 characters', key: 'violet' },
  { value: '+21%', label: 'lowercase beats Title Case', key: 'rose' },
  { value: '68%', label: 'of emails are first opened on mobile', key: 'indigo' },
];

function chart1(): string {
  const x = 96, w = 1408;
  const gap = 30, cols = 2, tw = (w - gap) / cols, th = 300, top = 360;
  let s = '';
  tiles.forEach((t, i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const tx = x + col * (tw + gap), ty = top + row * (th + gap);
    s += rrect(tx, ty, tw, th, { fill: C.card, stroke: C.border, sw: 2, rx: 24 });
    s += rrect(tx + 36, ty + 40, 64, 9, { fill: NEON[t.key], rx: 5, filter: `url(#glow-${t.key})` });
    s += text(tx + 36, ty + 176, t.value, { size: 88, weight: 700, fill: NEON[t.key] });
    s += text(tx + 36, ty + 240, t.label, { size: 30, weight: 500, fill: C.ink });
  });
  return s;
}

// ── Infographic 2: mistakes that kill opens (data: mistakes section) ──
type Miss = { name: string; penalty: string; note: string };
const misses: Miss[] = [
  { name: 'ALL CAPS', penalty: '−73%', note: 'opens — and triggers spam filters' },
  { name: 'Title Case everything', penalty: '−21%', note: 'vs all-lowercase across 12M emails' },
  { name: 'Misleading “RE:” / “FWD:”', penalty: 'deliverability killer', note: 'instant trust destroyer' },
  { name: 'Spam words (free, guarantee)', penalty: '3.43% bounce', note: 'vs 1.53% normally' },
  { name: 'First-name-only', penalty: 'no lift', note: 'go deeper — cite a real detail' },
  { name: '11+ word subjects', penalty: '14% opens', note: 'vs 28% for 1–5 words' },
];

function chart2(): string {
  const x = 96, w = 1408;
  const top = 372, rowH = 168, gap = 14;
  const px = x + 720;
  let s = '';
  misses.forEach((m, i) => {
    const y = top + i * (rowH + gap);
    const cy = y + rowH / 2;
    s += rrect(x, y, w, rowH, { fill: C.card, stroke: C.border, sw: 2, rx: 22 });
    s += rrect(x, y, 12, rowH, { fill: NEON.rose, rx: 6 });
    // red X marker
    s += `<circle cx="${x + 60}" cy="${cy}" r="26" fill="${NEON.rose}22" stroke="${NEON.rose}" stroke-width="2"/>`;
    s += text(x + 60, cy + 12, '✕', { size: 32, weight: 700, fill: NEON.rose, anchor: 'middle' });
    s += text(x + 116, cy - 8, m.name, { size: 36, weight: 700, fill: C.ink });
    s += text(x + 116, cy + 34, m.note, { size: 26, weight: 500, fill: C.sub });
    s += text(px + 560, cy + 14, m.penalty, { size: 44, weight: 700, fill: NEON.rose, anchor: 'end' });
  });
  return s;
}

async function main() {
  await renderToPng(
    page({
      kicker: 'Real 2026 Data',
      title: ['What Actually Gets', 'Cold Emails Opened'],
      kickerColor: 'emerald',
      accents: ['emerald', 'sky'],
      footer: 'Sources: Lemlist, Cleverly, Snov.io, 2026 open-rate studies',
    }, chart1()),
    `${OUT}/subject-lines-data.png`,
  );
  await renderToPng(
    page({
      kicker: 'Avoid These',
      title: ['Mistakes That Kill', 'Your Open Rate'],
      kickerColor: 'rose',
      accents: ['rose', 'amber'],
      footer: 'Sources: 2026 cold-email open-rate benchmarks',
    }, chart2()),
    `${OUT}/subject-lines-mistakes.png`,
  );
}

main();
