/** Public generator API: seed in, data URL out (cached). */

import { AVATAR_SIZE, drawAvatar } from './avatar';
import { drawCar } from './car';
import { drawFood } from './food';
import { PHOTO_H, PHOTO_W } from './frame';
import { personFromName } from './person';
import { makeCanvas, type Ctx } from './pixel';
import { drawPlace } from './place';
import { createRng, type Rng } from './rng';
import { drawScene } from './scene';

export type PhotoKind = 'avatar' | 'photo' | 'car' | 'food' | 'place';

export interface RenderOptions {
  /** Photo: names of the people in it (1 to 3). The same name looks the same everywhere. */
  people?: string[];
  /** Car: plate text; forces the front view so the plate is readable. */
  plate?: string;
  /** Car: color name such as "Dark gray" (unknown names fall back to a random paint). */
  color?: string;
}

const cache = new Map<string, string>();

function cached(key: string, make: () => string): string {
  const hit = cache.get(key);
  if (hit) return hit;
  const url = make();
  cache.set(key, url);
  return url;
}

function renderLandscape(key: string, draw: (ctx: Ctx, rng: Rng) => void): string {
  return cached(key, () => {
    const { canvas, ctx } = makeCanvas(PHOTO_W, PHOTO_H);
    draw(ctx, createRng(key));
    return canvas.toDataURL();
  });
}

/** Square pixel avatar of the person with this name (64 x 64 data URL). */
export function renderAvatar(name: string): string {
  return cached(`avatar:${name.trim().toLowerCase()}`, () => {
    const { canvas, ctx } = makeCanvas(AVATAR_SIZE, AVATAR_SIZE);
    drawAvatar(ctx, personFromName(name));
    return canvas.toDataURL();
  });
}

/** Landscape pixel photo with people, film finish and date stamp (160 x 90 data URL). */
export function renderPhoto(seed: string, people?: string[]): string {
  const cast = people && people.length > 0 ? people : undefined;
  const key = cast ? `photo:${seed}|${cast.join('|')}` : `photo:${seed}`;
  return renderLandscape(key, (ctx, rng) => drawScene(ctx, rng, seed, cast));
}

/** Car for ride apps (160 x 90 data URL). With a plate, the car faces the camera. */
export function renderCar(seed: string, plate?: string, color?: string): string {
  const key = `car:${seed}|${plate ?? ''}|${color ?? ''}`;
  return renderLandscape(key, (ctx, rng) => drawCar(ctx, rng, seed, plate, color));
}

/** Dish for delivery apps (160 x 90 data URL). */
export function renderFood(seed: string): string {
  return renderLandscape(`food:${seed}`, drawFood);
}

/** Place for map apps (160 x 90 data URL). Seeds starting with "restaurant:" give food places. */
export function renderPlace(seed: string): string {
  return renderLandscape(`place:${seed}`, (ctx, rng) => drawPlace(ctx, rng, seed));
}

/** Render any kind by name. */
export function renderPhotoKind(kind: PhotoKind, seed: string, options: RenderOptions = {}): string {
  switch (kind) {
    case 'avatar':
      return renderAvatar(seed);
    case 'photo':
      return renderPhoto(seed, options.people);
    case 'car':
      return renderCar(seed, options.plate, options.color);
    case 'food':
      return renderFood(seed);
    case 'place':
      return renderPlace(seed);
  }
}
