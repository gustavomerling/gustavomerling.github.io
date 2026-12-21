/** Facial features: brows, eyes, nose, mouth, beard, age lines, extras and glasses. */

import { mix, shade } from './color';
import type { HeadBox } from './headBox';
import type { Expression, Person } from './person';
import { ellipse, pixel, rect, type Ctx } from './pixel';

interface FaceLayout {
  eyeY: number;
  eyeH: number;
  eyeW: number;
  leftX: number;
  rightX: number;
  browY: number;
  noseY: number;
  mouthY: number;
  mouthX: number;
  mouthW: number;
}

export function faceLayout(b: HeadBox): FaceLayout {
  const eyeW = b.u1(5);
  const mouthW = b.u1(6);
  return {
    eyeY: b.cy - b.h(0.16),
    eyeH: b.u1(3),
    eyeW,
    leftX: b.cx - b.u(8),
    rightX: b.cx + b.u(3),
    browY: b.cy - b.h(0.37),
    noseY: b.cy + b.h(0.06),
    mouthY: b.cy + b.h(0.52),
    mouthX: b.cx - Math.floor(mouthW / 2),
    mouthW,
  };
}

export function drawBeard(ctx: Ctx, p: Person, b: HeadBox, l: FaceLayout): void {
  if (p.beard === 'none') return;
  const beard = shade(p.hair, -0.08);
  if (p.beard === 'stubble') {
    const dot = mix(p.skin, p.hair, 0.4);
    const ry = b.h(0.48);
    const rx = b.fw - 1;
    const cy = b.cy + b.h(0.55);
    for (let y = -ry; y <= ry; y++) {
      for (let x = -rx; x <= rx; x++) {
        if ((x * x) / (rx * rx) + (y * y) / (ry * ry) > 1) continue;
        if (cy + y < l.noseY + b.u1(4)) continue;
        if ((x + y) % 2 === 0) pixel(ctx, b.cx + x, cy + y, dot);
      }
    }
    return;
  }
  if (p.beard === 'full') {
    ellipse(ctx, b.cx, b.cy + b.h(0.58), b.fw - 1, b.h(0.52), beard);
    const sw = b.u1(3);
    rect(ctx, b.cx - b.fw + 1, b.cy - b.h(0.1), sw, b.h(0.6), beard);
    rect(ctx, b.cx + b.fw - sw, b.cy - b.h(0.1), sw, b.h(0.6), beard);
    // Skin around the mouth so the lips stay readable.
    rect(ctx, l.mouthX - 1, l.mouthY - b.u1(1), l.mouthW + 2, b.u1(3), shade(p.skin, -0.12));
  }
  if (p.beard === 'goatee') {
    rect(ctx, b.cx - b.u(3), l.mouthY + b.u1(2), b.u1(6), b.u1(4), beard);
  }
  // Mustache for full, goatee and mustache.
  rect(ctx, l.mouthX - 1, l.mouthY - b.u1(2), l.mouthW + 2, b.u1(2), beard);
}

function drawBrows(ctx: Ctx, p: Person, b: HeadBox, l: FaceLayout, expr: Expression): void {
  const brow = shade(p.brow, -0.12);
  const bh = b.k >= 0.8 ? 2 : 1;
  const w = l.eyeW;
  const half = Math.max(1, Math.floor(w / 2));
  // inner/outer y offsets per expression
  let inner = 0;
  let outer = 0;
  if (expr === 'serious') inner = 1;
  if (expr === 'sad') inner = -1;
  if (expr === 'open') {
    inner = -1;
    outer = -1;
  }
  // Left brow: outer half on the left, inner half on the right.
  rect(ctx, l.leftX, l.browY + outer, half, bh, brow);
  rect(ctx, l.leftX + half, l.browY + inner, w - half, bh, brow);
  // Right brow (smirk raises it).
  const lift = expr === 'smirk' ? -1 : 0;
  rect(ctx, l.rightX, l.browY + inner + lift, w - half, bh, brow);
  rect(ctx, l.rightX + w - half, l.browY + outer + lift, half, bh, brow);
}

function drawEyes(ctx: Ctx, p: Person, b: HeadBox, l: FaceLayout, expr: Expression): void {
  const squint = (expr === 'grin' || expr === 'smile') && b.k >= 0.8 ? 1 : 0;
  const eh = Math.max(1, l.eyeH - squint + (expr === 'open' ? 1 : 0));
  const pupil = b.u1(2);
  if (b.k < 0.5) {
    pixel(ctx, l.leftX + Math.floor(l.eyeW / 2), l.eyeY, '#1f1a16');
    pixel(ctx, l.rightX + Math.floor(l.eyeW / 2), l.eyeY, '#1f1a16');
    return;
  }
  for (const x of [l.leftX, l.rightX]) {
    rect(ctx, x, l.eyeY, l.eyeW, eh, '#f6f2ea');
    const px = x + Math.floor((l.eyeW - pupil) / 2) + (x === l.leftX ? 1 : 0);
    rect(ctx, px, l.eyeY + Math.max(0, eh - pupil), pupil, Math.min(pupil, eh), p.eye);
    if (b.k >= 0.9) rect(ctx, x, l.eyeY - 1, l.eyeW, 1, shade(p.skin, -0.3));
  }
}

function drawNose(ctx: Ctx, p: Person, b: HeadBox, l: FaceLayout): void {
  const nose = shade(p.skin, -0.18);
  rect(ctx, b.cx, l.noseY, b.u1(2), b.u1(4), nose);
  if (b.k >= 0.8) {
    rect(ctx, b.cx - 1, l.noseY + b.u1(4) - 1, b.u1(4), 1, shade(p.skin, -0.25));
  }
}

function drawMouth(ctx: Ctx, p: Person, b: HeadBox, l: FaceLayout, expr: Expression): void {
  const lip = shade(p.skin, -0.4);
  const x = l.mouthX;
  const y = l.mouthY;
  const w = l.mouthW;
  switch (expr) {
    case 'smile':
      rect(ctx, x, y + 1, w, 1, lip);
      pixel(ctx, x - 1, y, lip);
      pixel(ctx, x + w, y, lip);
      break;
    case 'grin':
      rect(ctx, x - 1, y, w + 2, b.u1(3), '#5a2a2a');
      rect(ctx, x, y, w, 1, '#f4f0e6');
      pixel(ctx, x - 1, y - 1, lip);
      pixel(ctx, x + w, y - 1, lip);
      break;
    case 'serious':
      rect(ctx, x + 1, y, Math.max(1, w - 2), 1, shade(lip, -0.15));
      break;
    case 'smirk':
      rect(ctx, x, y, w, 1, lip);
      pixel(ctx, x + w, y - 1, lip);
      break;
    case 'open':
      rect(ctx, x + 1, y - 1, Math.max(1, w - 2), b.u1(3), '#5a2a2a');
      break;
    case 'sad':
      rect(ctx, x, y, w, 1, lip);
      pixel(ctx, x - 1, y + 1, lip);
      pixel(ctx, x + w, y + 1, lip);
      break;
    default:
      rect(ctx, x, y, w, 1, lip);
  }
}

function drawAgeLines(ctx: Ctx, p: Person, b: HeadBox, l: FaceLayout): void {
  if (b.k < 0.7 || p.age === 'young') return;
  const line = shade(p.skin, -0.16);
  // Under-eye bags.
  rect(ctx, l.leftX, l.eyeY + l.eyeH, l.eyeW, 1, line);
  rect(ctx, l.rightX, l.eyeY + l.eyeH, l.eyeW, 1, line);
  if (p.age !== 'old') return;
  // Smile lines from the nose to the mouth corners.
  for (let i = 0; i < 3; i++) {
    pixel(ctx, l.mouthX - 2 - (i === 0 ? 1 : 0), l.noseY + b.u(3) + i, line);
    pixel(ctx, l.mouthX + l.mouthW + 1 + (i === 0 ? 1 : 0), l.noseY + b.u(3) + i, line);
  }
  // Crow's feet.
  pixel(ctx, l.leftX - 2, l.eyeY, line);
  pixel(ctx, l.leftX - 2, l.eyeY + 2, line);
  pixel(ctx, l.rightX + l.eyeW + 1, l.eyeY, line);
  pixel(ctx, l.rightX + l.eyeW + 1, l.eyeY + 2, line);
  // Forehead line.
  rect(ctx, b.cx - b.u(4), b.cy - b.h(0.5), b.u1(8), 1, line);
}

function drawExtras(ctx: Ctx, p: Person, b: HeadBox, l: FaceLayout): void {
  if (b.k < 0.6) return;
  const cheekY = l.eyeY + l.eyeH + b.u1(2);
  if (p.blush) {
    const blush = mix(p.skin, '#e06a6a', 0.3);
    rect(ctx, l.leftX - 1, cheekY, b.u1(4), b.u1(2), blush);
    rect(ctx, l.rightX + l.eyeW - b.u1(4) + 1, cheekY, b.u1(4), b.u1(2), blush);
  }
  if (p.freckles) {
    const dot = shade(p.skin, -0.25);
    for (const [dx, dy] of [
      [0, 0],
      [2, 1],
      [4, 0],
      [1, 2],
    ]) {
      pixel(ctx, l.leftX + dx, cheekY + dy, dot);
      pixel(ctx, l.rightX + dx, cheekY + dy, dot);
    }
  }
  if (p.mole) pixel(ctx, b.cx + b.u(6), l.mouthY - b.u(2), shade(p.skin, -0.45));
}

function lensFrame(ctx: Ctx, x: number, y: number, w: number, h: number, color: string, rounded: boolean): void {
  const c = rounded ? 1 : 0;
  rect(ctx, x + c, y, w - c * 2, 1, color);
  rect(ctx, x + c, y + h - 1, w - c * 2, 1, color);
  rect(ctx, x, y + c, 1, h - c * 2, color);
  rect(ctx, x + w - 1, y + c, 1, h - c * 2, color);
}

function drawGlasses(ctx: Ctx, p: Person, b: HeadBox, l: FaceLayout): void {
  const g = p.glasses;
  if (!g) return;
  if (b.k < 0.5) {
    rect(ctx, l.leftX - 1, l.eyeY, l.rightX + l.eyeW - l.leftX + 2, 1, g.sun ? '#1f2328' : g.frame);
    return;
  }
  const pad = Math.max(1, b.u(2));
  const lw = l.eyeW + pad * 2;
  const lh = l.eyeH + pad * 2;
  const ly = l.eyeY - pad;
  const frame = g.shape === 'thin' ? shade(g.frame, 0.25) : g.frame;
  for (const ex of [l.leftX, l.rightX]) {
    const lx = ex - pad;
    if (g.sun) {
      rect(ctx, lx, ly, lw, lh, '#1f2328');
      pixel(ctx, lx + 1, ly + 1, '#6a7480');
    }
    lensFrame(ctx, lx, ly, lw, lh, frame, g.shape !== 'square');
  }
  // Bridge and temples.
  rect(ctx, l.leftX + l.eyeW + pad, l.eyeY, l.rightX - l.leftX - l.eyeW - pad * 2, 1, frame);
  rect(ctx, b.cx - b.fw, l.eyeY - 1, l.leftX - pad - (b.cx - b.fw), 1, frame);
  rect(ctx, l.rightX + l.eyeW + pad, l.eyeY - 1, b.cx + b.fw - (l.rightX + l.eyeW + pad) + 1, 1, frame);
}

/** Everything on the face, in drawing order. */
export function drawFeatures(ctx: Ctx, p: Person, b: HeadBox, expr: Expression): void {
  const l = faceLayout(b);
  drawExtras(ctx, p, b, l);
  drawAgeLines(ctx, p, b, l);
  drawBeard(ctx, p, b, l);
  drawBrows(ctx, p, b, l, expr);
  drawEyes(ctx, p, b, l, expr);
  drawNose(ctx, p, b, l);
  drawMouth(ctx, p, b, l, expr);
  drawGlasses(ctx, p, b, l);
}
