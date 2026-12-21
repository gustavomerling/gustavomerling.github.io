/** A person's head at any size: hair behind, ears, face shape, features, hair in front. */

import { shade } from './color';
import { drawFeatures } from './face';
import { drawHairBack, drawHairFront } from './hair';
import { headBox, type HeadBox } from './headBox';
import type { Expression, Person } from './person';
import { ellipse, pixel, rrect, type Ctx } from './pixel';

function faceShape(ctx: Ctx, p: Person, b: HeadBox, color: string, inset: number, dx: number, dy: number): void {
  const cx = b.cx + dx;
  const cy = b.cy + dy;
  if (p.face === 'square') {
    ellipse(ctx, cx, cy - b.h(0.15), b.fw - inset, b.fh - inset - b.h(0.15), color);
    rrect(ctx, cx - b.fw + inset, cy - b.h(0.2), (b.fw - inset) * 2 + 1, b.h(1.18) - inset, b.u1(5), color);
  } else {
    ellipse(ctx, cx, cy, b.fw - inset, b.fh - inset, color);
  }
}

/** Draws the head centered on (cx, cy). size 13 is the 64 px avatar. Returns its box. */
export function drawHead(
  ctx: Ctx,
  p: Person,
  cx: number,
  cy: number,
  size: number,
  expr: Expression,
  withBackHair = true,
): HeadBox {
  const b = headBox(p.face, cx, cy, size);
  if (withBackHair) drawHairBack(ctx, p, b);

  // Ears.
  const ear = shade(p.skin, -0.1);
  ellipse(ctx, b.cx - b.fw - 1, b.cy + b.u(1), b.u1(3), b.u1(4), ear);
  ellipse(ctx, b.cx + b.fw + 1, b.cy + b.u(1), b.u1(3), b.u1(4), ear);
  if (p.earrings && b.k >= 0.5) {
    pixel(ctx, b.cx - b.fw - 1, b.cy + b.u(5), p.earrings);
    pixel(ctx, b.cx + b.fw + 1, b.cy + b.u(5), p.earrings);
  }

  // Face: shaded base, lighter upper-left.
  faceShape(ctx, p, b, shade(p.skin, -0.1), 0, 0, 0);
  const off = b.k >= 0.5 ? 1 : 0;
  faceShape(ctx, p, b, p.skin, off, -off, -off);

  drawFeatures(ctx, p, b, expr);
  drawHairFront(ctx, p, b);
  return b;
}
