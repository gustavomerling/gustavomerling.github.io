/** Backdrops behind cars: studio, street or garage. */

import { mix, shade } from './color';
import { SKIES } from './palette';
import { rect, type Ctx } from './pixel';
import { int, pick, type Rng } from './rng';
import { PHOTO_H, PHOTO_W } from './frame';

export type CarBackdrop = 'studio' | 'street' | 'garage';
export const CAR_BACKDROPS: CarBackdrop[] = ['studio', 'street', 'garage'];

export function drawCarBackdrop(ctx: Ctx, rng: Rng, kind: CarBackdrop, baseline: number): void {
  const W = PHOTO_W;
  const H = PHOTO_H;
  if (kind === 'studio') {
    const wall = pick(rng, ['#b9c2cc', '#cfc6b8', '#9fb0b8', '#d6d0c4']);
    for (let y = 0; y < H; y++) {
      const color =
        y < baseline
          ? mix(shade(wall, -0.15), wall, y / baseline)
          : mix(shade(wall, -0.1), shade(wall, -0.3), (y - baseline) / (H - baseline));
      rect(ctx, 0, y, W, 1, color);
    }
    rect(ctx, 0, baseline, W, 1, shade(wall, -0.35));
    return;
  }
  if (kind === 'street') {
    const sky = pick(rng, SKIES);
    for (let y = 0; y < baseline; y++) rect(ctx, 0, y, W, 1, mix(sky.top, sky.bot, y / baseline));
    const sil = pick(rng, ['#6a7686', '#7a7268', '#5f6f7f']);
    for (let x = -4; x < W; ) {
      const bw = int(rng, 14, 28);
      const bh = int(rng, 12, 30);
      rect(ctx, x, baseline - bh, bw, bh, sil);
      x += bw + int(rng, 0, 3);
    }
    const road = pick(rng, ['#4a4a50', '#3f3f45']);
    rect(ctx, 0, baseline, W, H - baseline, road);
    rect(ctx, 0, baseline, W, 2, '#6a6a70');
    const dashY = baseline + Math.max(4, Math.floor((H - baseline) / 2));
    for (let x = 6; x < W; x += 24) rect(ctx, x, dashY, 12, 2, '#e6dfc4');
    return;
  }
  // garage
  const wall = pick(rng, ['#4a4a52', '#3f434a', '#55493f']);
  for (let y = 0; y < baseline; y++) rect(ctx, 0, y, W, 1, mix(shade(wall, -0.2), wall, y / baseline));
  for (let x = 0; x < W; x += 16) rect(ctx, x, 0, 1, baseline, shade(wall, -0.2));
  const floor = pick(rng, ['#6a6a68', '#737370']);
  rect(ctx, 0, baseline, W, H - baseline, floor);
  rect(ctx, 0, baseline, W, 1, shade(floor, -0.3));
  for (let x = 10; x < W; x += 30) {
    const ly = baseline + 6;
    if (ly < H - 1) rect(ctx, x, ly, 14, 1, shade(floor, -0.15));
  }
}
