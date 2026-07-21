/**
 * Shared renderer + house-style helpers for the dark-neon blog infographics.
 *
 * Rate/guide posts on the blog each embed two square 1600x1600 infographics at
 * public/images/blog/<slug>/*.png, hand-built as SVG and rendered to real PNG
 * with the repo's `sharp` dependency (crisp + data-accurate, unlike the older
 * AI-generated 640x640 JPEGs-saved-as-.png).
 *
 * House style: dark navy vignette (#070e1b / #0b1526), neon glow accents
 * (sky / emerald / indigo / rose / amber / violet), bar charts, comparison
 * cards, scorecards, matrices and step flows. Text set in Ubuntu (installed;
 * librsvg renders it) with a mono face for tabular numbers.
 *
 * CRITICAL: every glow filter carries color-interpolation-filters="sRGB".
 * librsvg's default (linearRGB) turns feGaussianBlur tails into bright
 * rectangular plateaus with hard edges on dark backgrounds.
 *
 * Usage (per-post generator, run with tsx):
 *   import { page, renderToPng, ... } from '../render-svg';
 *   await renderToPng(page({...}, content), 'public/images/blog/<slug>/foo.png');
 */
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

export const SIZE = 1600;
export const PAD = 96;

/** House palette. */
export const C = {
  bg0: '#070e1b',
  bg1: '#0b1526',
  card: '#0f1c30',
  cardHi: '#12243d',
  border: '#22375a',
  ink: '#eaf1fb',
  sub: '#9fb2cd',
  faint: '#64769268',
  sky: '#38bdf8',
  emerald: '#34d399',
  indigo: '#818cf8',
  rose: '#fb7185',
  amber: '#fbbf24',
  violet: '#a78bfa',
} as const;

export type NeonKey = 'sky' | 'emerald' | 'indigo' | 'rose' | 'amber' | 'violet';
export const NEON: Record<NeonKey, string> = {
  sky: C.sky, emerald: C.emerald, indigo: C.indigo,
  rose: C.rose, amber: C.amber, violet: C.violet,
};

export const FONT = 'Ubuntu, DejaVu Sans, sans-serif';
export const MONO = 'Ubuntu Mono, DejaVu Sans Mono, monospace';

/** Escape text for XML/SVG. */
export function esc(s: string | number): string {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

interface TextOpts {
  size?: number; weight?: number; fill?: string; anchor?: 'start' | 'middle' | 'end';
  family?: string; opacity?: number; letter?: number; baseline?: string;
}
/** A <text> element. `str` is auto-escaped. */
export function text(x: number, y: number, str: string | number, o: TextOpts = {}): string {
  const {
    size = 34, weight = 400, fill = C.ink, anchor = 'start',
    family = FONT, opacity = 1, letter, baseline,
  } = o;
  const attrs = [
    `x="${x}"`, `y="${y}"`, `font-family="${family}"`, `font-size="${size}"`,
    `font-weight="${weight}"`, `fill="${fill}"`, `text-anchor="${anchor}"`,
    opacity !== 1 ? `opacity="${opacity}"` : '',
    letter != null ? `letter-spacing="${letter}"` : '',
    baseline ? `dominant-baseline="${baseline}"` : '',
  ].filter(Boolean).join(' ');
  return `<text ${attrs}>${esc(str)}</text>`;
}

interface RectOpts {
  fill?: string; stroke?: string; sw?: number; rx?: number; opacity?: number; filter?: string;
}
/** A rounded rect. */
export function rrect(x: number, y: number, w: number, h: number, o: RectOpts = {}): string {
  const { fill = C.card, stroke, sw = 2, rx = 24, opacity = 1, filter } = o;
  const attrs = [
    `x="${x}"`, `y="${y}"`, `width="${w}"`, `height="${h}"`, `rx="${rx}"`,
    `fill="${fill}"`, stroke ? `stroke="${stroke}"` : '', stroke ? `stroke-width="${sw}"` : '',
    opacity !== 1 ? `opacity="${opacity}"` : '', filter ? `filter="${filter}"` : '',
  ].filter(Boolean).join(' ');
  return `<rect ${attrs}/>`;
}

/** A small pill/badge with centered label. */
export function pill(cx: number, cy: number, label: string, color: string, o: { w?: number; h?: number; size?: number } = {}): string {
  const { w = label.length * 15 + 44, h = 48, size = 26 } = o;
  return rrect(cx - w / 2, cy - h / 2, w, h, { fill: color + '22', stroke: color, sw: 1.5, rx: h / 2 })
    + text(cx, cy + size * 0.35, label, { size, weight: 600, fill: color, anchor: 'middle' });
}

/** SVG <defs> shared across every infographic: vignette gradient + sRGB glow filters. */
export function defs(): string {
  const glows = (Object.entries(NEON) as [NeonKey, string][])
    .map(([k, col]) => `
      <filter id="glow-${k}" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB">
        <feGaussianBlur stdDeviation="18" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>`).join('');
  return `
  <defs>
    <radialGradient id="vig" cx="50%" cy="34%" r="85%">
      <stop offset="0%" stop-color="${C.bg1}"/>
      <stop offset="100%" stop-color="${C.bg0}"/>
    </radialGradient>
    <linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
    ${glows}
  </defs>`;
}

/** A soft neon glow blob (decorative). */
export function glowBlob(cx: number, cy: number, r: number, key: NeonKey, opacity = 0.16): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${NEON[key]}" opacity="${opacity}" filter="url(#glow-${key})"/>`;
}

interface PageOpts {
  kicker: string;          // small colored eyebrow
  title: string[];         // title lines (manual wrap)
  kickerColor?: NeonKey;
  footer?: string;         // bottom-left brand/source line
  accents?: NeonKey[];     // decorative corner glow blobs
}
/**
 * Wrap content in a full 1600x1600 document with the house background,
 * eyebrow + title block, and a footer brand line. `content` is raw SVG placed
 * beneath the title (title block occupies roughly the top ~PAD..300 region).
 */
export function page(o: PageOpts, content: string): string {
  const { kicker, title, kickerColor = 'sky', footer = 'SideStackers · 2026', accents = ['sky', 'indigo'] } = o;
  const kc = NEON[kickerColor];
  const blobs = [
    glowBlob(1500, 120, 150, accents[0] ?? 'sky', 0.14),
    glowBlob(120, 1480, 170, accents[1] ?? 'indigo', 0.12),
  ].join('');
  const titleLines = title.map((line, i) =>
    text(PAD, 210 + i * 78, line, { size: 66, weight: 700, fill: C.ink })).join('');
  const titleBottom = 210 + (title.length - 1) * 78; // baseline of last title line
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}">
  ${defs()}
  <rect width="${SIZE}" height="${SIZE}" fill="url(#vig)"/>
  ${blobs}
  <rect x="${PAD}" y="120" width="8" height="46" rx="4" fill="${kc}" filter="url(#glow-${kickerColor})"/>
  ${text(PAD + 28, 156, kicker.toUpperCase(), { size: 30, weight: 700, fill: kc, letter: 3 })}
  ${titleLines}
  ${content}
  <line x1="${PAD}" y1="${SIZE - 96}" x2="${SIZE - PAD}" y2="${SIZE - 96}" stroke="${C.border}" stroke-width="1.5"/>
  ${text(PAD, SIZE - 54, footer, { size: 26, weight: 600, fill: C.sub })}
  ${text(SIZE - PAD, SIZE - 54, 'sidestackers.com', { size: 26, weight: 600, fill: C.sub, anchor: 'end' })}
  <!-- titleBottom=${titleBottom} -->
</svg>`;
}

/** Horizontal bar (value already normalized to pixel width). */
export function hbar(x: number, y: number, w: number, h: number, key: NeonKey, o: { track?: number } = {}): string {
  const { track } = o;
  const trackRect = track ? rrect(x, y, track, h, { fill: '#ffffff', opacity: 0.06, rx: h / 2 }) : '';
  return trackRect
    + rrect(x, y, Math.max(w, h), h, { fill: NEON[key], rx: h / 2, filter: `url(#glow-${key})` });
}

/** Render an SVG string to a palette PNG using the house sharp settings. */
export async function renderToPng(svg: string, outPath: string): Promise<void> {
  const abs = path.resolve(outPath);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  await sharp(Buffer.from(svg))
    .png({ compressionLevel: 9, palette: true, colors: 256, dither: 1.0, effort: 10 })
    .toFile(abs);
  const { size } = fs.statSync(abs);
  const meta = await sharp(abs).metadata();
  console.log(`  wrote ${outPath}  ${meta.width}x${meta.height}  ${(size / 1024).toFixed(0)}KB`);
}
