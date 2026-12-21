/** Head and shoulders of a person: the avatar and the close-up people in photos. */

import { shade } from './color';
import { drawHairBack } from './hair';
import { drawHead } from './head';
import { headBox, type HeadBox } from './headBox';
import type { Expression, Person } from './person';
import { ellipse, rect, type Ctx } from './pixel';

/** Downward V starting at y top (never above it). */
function vShape(ctx: Ctx, cx: number, top: number, depth: number, halfTop: number, color: string): void {
  for (let i = 0; i < depth; i++) {
    const half = Math.round(halfTop * (1 - i / depth));
    rect(ctx, cx - half, top + i, half * 2 + 1, 1, color);
  }
}

/** Lower half of an ellipse: a U-shaped neckline hanging from y top. */
function uShape(ctx: Ctx, cx: number, top: number, rx: number, ry: number, color: string): void {
  for (let i = 0; i < ry; i++) {
    const t = 1 - (i * i) / (ry * ry);
    const half = Math.round(rx * Math.sqrt(Math.max(0, t)));
    rect(ctx, cx - half, top + i, half * 2 + 1, 1, color);
  }
}

interface Fit {
  /** Top of the shoulders at the center: every neckline starts here. */
  shoulderTop: number;
  neckHalf: number;
  bottom: number;
}

function drawNeckline(ctx: Ctx, p: Person, b: HeadBox, f: Fit): void {
  const c = p.topColor;
  const dark = shade(c, -0.25);
  const skin = shade(p.skin, -0.12);
  const cx = b.cx;
  const top = f.shoulderTop;
  const n = f.neckHalf;
  switch (p.top) {
    case 'tee':
      uShape(ctx, cx, top, n + 1, b.u1(4) + 1, dark);
      uShape(ctx, cx, top, n, b.u1(4), skin);
      break;
    case 'vneck':
      vShape(ctx, cx, top, b.u1(9) + 1, n + 1, dark);
      vShape(ctx, cx, top, b.u1(9), n, skin);
      break;
    case 'collar': {
      uShape(ctx, cx, top, n, b.u1(3), skin);
      const col = shade(p.topAccent, 0.35);
      vShape(ctx, cx - n, top - 1, b.u1(5), b.u1(3), col);
      vShape(ctx, cx + n, top - 1, b.u1(5), b.u1(3), col);
      for (let y = top + b.u1(6); y < f.bottom; y += b.u1(5)) rect(ctx, cx, y, 1, 1, dark);
      break;
    }
    case 'hoodie':
      uShape(ctx, cx, top, n, b.u1(3), skin);
      rect(ctx, cx - b.u1(3), top + b.u1(3), 1, b.u1(7), p.topAccent);
      rect(ctx, cx + b.u1(3), top + b.u1(3), 1, b.u1(7), p.topAccent);
      break;
    case 'jacket': {
      const depth = Math.max(2, f.bottom - top);
      vShape(ctx, cx, top, depth, n + b.u1(4), p.topAccent);
      for (let i = 0; i < depth; i++) {
        const half = Math.round((n + b.u1(4)) * (1 - i / depth));
        rect(ctx, cx - half - 1, top + i, 1, 1, dark);
        rect(ctx, cx + half + 1, top + i, 1, 1, dark);
      }
      uShape(ctx, cx, top, n, b.u1(3), skin);
      break;
    }
    case 'turtleneck': {
      const neckTop = b.cy + b.h(0.78);
      rect(ctx, cx - n - 1, neckTop, n * 2 + 3, top - neckTop + b.u1(2), c);
      for (let y = neckTop + 2; y < top; y += 2) rect(ctx, cx - n - 1, y, n * 2 + 3, 1, dark);
      break;
    }
  }
}

/** Draws a bust with the head centered at (cx, headCy). size 13 matches the 64 px avatar. */
export function drawBust(ctx: Ctx, p: Person, cx: number, headCy: number, size: number, expr: Expression, frameBottom: number): void {
  const b = headBox(p.face, cx, headCy, size);
  const shoulderY = b.cy + b.u(35);
  const rx = b.u1(27);
  const ry = b.u1(15);
  const fit: Fit = { shoulderTop: shoulderY - ry, neckHalf: b.u1(4), bottom: frameBottom };

  // Long hair and buns sit behind everything.
  drawHairBack(ctx, p, b);

  // Hood lies behind the neck.
  if (p.top === 'hoodie') ellipse(ctx, b.cx, fit.shoulderTop, b.u1(11), b.u1(5), shade(p.topColor, -0.22));

  // Neck runs from under the chin down into the clothes, so there is never a gap.
  const neckTop = b.cy + b.h(0.6);
  const neckBottom = fit.shoulderTop + b.u1(4);
  rect(ctx, b.cx - fit.neckHalf, neckTop, fit.neckHalf * 2 + 1, neckBottom - neckTop, shade(p.skin, -0.15));
  rect(ctx, b.cx - fit.neckHalf, neckTop, fit.neckHalf * 2 + 1, b.u1(2), shade(p.skin, -0.28));

  // Shoulders: darker right side, then the lit body; the torso fills down to the frame edge.
  ellipse(ctx, b.cx + 1, shoulderY, rx, ry, shade(p.topColor, -0.16));
  ellipse(ctx, b.cx, shoulderY, rx - 1, ry, p.topColor);
  if (shoulderY < frameBottom) rect(ctx, b.cx - rx + 1, shoulderY, rx * 2 - 1, frameBottom - shoulderY, p.topColor);

  drawNeckline(ctx, p, b, fit);
  drawHead(ctx, p, cx, headCy, size, expr, false);
}
