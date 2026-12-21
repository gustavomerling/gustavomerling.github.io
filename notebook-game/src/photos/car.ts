/** Pixel car for ride apps: one of seven models, side view or facing the camera with its plate. */

import { CAR_BACKDROPS, drawCarBackdrop } from './carBackdrop';
import { drawCarFront } from './carFront';
import { BODY_COLORS, modelForSeed, paintForName, TAXI_YELLOW } from './carModels';
import { drawCarSide, type CarPaint } from './carSide';
import { PHOTO_H, PHOTO_W } from './frame';
import { grain, vignette, type Ctx } from './pixel';
import { randomPlate } from './plate';
import { chance, int, pick, type Rng } from './rng';

export function drawCar(ctx: Ctx, rng: Rng, seed: string, plate?: string, color?: string): void {
  const model = modelForSeed(seed, rng);
  const taxi = !plate && !color && model.name !== 'pickup' && model.name !== 'van' && chance(rng, 0.07);
  const randomBody = pick(rng, BODY_COLORS);
  const body = paintForName(color) ?? (taxi ? TAXI_YELLOW : randomBody);
  const paint: CarPaint = {
    body,
    roof: chance(rng, 0.15) ? pick(rng, ['#f1efe6', '#1f1f24']) : body,
    taxi,
    alloy: chance(rng, 0.5),
  };
  const front = plate !== undefined || chance(rng, 0.35);
  const roadLine = int(rng, 60, 66);
  const baseline = int(rng, 82, 86);

  drawCarBackdrop(ctx, rng, pick(rng, CAR_BACKDROPS), roadLine);
  if (front) drawCarFront(ctx, model, paint, 80, baseline, plate ?? randomPlate(rng));
  else drawCarSide(ctx, model, paint, 80, baseline);

  grain(ctx, PHOTO_W, PHOTO_H, rng, 6);
  vignette(ctx, PHOTO_W, PHOTO_H, 0.26);
}
