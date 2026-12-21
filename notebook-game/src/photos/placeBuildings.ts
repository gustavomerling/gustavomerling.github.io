/** Larger places: hotel, apartment block, office tower, gas station, motel, bus stop and park. */

import { mix, shade } from './color';
import { PHOTO_H, PHOTO_W } from './frame';
import { SKIES } from './palette';
import { drawDoor, drawLamp, drawSidewalk, drawSign, drawTree, glow, streetFrame, WALLS, type PlaceCtx } from './placeParts';
import { ellipse, rect, rrect } from './pixel';
import { chance, int, pick } from './rng';
import { drawPixelTextCentered } from './bitmapFont';

function windowGrid(pc: PlaceCtx, x0: number, x1: number, y0: number, y1: number, w: number, h: number, gapX: number, gapY: number, frame: string): void {
  const { ctx, rng } = pc;
  for (let y = y0; y + h <= y1; y += h + gapY) {
    for (let x = x0; x + w <= x1; x += w + gapX) {
      rect(ctx, x, y, w, h, frame);
      rect(ctx, x + 1, y + 1, w - 2, h - 2, '#7a8a98');
      if (chance(rng, pc.time === 'day' ? 0.15 : 0.45)) {
        glow(pc, () => rect(ctx, x + 1, y + 1, w - 2, h - 2, '#f2d58a'));
      }
    }
  }
}

export function drawHotel(pc: PlaceCtx): void {
  const ground = 74;
  const x0 = int(pc.rng, 24, 36);
  const x1 = 160 - int(pc.rng, 24, 36);
  const wall = streetFrame(pc, x0, x1, 0, ground);
  windowGrid(pc, x0 + 6, x1 - 6, 18, ground - 22, 8, 7, 5, 4, shade(wall, -0.35));
  drawSign(pc, (x0 + x1) / 2, 3, 'HOTEL', '#1f2a3a', pc.time !== 'day');
  rect(pc.ctx, x0 + 10, ground - 20, x1 - x0 - 20, 3, '#7a2a2a');
  drawDoor(pc, (x0 + x1) / 2 - 12, ground - 17, 24, 17, '#2a2a2e');
  drawSidewalk(pc, ground);
}

export function drawApartment(pc: PlaceCtx): void {
  const { ctx, rng } = pc;
  const ground = 74;
  const x0 = int(rng, 10, 30);
  const x1 = 160 - int(rng, 10, 30);
  const wall = streetFrame(pc, x0, x1, int(rng, 0, 6), ground);
  for (let y = 12; y < ground - 20; y += 14) {
    for (let x = x0 + 6; x < x1 - 14; x += 18) {
      rect(ctx, x, y, 12, 9, shade(wall, -0.35));
      rect(ctx, x + 1, y + 1, 10, 7, '#7a8a98');
      if (chance(rng, 0.35)) glow(pc, () => rect(ctx, x + 1, y + 1, 10, 7, '#f2d58a'));
      if (chance(rng, 0.4)) {
        rect(ctx, x - 2, y + 9, 16, 2, shade(wall, -0.25));
        for (let r = x - 2; r < x + 14; r += 3) rect(ctx, r, y + 6, 1, 3, shade(wall, -0.3));
      }
      if (chance(rng, 0.2)) ellipse(ctx, x + 3, y + 7, 2, 2, '#4f8a4c');
    }
  }
  drawDoor(pc, (x0 + x1) / 2 - 9, ground - 16, 18, 16, pick(rng, ['#3a2f26', '#2f4a6a', '#6b2a2a']));
  drawSidewalk(pc, ground);
}

export function drawOffice(pc: PlaceCtx): void {
  const { ctx, rng } = pc;
  const ground = 76;
  const sky = pc.time === 'night' ? SKIES[2] : pc.time === 'dusk' ? SKIES[1] : SKIES[0];
  for (let y = 0; y < ground; y++) rect(ctx, 0, y, PHOTO_W, 1, mix(sky.top, sky.bot, y / ground));
  // Background towers.
  for (let x = -6; x < PHOTO_W; ) {
    const w = int(rng, 18, 30);
    const top = int(rng, 10, 40);
    rect(ctx, x, top, w, ground - top, shade(pick(rng, WALLS), -0.3));
    x += w + int(rng, 2, 6);
  }
  // Main glass tower.
  const x0 = int(rng, 40, 56);
  const x1 = 160 - int(rng, 40, 56);
  const glass = pick(rng, ['#3a5a7a', '#2f4a5a', '#4a6a6a']);
  rect(ctx, x0, 0, x1 - x0, ground, glass);
  for (let y = 2; y < ground - 12; y += 5) {
    rect(ctx, x0, y, x1 - x0, 1, shade(glass, -0.3));
    for (let x = x0 + 2; x < x1 - 2; x += 6) {
      if (chance(rng, pc.time === 'day' ? 0.1 : 0.4)) glow(pc, () => rect(ctx, x, y + 1, 5, 3, '#e8d8a0'));
    }
  }
  for (let x = x0; x < x1; x += 6) rect(ctx, x, 0, 1, ground - 12, shade(glass, 0.15));
  rect(ctx, x0 + 3, 4, 2, ground - 20, 'rgba(255,255,255,0.25)');
  // Lobby.
  rect(ctx, x0, ground - 12, x1 - x0, 12, '#2a2a2e');
  glow(pc, () => rect(ctx, x0 + 4, ground - 10, x1 - x0 - 8, 9, '#f2e2b0'));
  drawSidewalk(pc, ground);
}

export function drawGasStation(pc: PlaceCtx): void {
  const { ctx, rng } = pc;
  const ground = 70;
  const sky = pc.time === 'night' ? SKIES[2] : pc.time === 'dusk' ? SKIES[1] : SKIES[0];
  for (let y = 0; y < ground; y++) rect(ctx, 0, y, PHOTO_W, 1, mix(sky.top, sky.bot, y / ground));
  // Shop in the back.
  rect(ctx, 96, 36, 60, ground - 36, pick(rng, WALLS));
  glow(pc, () => rect(ctx, 102, 46, 40, 16, '#f2e2b0'));
  // Canopy.
  const brand = pick(rng, ['#c0392b', '#2f6fb5', '#3f8a5b', '#d9a520']);
  rect(ctx, 6, 20, 100, 8, brand);
  rect(ctx, 6, 28, 100, 2, shade(brand, -0.35));
  drawPixelTextCentered(ctx, 'GAS', 56, 22, '#f4f0e6', 1);
  glow(pc, () => rect(ctx, 10, 30, 92, 1, '#f8f0d0'));
  for (const px of [16, 92]) rect(ctx, px, 30, 3, ground - 30, '#d8dce0');
  // Pumps.
  for (const px of [34, 64]) {
    rrect(ctx, px, ground - 20, 10, 20, 1, '#e8e4dc');
    rect(ctx, px + 2, ground - 17, 6, 4, '#2a3a4a');
    rect(ctx, px + 2, ground - 22, 6, 2, brand);
  }
  // Price sign.
  rect(ctx, 140, 8, 2, 28, '#3a3a3e');
  rect(ctx, 128, 4, 26, 14, '#1f1f24');
  drawPixelTextCentered(ctx, '5.89', 141, 8, '#f2c230');
  const top = ground;
  rect(ctx, 0, top, PHOTO_W, PHOTO_H - top, '#55555a');
  for (let x = 4; x < PHOTO_W; x += 20) rect(ctx, x, top + 8, 10, 1, '#e6dfc4');
}

export function drawMotel(pc: PlaceCtx): void {
  const { ctx, rng } = pc;
  const ground = 72;
  const sky = SKIES[2];
  for (let y = 0; y < ground; y++) rect(ctx, 0, y, PHOTO_W, 1, mix(sky.top, sky.bot, y / ground));
  const wall = pick(rng, ['#c9a878', '#b98f7a', '#a8b0a0']);
  rect(ctx, 0, 34, PHOTO_W, ground - 34, wall);
  rect(ctx, 0, 30, PHOTO_W, 5, shade(wall, -0.4));
  for (let x = 8; x < PHOTO_W - 10; x += 26) {
    rect(ctx, x, 44, 10, ground - 44, pick(rng, ['#6b2a2a', '#2f4a6a', '#3f6b4a']));
    drawPixelTextCentered(ctx, String(int(rng, 1, 24)), x + 5, 38, shade(wall, -0.5));
    rect(ctx, x + 13, 46, 8, 8, shade(wall, -0.4));
    if (chance(rng, 0.5)) glow(pc, () => rect(ctx, x + 14, 47, 6, 6, '#f2d58a'));
  }
  // Pole sign.
  const sx = int(rng, 104, 124);
  rect(ctx, sx, 10, 2, 22, '#2a2a2e');
  drawSign(pc, sx + 1, 2, 'MOTEL', '#2a1020', true);
  drawSidewalk(pc, ground);
}

export function drawBusStop(pc: PlaceCtx): void {
  const { ctx, rng } = pc;
  const ground = 70;
  streetFrame(pc, 0, PHOTO_W, int(rng, 6, 16), ground);
  // Shelter.
  const x = int(rng, 30, 70);
  rect(ctx, x, 30, 60, 3, '#3a3a3e');
  rect(ctx, x + 2, 33, 2, ground - 33, '#3a3a3e');
  rect(ctx, x + 56, 33, 2, ground - 33, '#3a3a3e');
  rect(ctx, x + 4, 34, 52, ground - 40, 'rgba(200,225,240,0.35)');
  rect(ctx, x + 10, ground - 10, 40, 3, '#6b4a30');
  rect(ctx, x + 12, ground - 7, 2, 7, '#3a3a3e');
  rect(ctx, x + 46, ground - 7, 2, 7, '#3a3a3e');
  // Ad panel and bus sign.
  rect(ctx, x + 40, 36, 14, 20, '#f4f0e6');
  glow(pc, () => rect(ctx, x + 41, 37, 12, 18, '#fff6d8'));
  rect(ctx, x + 70, 18, 2, ground - 18, '#3a3a3e');
  ellipse(ctx, x + 71, 16, 6, 6, '#2f6fb5');
  drawPixelTextCentered(ctx, 'BUS', x + 71, 14, '#f4f0e6');
  drawSidewalk(pc, ground);
  drawLamp(pc, int(rng, 8, 20), ground, 40);
}

export function drawPark(pc: PlaceCtx): void {
  const { ctx, rng } = pc;
  const sky = pc.time === 'night' ? SKIES[2] : pc.time === 'dusk' ? SKIES[1] : SKIES[0];
  const horizon = int(rng, 42, 50);
  for (let y = 0; y < horizon; y++) rect(ctx, 0, y, PHOTO_W, 1, mix(sky.top, sky.bot, y / horizon));
  ellipse(ctx, int(rng, 20, 140), int(rng, 12, 26), 6, 6, sky.sun);
  const grass = pick(rng, ['#5f9a52', '#6da55a', '#4f8a4c']);
  for (let y = horizon; y < PHOTO_H; y++) rect(ctx, 0, y, PHOTO_W, 1, mix(grass, shade(grass, -0.3), (y - horizon) / (PHOTO_H - horizon)));
  const path = pick(rng, ['#d8c9a0', '#c9b890', '#e0d2ae']);
  for (let y = horizon; y < PHOTO_H; y++) {
    const half = Math.round(6 + ((y - horizon) / (PHOTO_H - horizon)) * 24);
    rect(ctx, 80 - half, y, half * 2, 1, path);
  }
  drawTree(pc, int(rng, 18, 40), horizon + int(rng, 18, 28), int(rng, 24, 34));
  drawTree(pc, int(rng, 120, 144), horizon + int(rng, 18, 28), int(rng, 24, 34));
  const bx = int(rng, 44, 100);
  const by = horizon + int(rng, 18, 26);
  rect(ctx, bx, by, 34, 4, '#8a5a3a');
  rect(ctx, bx, by - 8, 34, 3, '#8a5a3a');
  rect(ctx, bx + 2, by - 5, 2, 5, '#5a3f2a');
  rect(ctx, bx + 30, by - 5, 2, 5, '#5a3f2a');
  rect(ctx, bx + 3, by + 4, 2, 6, '#4a3526');
  rect(ctx, bx + 29, by + 4, 2, 6, '#4a3526');
  drawLamp(pc, int(rng, 52, 108), horizon + 22, 34);
}
