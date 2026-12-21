/**
 * Pixel photo: a backdrop with people framed as a portrait, pair, group, selfie or
 * wide shot, then film finish and date stamp. People come from names, so the same
 * name looks the same here and in its avatar.
 */

import { drawBackdrop, type BackdropKind } from './backdrops';
import { drawBust } from './bust';
import { drawFigure, type Pose } from './figure';
import { applyFilm, drawDateStamp } from './film';
import { PHOTO_H, PHOTO_W } from './frame';
import { extrasForSeed, personFromName, type Expression, type Person } from './person';
import { rect, type Ctx } from './pixel';
import { hashSeed, int, pick, weighted, type Rng } from './rng';

type Shot = 'portrait' | 'pair' | 'group' | 'selfie' | 'wide';

function pickShot(rng: Rng, count: number | null): Shot {
  if (count === 1) return weighted<Shot>(rng, [['portrait', 3], ['selfie', 2], ['wide', 2]]);
  if (count === 2) return weighted<Shot>(rng, [['pair', 4], ['selfie', 2], ['wide', 2]]);
  if (count !== null && count >= 3) return weighted<Shot>(rng, [['group', 4], ['wide', 1]]);
  return weighted<Shot>(rng, [
    ['portrait', 2],
    ['pair', 2.5],
    ['group', 1.5],
    ['selfie', 2],
    ['wide', 2.5],
  ]);
}

function castSize(shot: Shot, rng: Rng): number {
  if (shot === 'portrait') return 1;
  if (shot === 'pair') return 2;
  if (shot === 'group') return 3;
  if (shot === 'selfie') return rng() < 0.4 ? 2 : 1;
  return rng() < 0.45 ? 2 : 1;
}

function photoExpression(rng: Rng, p: Person): Expression {
  return weighted<Expression>(rng, [
    ['smile', 4],
    ['grin', 3],
    ['neutral', 1],
    [p.expression, 2],
  ]);
}

/** Selfie arm reaching out of frame toward the camera. */
function drawSelfieArm(ctx: Ctx, p: Person, shoulderX: number, side: 1 | -1): void {
  const thick = 9;
  const x0 = shoulderX;
  const y0 = PHOTO_H;
  const x1 = side > 0 ? PHOTO_W + 4 : -4;
  const y1 = PHOTO_H - 30;
  const steps = Math.abs(x1 - x0);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = Math.round(x0 + (x1 - x0) * t);
    const y = Math.round(y0 + (y1 - y0) * t);
    rect(ctx, x, y - thick / 2, 1, thick, t > 0.55 ? p.skin : p.topColor);
  }
}

function heightFactor(p: Person): number {
  const base = p.age === 'young' ? 0.98 : p.age === 'old' ? 0.94 : 1;
  return base + ((hashSeed(p.name) % 9) - 4) / 100;
}

export function drawScene(ctx: Ctx, rng: Rng, seed: string, names?: string[]): void {
  const given = names && names.length > 0 ? names : null;
  const shot = pickShot(rng, given ? given.length : null);
  const cast = (given ?? extrasForSeed(seed, castSize(shot, rng))).map(personFromName);
  const people = shot === 'group' ? cast.slice(0, 3) : shot === 'portrait' ? cast.slice(0, 1) : cast.slice(0, 2);

  const kind = weighted<BackdropKind>(rng, [
    ['park', 3],
    ['street', 2.5],
    ['beach', 2],
    ['room', 2],
    ['party', shot === 'group' || shot === 'selfie' ? 2.5 : 1],
    ['office', 1],
    ['cafe', 1.5],
    ['night', 1.2],
  ]);
  const ground = drawBackdrop(ctx, rng, kind);
  const H = PHOTO_H;

  if (shot === 'portrait') {
    const p = people[0];
    drawBust(ctx, p, int(rng, 52, 108), int(rng, 38, 43), int(rng, 13, 15), photoExpression(rng, p), H);
  } else if (shot === 'pair') {
    const gap = int(rng, 19, 24);
    const center = int(rng, 70, 90);
    const size = int(rng, 10, 11);
    drawBust(ctx, people[0], center - gap, int(rng, 39, 44), size, photoExpression(rng, people[0]), H);
    if (people[1]) drawBust(ctx, people[1], center + gap, int(rng, 39, 44), size, photoExpression(rng, people[1]), H);
  } else if (shot === 'group') {
    const center = int(rng, 74, 86);
    const size = int(rng, 8, 9);
    if (people[1]) drawBust(ctx, people[1], center, int(rng, 34, 37), size, photoExpression(rng, people[1]), H);
    drawBust(ctx, people[0], center - 29, int(rng, 40, 44), size, photoExpression(rng, people[0]), H);
    if (people[2]) drawBust(ctx, people[2], center + 29, int(rng, 40, 44), size, photoExpression(rng, people[2]), H);
  } else if (shot === 'selfie') {
    const side = pick(rng, [1, -1] as const);
    const mainX = side > 0 ? int(rng, 50, 70) : int(rng, 90, 110);
    if (people[1]) {
      // The friend leans in beside, a little behind.
      drawBust(ctx, people[1], mainX + side * 38, int(rng, 36, 40), 12, photoExpression(rng, people[1]), H);
    }
    const size = int(rng, 15, 17);
    drawBust(ctx, people[0], mainX, int(rng, 42, 47), size, photoExpression(rng, people[0]), H);
    drawSelfieArm(ctx, people[0], mainX + side * Math.round(size * 1.6), side);
  } else {
    const feet = int(rng, Math.max(ground + 14, 74), 88);
    const base = int(rng, 42, 56);
    const poses: Pose[] = ['stand', 'stand', 'wave', 'hips'];
    if (people.length === 1) {
      const p = people[0];
      drawFigure(ctx, p, int(rng, 40, 120), feet, Math.round(base * heightFactor(p)), pick(rng, poses), photoExpression(rng, p));
    } else {
      const center = int(rng, 55, 105);
      const gap = int(rng, 9, 12);
      drawFigure(ctx, people[0], center - gap, feet, Math.round(base * heightFactor(people[0])), pick(rng, poses), photoExpression(rng, people[0]));
      drawFigure(ctx, people[1], center + gap, feet, Math.round(base * heightFactor(people[1])), pick(rng, poses), photoExpression(rng, people[1]));
    }
  }

  applyFilm(ctx, rng);
  drawDateStamp(ctx, rng);
}
