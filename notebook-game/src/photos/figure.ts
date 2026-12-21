/** Full standing figure of a person for wide photos (30 to 60 px tall). */

import { shade } from './color';
import { drawHead } from './head';
import type { Expression, Person } from './person';
import { ellipse, pixel, rect, type Ctx } from './pixel';

export type Pose = 'stand' | 'wave' | 'hips';

/** Tiny head for small figures: skin, hair silhouette, eyes, glasses and beard as pixels. */
function drawTinyHead(ctx: Ctx, p: Person, cx: number, cy: number, r: number): void {
  const hairBehind = p.hairStyle === 'long' || p.hairStyle === 'bob' || p.hairStyle === 'afro' || p.hairStyle === 'curly';
  if (hairBehind) {
    const extra = p.hairStyle === 'afro' ? 2 : 1;
    ellipse(ctx, cx, cy - 1, r + extra, r + extra, shade(p.hair, -0.15));
    if (p.hairStyle === 'long') rect(ctx, cx - r - 1, cy, r * 2 + 3, r + 2, shade(p.hair, -0.15));
  }
  if (p.hairStyle === 'bun') ellipse(ctx, cx, cy - r - 1, Math.max(1, r - 2), Math.max(1, r - 2), p.hair);
  ellipse(ctx, cx, cy, r, r + 1, p.skin);
  if (p.beard === 'full' || p.beard === 'goatee') rect(ctx, cx - r + 1, cy + 1, r * 2 - 1, r, shade(p.hair, -0.05));
  const hat = p.hairStyle === 'cap' || p.hairStyle === 'beanie';
  if (p.hairStyle !== 'bald') {
    ellipse(ctx, cx, cy - Math.ceil(r * 0.6), r + 1, Math.max(1, Math.round(r * 0.6)), hat ? p.hatColor : p.hair);
  }
  if (p.hairStyle === 'cap') rect(ctx, cx - r - 1, cy - 1, r * 2 + 4, 1, shade(p.hatColor, -0.25));
  const eyeY = cy;
  if (p.glasses) rect(ctx, cx - r + 1, eyeY, r * 2 - 1, 1, p.glasses.sun ? '#1f2328' : p.glasses.frame);
  else if (r >= 3) {
    pixel(ctx, cx - Math.ceil(r / 2), eyeY, '#2a2320');
    pixel(ctx, cx + Math.floor(r / 2), eyeY, '#2a2320');
  }
}

/** feetY is the ground line; height is the full figure height in pixels. */
export function drawFigure(ctx: Ctx, p: Person, cx: number, feetY: number, height: number, pose: Pose, expr: Expression): void {
  const h = height;
  const headR = Math.max(2, Math.round(h * 0.09));
  const headCy = feetY - h + headR + 1;
  const shoulderW = Math.max(4, Math.round(h * 0.13));
  const torsoTop = headCy + headR + Math.max(1, Math.round(h * 0.03));
  const hipY = feetY - Math.round(h * 0.46);
  const legW = Math.max(2, Math.round(h * 0.07));
  const armW = Math.max(1, Math.round(h * 0.05));
  const top = p.topColor;
  const topDark = shade(top, -0.2);
  const skinDark = shade(p.skin, -0.12);

  // Ground shadow.
  ellipse(ctx, cx, feetY, Math.round(h * 0.22), Math.max(1, Math.round(h * 0.04)), 'rgba(0,0,0,0.25)');

  // Legs (or skirt + legs), shoes.
  const legGap = Math.max(1, Math.round(h * 0.02));
  const leftLeg = cx - legGap - legW;
  const rightLeg = cx + legGap;
  if (p.bottom === 'skirt') {
    const skirtBottom = hipY + Math.round(h * 0.2);
    rect(ctx, leftLeg, skirtBottom, legW, feetY - skirtBottom, skinDark);
    rect(ctx, rightLeg, skirtBottom, legW, feetY - skirtBottom, skinDark);
    for (let y = hipY; y < skirtBottom; y++) {
      const grow = Math.round(((y - hipY) / Math.max(1, skirtBottom - hipY)) * 2);
      rect(ctx, cx - shoulderW + 1 - grow, y, (shoulderW - 1 + grow) * 2, 1, p.bottomColor);
    }
  } else {
    const legBottom = p.bottom === 'shorts' ? hipY + Math.round(h * 0.17) : feetY;
    rect(ctx, leftLeg, hipY, legW, legBottom - hipY, p.bottomColor);
    rect(ctx, rightLeg, hipY, legW, legBottom - hipY, shade(p.bottomColor, -0.12));
    rect(ctx, cx - legGap - legW, hipY, legW * 2 + legGap * 2, Math.max(1, Math.round(h * 0.06)), p.bottomColor);
    if (legBottom < feetY) {
      rect(ctx, leftLeg, legBottom, legW, feetY - legBottom, skinDark);
      rect(ctx, rightLeg, legBottom, legW, feetY - legBottom, skinDark);
    }
  }
  const shoeH = Math.max(1, Math.round(h * 0.035));
  rect(ctx, leftLeg - 1, feetY - shoeH, legW + 1, shoeH, p.shoes);
  rect(ctx, rightLeg, feetY - shoeH, legW + 1, shoeH, p.shoes);

  // Torso: slightly narrower at the waist, shaded right edge.
  for (let y = torsoTop; y < hipY + 1; y++) {
    const t = (y - torsoTop) / Math.max(1, hipY - torsoTop);
    const half = Math.round(shoulderW - t * Math.max(1, shoulderW * 0.25));
    rect(ctx, cx - half, y, half * 2, 1, top);
    rect(ctx, cx + half - 1, y, 1, 1, topDark);
  }
  if (p.top === 'jacket') rect(ctx, cx - 1, torsoTop, 2, hipY - torsoTop, p.topAccent);
  if (p.top === 'collar' || p.top === 'vneck') rect(ctx, cx - 1, torsoTop, 2, Math.max(1, Math.round(h * 0.05)), skinDark);

  // Arms with hands.
  const armLen = Math.round(h * 0.36);
  const handR = Math.max(1, Math.round(armW * 0.7));
  const lx = cx - shoulderW - armW;
  const rx = cx + shoulderW;
  // Left arm always down.
  rect(ctx, lx, torsoTop + 1, armW, armLen, top);
  rect(ctx, lx, torsoTop + 1 + armLen, armW, handR + 1, p.skin);
  if (pose === 'wave') {
    rect(ctx, rx, torsoTop - armLen + 3, armW, armLen, top);
    rect(ctx, rx, torsoTop - armLen + 1, armW, handR + 1, p.skin);
  } else if (pose === 'hips') {
    rect(ctx, rx, torsoTop + 1, armW + 1, Math.round(armLen * 0.5), top);
    rect(ctx, rx - 1, torsoTop + Math.round(armLen * 0.5), armW, Math.round(armLen * 0.45), topDark);
  } else {
    rect(ctx, rx, torsoTop + 1, armW, armLen, topDark);
    rect(ctx, rx, torsoTop + 1 + armLen, armW, handR + 1, p.skin);
  }

  // Neck and head.
  rect(ctx, cx - 1, headCy + headR - 1, 2, torsoTop - (headCy + headR) + 2, skinDark);
  if (headR >= 6) drawHead(ctx, p, cx, headCy, headR / 1.2, expr);
  else drawTinyHead(ctx, p, cx, headCy, headR);
}
