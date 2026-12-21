/** Pixel avatar: the person's bust over a backdrop picked from their identity. */

import { drawBust } from './bust';
import { mix, shade } from './color';
import type { Person } from './person';
import { ellipse, grain, rect, vignette, type Ctx } from './pixel';
import { createRng, pick } from './rng';

export const AVATAR_SIZE = 64;

function drawBackdrop(ctx: Ctx, p: Person): void {
  const W = AVATAR_SIZE;
  const rng = createRng(`avatar-back:${p.name.toLowerCase()}`);
  const back = p.backdrop;
  const style = pick(rng, ['gradient', 'halo', 'split', 'stripes'] as const);
  const dark = shade(back, -0.18);
  for (let y = 0; y < W; y++) rect(ctx, 0, y, W, 1, mix(back, dark, y / (W - 1)));
  if (style === 'halo') ellipse(ctx, 32, 30, 22, 22, shade(back, 0.16));
  if (style === 'split') rect(ctx, 0, 0, W, 22, shade(back, 0.12));
  if (style === 'stripes') {
    for (let x = -W; x < W; x += 8) {
      for (let y = 0; y < W; y++) rect(ctx, x + y, y, 3, 1, shade(back, 0.08));
    }
  }
}

export function drawAvatar(ctx: Ctx, p: Person): void {
  drawBackdrop(ctx, p);
  drawBust(ctx, p, 32, 29, 13, p.expression, AVATAR_SIZE);
  grain(ctx, AVATAR_SIZE, AVATAR_SIZE, createRng(`avatar-grain:${p.name}`), 5);
  vignette(ctx, AVATAR_SIZE, AVATAR_SIZE, 0.16);
}
