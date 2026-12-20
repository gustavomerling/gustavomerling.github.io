/** Small standing figure for scene photos. */

import { ellipse, rect, type Ctx } from './pixel';
import { HAIRS, PANTS, SHIRTS, SKINS } from './palette';
import { chance, pick, type Rng } from './rng';

export function drawFigure(ctx: Ctx, cx: number, feetY: number, height: number, rng: Rng): void {
  const skin = pick(rng, SKINS);
  const hair = pick(rng, HAIRS);
  const shirt = pick(rng, SHIRTS);
  const pants = pick(rng, PANTS);

  const headR = Math.max(2, Math.round(height * 0.16));
  const headCy = feetY - height + headR;
  const legW = Math.max(1, Math.round(height * 0.12));
  const legTop = feetY - Math.round(height * 0.42);
  const torsoTop = headCy + headR;
  const torsoH = legTop - torsoTop;

  // Ground shadow.
  ellipse(ctx, cx, feetY, Math.round(height * 0.28), Math.max(1, Math.round(height * 0.06)), 'rgba(0,0,0,0.28)');
  // Legs.
  rect(ctx, cx - legW * 2, legTop, legW, feetY - legTop, pants);
  rect(ctx, cx + legW, legTop, legW, feetY - legTop, pants);
  // Arms.
  const armW = Math.max(1, Math.round(legW * 0.7));
  rect(ctx, cx - legW * 2 - armW, torsoTop + 1, armW, Math.round(torsoH * 0.85), shirt);
  rect(ctx, cx + legW * 2, torsoTop + 1, armW, Math.round(torsoH * 0.85), shirt);
  // Torso.
  rect(ctx, cx - legW * 2, torsoTop, legW * 4, torsoH, shirt);
  // Head.
  ellipse(ctx, cx, headCy, headR, headR, skin);
  // Hair cap and optional long sides.
  ellipse(ctx, cx, headCy - Math.round(headR * 0.55), headR + 1, Math.max(1, Math.round(headR * 0.6)), hair);
  if (chance(rng, 0.45)) {
    const sideW = Math.max(1, Math.round(headR * 0.4));
    rect(ctx, cx - headR, headCy, sideW, Math.round(headR * 1.9), hair);
    rect(ctx, cx + headR - sideW + 1, headCy, sideW, Math.round(headR * 1.9), hair);
  }
}
