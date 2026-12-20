/** Public generator API: seed in, data URL out (cached). */

import { AVATAR_SIZE, drawAvatar } from './avatar';
import { drawCar } from './car';
import { drawFood } from './food';
import { makeCanvas, type Ctx } from './pixel';
import { drawPlace } from './place';
import { createRng } from './rng';
import { drawScene, PHOTO_H, PHOTO_W } from './scene';

export type PhotoKind = 'avatar' | 'photo' | 'car' | 'food' | 'place';

const cache = new Map<string, string>();

function cached(key: string, make: () => string): string {
  const hit = cache.get(key);
  if (hit) return hit;
  const url = make();
  cache.set(key, url);
  return url;
}

function renderLandscape(kind: PhotoKind, seed: string, draw: (ctx: Ctx, rng: ReturnType<typeof createRng>) => void): string {
  const key = `${kind}:${seed}`;
  return cached(key, () => {
    const { canvas, ctx } = makeCanvas(PHOTO_W, PHOTO_H);
    draw(ctx, createRng(key));
    return canvas.toDataURL();
  });
}

/** Square pixel avatar (64 x 64 data URL). */
export function renderAvatar(seed: string): string {
  return cached(`avatar:${seed}`, () => {
    const { canvas, ctx } = makeCanvas(AVATAR_SIZE, AVATAR_SIZE);
    drawAvatar(ctx, createRng(`avatar:${seed}`));
    return canvas.toDataURL();
  });
}

/** Landscape pixel photo with film finish and date stamp (160 x 90 data URL). */
export function renderPhoto(seed: string): string {
  return renderLandscape('photo', seed, drawScene);
}

/** Car for ride apps (160 x 90 data URL). */
export function renderCar(seed: string): string {
  return renderLandscape('car', seed, drawCar);
}

/** Dish for delivery apps (160 x 90 data URL). */
export function renderFood(seed: string): string {
  return renderLandscape('food', seed, drawFood);
}

/** Place for map apps (160 x 90 data URL). */
export function renderPlace(seed: string): string {
  return renderLandscape('place', seed, drawPlace);
}

const RENDERERS: Record<PhotoKind, (seed: string) => string> = {
  avatar: renderAvatar,
  photo: renderPhoto,
  car: renderCar,
  food: renderFood,
  place: renderPlace,
};

/** Render any kind by name. */
export function renderPhotoKind(kind: PhotoKind, seed: string): string {
  return RENDERERS[kind](seed);
}
