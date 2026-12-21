/** Low-resolution pixel drawing helpers (no anti-aliasing). */

import type { Rng } from './rng';

export type Ctx = CanvasRenderingContext2D;

export function makeCanvas(w: number, h: number): { canvas: HTMLCanvasElement; ctx: Ctx } {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.imageSmoothingEnabled = false;
  return { canvas, ctx };
}

export function rect(ctx: Ctx, x: number, y: number, w: number, h: number, color: string): void {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

export function pixel(ctx: Ctx, x: number, y: number, color: string): void {
  rect(ctx, x, y, 1, 1, color);
}

export function ellipse(ctx: Ctx, cx: number, cy: number, rx: number, ry: number, color: string): void {
  if (rx < 1 || ry < 1) return;
  ctx.fillStyle = color;
  const x0 = Math.round(cx);
  const y0 = Math.round(cy);
  for (let y = -ry; y <= ry; y++) {
    const t = 1 - (y * y) / (ry * ry);
    if (t <= 0) continue;
    const half = Math.floor(rx * Math.sqrt(t));
    ctx.fillRect(x0 - half, y0 + y, half * 2 + 1, 1);
  }
}

/** Rectangle with rounded corners. */
export function rrect(ctx: Ctx, x: number, y: number, w: number, h: number, r: number, color: string): void {
  const x0 = Math.round(x);
  const y0 = Math.round(y);
  const ww = Math.round(w);
  const hh = Math.round(h);
  const rad = Math.min(r, Math.floor(ww / 2), Math.floor(hh / 2));
  ctx.fillStyle = color;
  for (let row = 0; row < hh; row++) {
    let inset = 0;
    if (rad > 0 && row < rad) {
      const dy = rad - row - 0.5;
      inset = Math.round(rad - Math.sqrt(Math.max(0, rad * rad - dy * dy)));
    } else if (rad > 0 && row >= hh - rad) {
      const dy = row - (hh - rad) + 0.5;
      inset = Math.round(rad - Math.sqrt(Math.max(0, rad * rad - dy * dy)));
    }
    ctx.fillRect(x0 + inset, y0 + row, ww - inset * 2, 1);
  }
}

export function outline(ctx: Ctx, x: number, y: number, w: number, h: number, color: string): void {
  rect(ctx, x, y, w, 1, color);
  rect(ctx, x, y + h - 1, w, 1, color);
  rect(ctx, x, y, 1, h, color);
  rect(ctx, x + w - 1, y, 1, h, color);
}

function eachPixel(ctx: Ctx, w: number, h: number, fn: (r: number, g: number, b: number) => [number, number, number]): void {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] === 0) continue;
    const [r, g, b] = fn(d[i], d[i + 1], d[i + 2]);
    d[i] = r;
    d[i + 1] = g;
    d[i + 2] = b;
  }
  ctx.putImageData(img, 0, 0);
}

export type Tone = 'color' | 'sepia' | 'bw';

/** Film finish applied to the whole image. strength 0..1 blends with the original color. */
export function applyTone(ctx: Ctx, w: number, h: number, tone: Tone, strength = 1): void {
  if (tone === 'color' || strength <= 0) return;
  const k = Math.min(1, strength);
  eachPixel(ctx, w, h, (r, g, b) => {
    let tr: number;
    let tg: number;
    let tb: number;
    if (tone === 'bw') {
      const l = 0.299 * r + 0.587 * g + 0.114 * b;
      tr = l;
      tg = l;
      tb = l;
    } else {
      tr = 0.393 * r + 0.769 * g + 0.189 * b;
      tg = 0.349 * r + 0.686 * g + 0.168 * b;
      tb = 0.272 * r + 0.534 * g + 0.131 * b;
    }
    return [r + (tr - r) * k, g + (tg - g) * k, b + (tb - b) * k];
  });
}

/** Faded print: lifts the blacks and pushes a color cast (rgb 0..255). */
export function fade(ctx: Ctx, w: number, h: number, lift: number, tint: [number, number, number], tintAmount: number): void {
  const keep = 1 - lift / 255;
  eachPixel(ctx, w, h, (r, g, b) => [
    lift + r * keep + (tint[0] - 128) * tintAmount,
    lift + g * keep + (tint[1] - 128) * tintAmount,
    lift + b * keep + (tint[2] - 128) * tintAmount,
  ]);
}

/** Multiply every channel (night, dusk). */
export function tint(ctx: Ctx, w: number, h: number, mul: [number, number, number]): void {
  eachPixel(ctx, w, h, (r, g, b) => [r * mul[0], g * mul[1], b * mul[2]]);
}

/** Random brightness noise. amount is the max change per channel. */
export function grain(ctx: Ctx, w: number, h: number, rng: Rng, amount: number): void {
  eachPixel(ctx, w, h, (r, g, b) => {
    const n = (rng() * 2 - 1) * amount;
    return [r + n, g + n, b + n];
  });
}

/** Darken the image toward the corners. */
export function vignette(ctx: Ctx, w: number, h: number, strength: number): void {
  const cx = w / 2;
  const cy = h / 2;
  const max = Math.hypot(cx, cy);
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dist = Math.hypot(x - cx, y - cy) / max;
      const k = 1 - strength * dist * dist;
      const i = (y * w + x) * 4;
      d[i] *= k;
      d[i + 1] *= k;
      d[i + 2] *= k;
    }
  }
  ctx.putImageData(img, 0, 0);
}
