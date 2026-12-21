/** Film finish for photos: tone, faded print, grain, vignette and the orange date stamp. */

import { drawPixelText, pixelTextWidth } from './bitmapFont';
import { PHOTO_H, PHOTO_W } from './frame';
import { applyTone, fade, grain, vignette, type Ctx, type Tone } from './pixel';
import { chance, int, weighted, type Rng } from './rng';

type Finish = 'color' | 'warm' | 'cool' | 'sepia' | 'bw';

export function applyFilm(ctx: Ctx, rng: Rng): void {
  const W = PHOTO_W;
  const H = PHOTO_H;
  const finish = weighted<Finish>(rng, [
    ['color', 4],
    ['warm', 3],
    ['cool', 1.5],
    ['sepia', 1.2],
    ['bw', 1],
  ]);
  const tone: Tone = finish === 'sepia' ? 'sepia' : finish === 'bw' ? 'bw' : 'color';
  applyTone(ctx, W, H, tone, finish === 'bw' ? 1 : 0.75);
  if (finish === 'warm') fade(ctx, W, H, 14, [200, 150, 100], 0.1);
  else if (finish === 'cool') fade(ctx, W, H, 12, [110, 150, 170], 0.08);
  else if (finish !== 'color') fade(ctx, W, H, 10, [128, 128, 128], 0);
  grain(ctx, W, H, rng, 7);
  vignette(ctx, W, H, 0.26);
}

/** Orange DD/MM/YYYY stamp in the lower-right corner (most photos carry one). */
export function drawDateStamp(ctx: Ctx, rng: Rng): void {
  const day = String(int(rng, 1, 28)).padStart(2, '0');
  const month = String(int(rng, 1, 12)).padStart(2, '0');
  const year = String(int(rng, 1994, 2012));
  if (!chance(rng, 0.7)) return;
  const stamp = `${day}/${month}/${year}`;
  const sx = PHOTO_W - 4 - pixelTextWidth(stamp);
  const sy = PHOTO_H - 6;
  drawPixelText(ctx, stamp, sx + 1, sy + 1, 'rgba(0,0,0,0.55)');
  drawPixelText(ctx, stamp, sx, sy, '#ffb347');
}
