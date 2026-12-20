/** Pixel places for map apps: restaurant, cafe, market or park storefronts. */

import { mix, shade } from './color';
import { SKIES } from './palette';
import { ellipse, grain, rect, rrect, vignette, type Ctx } from './pixel';
import { chance, int, pick, type Rng } from './rng';
import { PHOTO_H, PHOTO_W } from './scene';

type PlaceKind = 'restaurant' | 'cafe' | 'market' | 'park';
const PLACE_KINDS: PlaceKind[] = ['restaurant', 'cafe', 'market', 'park'];

const WALLS = ['#c9a878', '#b59a84', '#a8b0a0', '#cfc0a8', '#b98f7a', '#9fb0b8'];
const SIGNS = ['#a83a32', '#2f6f8a', '#3f7a4a', '#c98a2a', '#5a4a8a'];
const AWNING_A = ['#b53a30', '#2f6f8a', '#3f7a4a', '#c98a2a', '#7a4a8a'];
const SIDEWALK = ['#9a9a96', '#8f8f8a', '#a5a39c'];

function drawGround(ctx: Ctx, rng: Rng, top: number): void {
  const walk = pick(rng, SIDEWALK);
  rect(ctx, 0, top, PHOTO_W, PHOTO_H - top, walk);
  rect(ctx, 0, top, PHOTO_W, 1, shade(walk, -0.25));
  for (let x = int(rng, 4, 14); x < PHOTO_W; x += 22) rect(ctx, x, top + 1, 1, PHOTO_H - top, shade(walk, -0.15));
}

function drawAwning(ctx: Ctx, rng: Rng, y: number, x0: number, x1: number): void {
  const a = pick(rng, AWNING_A);
  const b = '#f1ece0';
  for (let x = x0; x < x1; x += 8) {
    const color = ((x - x0) / 8) % 2 === 0 ? a : b;
    rect(ctx, x, y, 8, 10, color);
    ellipse(ctx, x + 4, y + 10, 4, 2, color);
  }
  rect(ctx, x0, y, x1 - x0, 2, shade(a, -0.25));
  // Pole shadow hint.
  if (chance(rng, 0.5)) rect(ctx, x0, y - 1, x1 - x0, 1, shade(a, -0.35));
}

function drawWindow(ctx: Ctx, rng: Rng, x: number, y: number, w: number, h: number): void {
  rect(ctx, x - 2, y - 2, w + 4, h + 4, '#3a2f26');
  rect(ctx, x, y, w, h, '#f2d58a');
  // Warm light interior gradient and reflection.
  rect(ctx, x, y + h - 6, w, 6, '#d9b46a');
  rect(ctx, x + 3, y + 3, Math.max(2, Math.floor(w / 4)), h - 8, '#fbecc0');
  if (chance(rng, 0.5)) {
    // Table silhouette.
    rect(ctx, x + Math.floor(w / 2) - 6, y + h - 12, 12, 2, '#6b4a30');
    rect(ctx, x + Math.floor(w / 2) - 1, y + h - 10, 2, 8, '#6b4a30');
  }
  rect(ctx, x, y + Math.floor(h / 2), w, 1, '#3a2f26');
}

function drawDoor(ctx: Ctx, x: number, y: number, w: number, h: number, color: string): void {
  rect(ctx, x - 2, y - 2, w + 4, h + 2, '#3a2f26');
  rect(ctx, x, y, w, h, color);
  rect(ctx, x + 3, y + 4, w - 6, Math.floor(h * 0.45), '#ffe9a0');
  rect(ctx, x + w - 5, y + Math.floor(h / 2), 2, 2, '#d9b04a');
}

function drawRestaurant(ctx: Ctx, rng: Rng): void {
  const wall = pick(rng, WALLS);
  const sign = pick(rng, SIGNS);
  const ground = 72;
  rect(ctx, 0, 0, 160, ground, wall);
  rect(ctx, 0, 0, 160, 6, shade(wall, -0.3));
  rect(ctx, 0, 6, 160, 2, shade(wall, -0.15));
  // Sign board.
  rect(ctx, 44, 11, 72, 13, sign);
  rect(ctx, 47, 14, 66, 7, shade(sign, 0.15));
  rect(ctx, 56, 17, 36, 1, shade(sign, 0.5));
  drawAwning(ctx, rng, 28, 14, 146);
  drawWindow(ctx, rng, 22, 46, 40, 20);
  drawDoor(ctx, 68, 44, 24, 28, pick(rng, ['#6b4a30', '#4a3a2a', '#2f5a6a']));
  drawWindow(ctx, rng, 98, 46, 40, 20);
  drawGround(ctx, rng, ground);
}

function drawCafe(ctx: Ctx, rng: Rng): void {
  const wall = pick(rng, WALLS);
  const sign = pick(rng, SIGNS);
  const ground = 71;
  rect(ctx, 0, 0, 160, ground, wall);
  rect(ctx, 0, 0, 160, 7, shade(wall, -0.28));
  // Small round sign.
  ellipse(ctx, 80, 19, 13, 11, sign);
  ellipse(ctx, 80, 19, 9, 7, shade(sign, 0.25));
  rect(ctx, 74, 18, 12, 2, shade(sign, 0.55));
  drawAwning(ctx, rng, 30, 26, 134);
  drawWindow(ctx, rng, 30, 48, 40, 20);
  drawDoor(ctx, 92, 46, 22, 25, pick(rng, ['#3f6b4a', '#6b4a30', '#2f4a6a']));
  drawGround(ctx, rng, ground);
  // Outdoor round table.
  const tx = int(rng, 40, 120);
  ellipse(ctx, tx, ground + 7, 10, 3, '#e8e2d4');
  ellipse(ctx, tx, ground + 9, 10, 2, shade('#e8e2d4', -0.3));
  rect(ctx, tx - 1, ground + 10, 2, 8, '#3a3a3e');
  rect(ctx, tx - 4, ground + 17, 8, 1, '#3a3a3e');
  rect(ctx, tx - 3, ground + 5, 2, 2, '#5a3a26');
  rect(ctx, tx + 2, ground + 5, 2, 2, '#5a3a26');
}

function drawMarket(ctx: Ctx, rng: Rng): void {
  const wall = pick(rng, WALLS);
  const sign = pick(rng, SIGNS);
  const ground = 70;
  rect(ctx, 0, 0, 160, ground, wall);
  rect(ctx, 0, 0, 160, 8, shade(wall, -0.3));
  // Sign band with stripes.
  rect(ctx, 16, 10, 128, 14, sign);
  rect(ctx, 20, 14, 120, 6, shade(sign, 0.18));
  for (let x = 24; x < 136; x += 16) rect(ctx, x, 16, 6, 2, shade(sign, 0.45));
  // Awning.
  drawAwning(ctx, rng, 28, 10, 150);
  // Open front with shelves and produce.
  rect(ctx, 16, 46, 128, 24, '#3a2f26');
  rect(ctx, 19, 49, 122, 21, '#f2d58a');
  for (let x = 26; x < 138; x += 26) rect(ctx, x, 49, 2, 21, '#6b4a30');
  rect(ctx, 19, 58, 122, 2, '#6b4a30');
  for (let x = 28; x < 134; x += 9) {
    ellipse(ctx, x + int(rng, -1, 1), 55, 2, 2, pick(rng, ['#c0392b', '#e07a3a', '#6aa84f', '#d9a520']));
    ellipse(ctx, x + int(rng, -1, 1), 65, 2, 2, pick(rng, ['#c0392b', '#e07a3a', '#6aa84f', '#d9a520']));
  }
  drawGround(ctx, rng, ground);
  // Produce crates outside.
  const crates = int(rng, 2, 3);
  for (let i = 0; i < crates; i++) {
    const cx = 14 + i * 46 + int(rng, 0, 6);
    const cy = ground + 6;
    rrect(ctx, cx, cy, 32, 12, 2, '#a8763e');
    rect(ctx, cx, cy + 4, 32, 1, '#7a5228');
    for (let k = 0; k < 5; k++) ellipse(ctx, cx + 4 + k * 6, cy + 2, 3, 2, pick(rng, ['#c0392b', '#e07a3a', '#6aa84f', '#d9a520', '#7a4a8a']));
  }
}

function drawTree(ctx: Ctx, rng: Rng, x: number, base: number, h: number): void {
  const trunk = pick(rng, ['#5a4030', '#4a3526', '#6b4a32']);
  rect(ctx, x - 2, base - h, 4, h, trunk);
  const leaf = pick(rng, ['#2f6b3a', '#3d7d45', '#4a8a4a', '#2a5f38']);
  ellipse(ctx, x, base - h - 4, int(rng, 10, 14), int(rng, 8, 11), leaf);
  ellipse(ctx, x - 5, base - h + 2, 7, 6, shade(leaf, 0.12));
  ellipse(ctx, x + 6, base - h + 1, 7, 6, shade(leaf, -0.14));
}

function drawPark(ctx: Ctx, rng: Rng): void {
  const sky = pick(rng, SKIES);
  const horizon = int(rng, 42, 50);
  for (let y = 0; y < horizon; y++) rect(ctx, 0, y, 160, 1, mix(sky.top, sky.bot, y / horizon));
  ellipse(ctx, int(rng, 20, 140), int(rng, 12, 26), 6, 6, sky.sun);
  const grass = pick(rng, ['#5f9a52', '#6da55a', '#4f8a4c']);
  for (let y = horizon; y < PHOTO_H; y++) {
    rect(ctx, 0, y, 160, 1, mix(grass, shade(grass, -0.3), (y - horizon) / (PHOTO_H - horizon)));
  }
  // Path.
  const path = pick(rng, ['#d8c9a0', '#c9b890', '#e0d2ae']);
  for (let y = horizon; y < PHOTO_H; y++) {
    const t = (y - horizon) / (PHOTO_H - horizon);
    const half = Math.round(6 + t * 24);
    rect(ctx, 80 - half, y, half * 2, 1, path);
  }
  drawTree(ctx, rng, int(rng, 18, 40), horizon + int(rng, 18, 28), int(rng, 24, 34));
  drawTree(ctx, rng, int(rng, 120, 144), horizon + int(rng, 18, 28), int(rng, 24, 34));
  // Bench.
  const bx = int(rng, 44, 100);
  const by = horizon + int(rng, 18, 26);
  rect(ctx, bx, by, 34, 4, '#8a5a3a');
  rect(ctx, bx, by - 8, 34, 3, '#8a5a3a');
  rect(ctx, bx + 2, by - 5, 2, 5, '#5a3f2a');
  rect(ctx, bx + 30, by - 5, 2, 5, '#5a3f2a');
  rect(ctx, bx + 3, by + 4, 2, 6, '#4a3526');
  rect(ctx, bx + 29, by + 4, 2, 6, '#4a3526');
  // Street lamp.
  const lx = int(rng, 52, 108);
  const base = horizon + 22;
  rect(ctx, lx, base - 34, 2, 34, '#2c2c30');
  rect(ctx, lx - 4, base - 37, 10, 3, '#2c2c30');
  ellipse(ctx, lx + 1, base - 34, 3, 2, '#ffe9a8');
}

export function drawPlace(ctx: Ctx, rng: Rng): void {
  const W = PHOTO_W;
  const H = PHOTO_H;
  const kind = pick(rng, PLACE_KINDS);
  if (kind === 'restaurant') drawRestaurant(ctx, rng);
  else if (kind === 'cafe') drawCafe(ctx, rng);
  else if (kind === 'market') drawMarket(ctx, rng);
  else drawPark(ctx, rng);

  grain(ctx, W, H, rng, 6);
  vignette(ctx, W, H, 0.25);
}
