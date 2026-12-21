/** Photo backdrops: outdoor landscapes and interiors behind the people. */

import { mix, shade } from './color';
import { SKIES, type Sky } from './palette';
import { ellipse, rect, type Ctx } from './pixel';
import { chance, int, pick, type Rng } from './rng';

import { PHOTO_H, PHOTO_W } from './frame';

function drawSky(ctx: Ctx, sky: Sky, horizon: number): void {
  for (let y = 0; y < horizon; y++) {
    rect(ctx, 0, y, PHOTO_W, 1, mix(sky.top, sky.bot, y / Math.max(1, horizon - 1)));
  }
}

function drawSun(ctx: Ctx, sky: Sky, cx: number, cy: number, r: number): void {
  ellipse(ctx, cx, cy, r + 2, r + 2, mix(sky.bot, sky.sun, 0.4));
  ellipse(ctx, cx, cy, r, r, sky.sun);
}

function drawPark(ctx: Ctx, rng: Rng, sky: Sky, horizon: number): void {
  drawSky(ctx, sky, horizon);
  drawSun(ctx, sky, int(rng, 18, 142), int(rng, 10, Math.max(12, horizon - 16)), int(rng, 4, 7));
  // Distant hills.
  const hill = pick(rng, ['#3f6b4a', '#4a6f5a', '#56704f']);
  for (let i = 0; i < 3; i++) {
    ellipse(ctx, int(rng, 10, 150), horizon, int(rng, 26, 46), int(rng, 8, 15), hill);
  }
  // Grass.
  const grass = pick(rng, ['#5f9a52', '#6da55a', '#4f8a4c']);
  for (let y = horizon; y < PHOTO_H; y++) {
    rect(ctx, 0, y, PHOTO_W, 1, mix(grass, shade(grass, -0.3), (y - horizon) / (PHOTO_H - horizon)));
  }
  // Trees.
  const trees = int(rng, 2, 3);
  for (let i = 0; i < trees; i++) {
    const tx = int(rng, 8, 152);
    const base = int(rng, horizon + 12, 86);
    const th = int(rng, 16, 28);
    const trunk = pick(rng, ['#5a4030', '#4a3526', '#6b4a32']);
    rect(ctx, tx - 1, base - th, 3, th, trunk);
    const leaf = pick(rng, ['#2f6b3a', '#3d7d45', '#4a8a4a', '#2a5f38']);
    ellipse(ctx, tx, base - th - 2, int(rng, 7, 11), int(rng, 6, 9), leaf);
    ellipse(ctx, tx - 3, base - th + 2, 5, 5, shade(leaf, 0.1));
    ellipse(ctx, tx + 4, base - th + 1, 5, 5, shade(leaf, -0.12));
  }
}

function drawStreet(ctx: Ctx, rng: Rng, sky: Sky, horizon: number): void {
  drawSky(ctx, sky, horizon);
  drawSun(ctx, sky, int(rng, 18, 142), int(rng, 10, Math.max(12, horizon - 16)), int(rng, 4, 7));
  // Back buildings.
  const muted = ['#7a8a9a', '#8a8a7a', '#9a8a8a', '#6a7a8a'];
  let x = int(rng, -8, 6);
  while (x < PHOTO_W) {
    const bw = int(rng, 16, 30);
    const bh = int(rng, 14, 34);
    const body = pick(rng, muted);
    rect(ctx, x, horizon - bh, bw, bh, body);
    rect(ctx, x, horizon - bh, bw, 2, shade(body, -0.25));
    const lit = chance(rng, 0.55);
    for (let wy = horizon - bh + 4; wy < horizon - 3; wy += 5) {
      for (let wx = x + 3; wx < x + bw - 3; wx += 5) {
        rect(ctx, wx, wy, 2, 3, chance(rng, lit ? 0.6 : 0.15) ? '#ffd98a' : shade(body, -0.3));
      }
    }
    x += bw + int(rng, 0, 3);
  }
  // Sidewalk and road.
  const walk = pick(rng, ['#9a9a96', '#8f8f8a', '#a5a39c']);
  rect(ctx, 0, horizon, PHOTO_W, int(rng, 10, 14), walk);
  const roadTop = horizon + int(rng, 10, 14);
  const road = pick(rng, ['#4a4a4f', '#3f3f44', '#55555a']);
  rect(ctx, 0, roadTop, PHOTO_W, PHOTO_H - roadTop, road);
  rect(ctx, 0, roadTop, PHOTO_W, 1, shade(walk, -0.2));
  // Road dashes.
  for (let dx = int(rng, 0, 12); dx < PHOTO_W; dx += 18) {
    rect(ctx, dx, roadTop + Math.floor((PHOTO_H - roadTop) / 2), 8, 1, '#e6dfc4');
  }
  // Street lamp.
  if (chance(rng, 0.75)) {
    const lx = int(rng, 12, 148);
    rect(ctx, lx, roadTop - 30, 1, 30, '#2c2c30');
    rect(ctx, lx, roadTop - 31, 6, 1, '#2c2c30');
    rect(ctx, lx + 5, roadTop - 30, 2, 2, '#ffe9a8');
  }
}

function drawBeach(ctx: Ctx, rng: Rng, sky: Sky, horizon: number): void {
  drawSky(ctx, sky, horizon);
  drawSun(ctx, sky, int(rng, 22, 138), int(rng, 12, Math.max(14, horizon - 14)), int(rng, 5, 8));
  // Sea.
  const seaTop = horizon;
  const seaBot = horizon + int(rng, 14, 22);
  const sea = pick(rng, ['#2f7fa8', '#2a6f9a', '#3a8fb0']);
  for (let y = seaTop; y <= seaBot; y++) {
    rect(ctx, 0, y, PHOTO_W, 1, mix(sea, shade(sea, -0.25), (y - seaTop) / Math.max(1, seaBot - seaTop)));
  }
  rect(ctx, 0, seaTop, PHOTO_W, 1, mix(sea, sky.sun, 0.5));
  for (let i = 0; i < 14; i++) {
    rect(ctx, int(rng, 2, 152), int(rng, seaTop + 2, seaBot - 2), int(rng, 3, 8), 1, shade(sea, 0.3));
  }
  // Sand.
  const sand = pick(rng, ['#e0c98f', '#d9bf82', '#e6d29c']);
  for (let y = seaBot + 1; y < PHOTO_H; y++) {
    rect(ctx, 0, y, PHOTO_W, 1, mix(sand, shade(sand, -0.2), (y - seaBot) / Math.max(1, PHOTO_H - seaBot)));
  }
  rect(ctx, 0, seaBot + 1, PHOTO_W, 1, '#f4ecd0');
  for (let i = 0; i < 40; i++) {
    rect(ctx, int(rng, 0, 159), int(rng, seaBot + 3, 89), 1, 1, shade(sand, -0.25));
  }
}

function drawRoom(ctx: Ctx, rng: Rng): number {
  const wall = pick(rng, ['#c9b79a', '#b9c1a8', '#c4b0b4', '#a9b8c0', '#d6c8a8']);
  const floorLine = int(rng, 58, 66);
  for (let y = 0; y < floorLine; y++) {
    rect(ctx, 0, y, PHOTO_W, 1, mix(shade(wall, -0.12), wall, y / floorLine));
  }
  // Floor planks.
  const floor = pick(rng, ['#7a5a3a', '#6b4d33', '#8a6a45']);
  rect(ctx, 0, floorLine, PHOTO_W, PHOTO_H - floorLine, floor);
  rect(ctx, 0, floorLine, PHOTO_W, 1, shade(floor, -0.3));
  for (let y = floorLine + 4; y < PHOTO_H; y += 6) {
    rect(ctx, 0, y, PHOTO_W, 1, shade(floor, -0.18));
  }
  for (let i = 0; i < 8; i++) {
    rect(ctx, int(rng, 0, 159), int(rng, floorLine + 1, floorLine + 5), 1, 5, shade(floor, -0.18));
  }
  // Window with sky and outdoor scenery.
  const wx = int(rng, 10, 46);
  const wy = int(rng, 10, 18);
  const ww = int(rng, 34, 46);
  const wh = int(rng, 26, 34);
  rect(ctx, wx - 2, wy - 2, ww + 4, wh + 4, '#f1e9d8');
  const sky = pick(rng, SKIES);
  for (let y = 0; y < wh; y++) {
    rect(ctx, wx, wy + y, ww, 1, mix(sky.top, sky.bot, y / Math.max(1, wh - 1)));
  }
  // Scenery behind the glass: hills and an optional tree, kept inside the window.
  const hillColor = pick(rng, ['#4a7a5a', '#3f6b4a', '#5a8a5a']);
  const hillR = int(rng, 4, 6);
  ellipse(ctx, wx + Math.floor(ww * 0.55), wy + wh - hillR, Math.floor(ww * 0.45), hillR, hillColor);
  const hillR2 = int(rng, 3, 5);
  ellipse(ctx, wx + Math.floor(ww * 0.35), wy + wh - hillR2, Math.floor(ww * 0.28), hillR2, shade(hillColor, -0.12));
  if (chance(rng, 0.7)) {
    const tx = wx + int(rng, 6, Math.max(6, ww - 8));
    const th = int(rng, 5, 8);
    const base = wy + wh - 1;
    rect(ctx, tx, base - th, 2, th, '#5a4030');
    ellipse(ctx, tx + 1, base - th - 1, 3, 3, shade(hillColor, 0.05));
  }
  // Frame edges and mullions over the scenery (keeps it behind the window).
  rect(ctx, wx - 2, wy - 2, ww + 4, 2, '#f1e9d8');
  rect(ctx, wx - 2, wy + wh, ww + 4, 2, '#f1e9d8');
  rect(ctx, wx - 2, wy - 2, 2, wh + 4, '#f1e9d8');
  rect(ctx, wx + ww, wy - 2, 2, wh + 4, '#f1e9d8');
  rect(ctx, wx + Math.floor(ww / 2), wy, 2, wh, '#f1e9d8');
  rect(ctx, wx, wy + Math.floor(wh / 2), ww, 2, '#f1e9d8');
  // Picture frame on the right wall.
  if (chance(rng, 0.8)) {
    const px = int(rng, 104, 132);
    const py = int(rng, 14, 24);
    rect(ctx, px, py, 18, 22, '#3a2c20');
    rect(ctx, px + 2, py + 2, 14, 18, '#e8e0cc');
    ellipse(ctx, px + 9, py + 12, 5, 6, pick(rng, ['#7a9a6a', '#9a7a6a', '#6a7a9a']));
  }
  // Side table.
  const tx = int(rng, 8, 110);
  const top = int(rng, floorLine + 2, floorLine + 10);
  const wood = pick(rng, ['#5a3f2a', '#6b4a30', '#4a3524']);
  rect(ctx, tx, top, 26, 3, wood);
  rect(ctx, tx + 2, top + 3, 2, 14, shade(wood, -0.15));
  rect(ctx, tx + 22, top + 3, 2, 14, shade(wood, -0.15));
  return floorLine;
}

function drawParty(ctx: Ctx, rng: Rng): number {
  const wall = pick(rng, ['#2a2238', '#232a3a', '#3a2228']);
  const ground = 68;
  for (let y = 0; y < ground; y++) rect(ctx, 0, y, PHOTO_W, 1, mix(shade(wall, -0.3), wall, y / ground));
  rect(ctx, 0, ground, PHOTO_W, PHOTO_H - ground, shade(wall, -0.4));
  // Soft out-of-focus lights.
  for (let i = 0; i < 9; i++) {
    const c = pick(rng, ['255,200,120', '255,120,160', '120,180,255', '180,255,160']);
    ellipse(ctx, int(rng, 0, 160), int(rng, 6, 56), int(rng, 5, 10), int(rng, 5, 10), `rgba(${c},0.18)`);
  }
  // String lights sagging across the top.
  const colors = ['#ffd27a', '#ff8aa8', '#8ac8ff', '#b8ff9a'];
  const sag = int(rng, 6, 12);
  for (let x = 0; x < PHOTO_W; x++) {
    const y = 6 + Math.round(Math.sin((x / PHOTO_W) * Math.PI) * sag);
    rect(ctx, x, y, 1, 1, '#1a1a1a');
    if (x % 9 === 4) {
      const c = colors[Math.floor(x / 9) % colors.length];
      ellipse(ctx, x, y + 2, 2, 2, c);
      ellipse(ctx, x, y + 2, 4, 4, `rgba(255,230,180,0.15)`);
    }
  }
  return ground;
}

function drawOffice(ctx: Ctx, rng: Rng): number {
  const wall = pick(rng, ['#c9ccc8', '#d6d2c6', '#b9c2c8']);
  const ground = 66;
  for (let y = 0; y < ground; y++) rect(ctx, 0, y, PHOTO_W, 1, mix(shade(wall, -0.1), wall, y / ground));
  rect(ctx, 0, ground, PHOTO_W, PHOTO_H - ground, pick(rng, ['#5a5f66', '#6a6258', '#4f5560']));
  // Window with blinds.
  const wx = int(rng, 8, 90);
  const ww = int(rng, 50, 64);
  const sky = pick(rng, SKIES);
  for (let y = 8; y < 50; y++) rect(ctx, wx, y, ww, 1, mix(sky.top, sky.bot, (y - 8) / 42));
  // City outline through the glass.
  for (let x = wx; x < wx + ww; ) {
    const bw = int(rng, 6, 12);
    const bh = int(rng, 8, 24);
    rect(ctx, x, 50 - bh, Math.min(bw, wx + ww - x), bh, shade(sky.bot, -0.35));
    x += bw + 1;
  }
  for (let y = 9; y < 50; y += 3) rect(ctx, wx, y, ww, 1, shade(wall, 0.12));
  rect(ctx, wx - 2, 6, ww + 4, 2, shade(wall, -0.3));
  rect(ctx, wx - 2, 50, ww + 4, 2, shade(wall, -0.3));
  // Plant.
  const px = chance(rng, 0.5) ? int(rng, 4, 20) : int(rng, 136, 150);
  rect(ctx, px, ground - 10, 10, 10, '#8a5a3a');
  for (let i = 0; i < 6; i++) ellipse(ctx, px + 5 + int(rng, -5, 5), ground - 14 - int(rng, 0, 10), 3, 4, pick(rng, ['#3f7a3a', '#4f8a4c']));
  return ground;
}

function drawCafeInterior(ctx: Ctx, rng: Rng): number {
  const wall = pick(rng, ['#8a5a3a', '#a8764a', '#6b4a35', '#c9a878']);
  const ground = 70;
  for (let y = 0; y < ground; y++) rect(ctx, 0, y, PHOTO_W, 1, mix(shade(wall, -0.25), wall, y / ground));
  // Brick hint.
  for (let y = 4; y < ground; y += 5) {
    for (let x = (y / 5) % 2 === 0 ? 0 : 6; x < PHOTO_W; x += 12) rect(ctx, x, y, 1, 4, shade(wall, -0.15));
    rect(ctx, 0, y, PHOTO_W, 1, shade(wall, -0.12));
  }
  // Chalkboard menu.
  const bx = int(rng, 14, 100);
  rect(ctx, bx - 2, 10, 44, 30, '#5a3f2a');
  rect(ctx, bx, 12, 40, 26, '#2a2f2c');
  for (let i = 0; i < 4; i++) rect(ctx, bx + 4, 16 + i * 5, int(rng, 16, 30), 1, '#d8d8cc');
  // Pendant lamps.
  for (const lx of [int(rng, 10, 40), int(rng, 110, 150)]) {
    rect(ctx, lx, 0, 1, 12, '#1a1a1a');
    ellipse(ctx, lx, 14, 5, 3, '#2a2a2a');
    ellipse(ctx, lx, 16, 3, 1, '#ffe2a0');
    ellipse(ctx, lx, 20, 9, 6, 'rgba(255,220,150,0.12)');
  }
  // Counter.
  rect(ctx, 0, ground, PHOTO_W, PHOTO_H - ground, '#4a3324');
  rect(ctx, 0, ground, PHOTO_W, 2, '#6b4a30');
  return ground;
}

function drawNightCity(ctx: Ctx, rng: Rng): number {
  const ground = 72;
  for (let y = 0; y < ground; y++) rect(ctx, 0, y, PHOTO_W, 1, mix('#0f1424', '#2a2440', y / ground));
  // Building silhouettes with lit windows.
  for (let x = -4; x < PHOTO_W; ) {
    const bw = int(rng, 14, 26);
    const bh = int(rng, 24, 56);
    rect(ctx, x, ground - bh, bw, bh, '#161a28');
    for (let wy = ground - bh + 3; wy < ground - 3; wy += 4) {
      for (let wx = x + 2; wx < x + bw - 2; wx += 4) if (chance(rng, 0.3)) rect(ctx, wx, wy, 2, 2, '#e8c46a');
    }
    x += bw + int(rng, 0, 2);
  }
  // Bokeh.
  for (let i = 0; i < 12; i++) {
    const c = pick(rng, ['255,200,120', '255,140,90', '140,190,255', '255,255,220']);
    ellipse(ctx, int(rng, 0, 160), int(rng, 30, 80), int(rng, 4, 9), int(rng, 4, 9), `rgba(${c},0.22)`);
  }
  rect(ctx, 0, ground, PHOTO_W, PHOTO_H - ground, '#22222a');
  return ground;
}

export type BackdropKind = 'park' | 'street' | 'beach' | 'room' | 'party' | 'office' | 'cafe' | 'night';
export const OUTDOOR: BackdropKind[] = ['park', 'street', 'beach', 'night'];
export const INDOOR: BackdropKind[] = ['room', 'party', 'office', 'cafe'];

/** Draws the backdrop and returns the ground line (y) where feet stand. */
export function drawBackdrop(ctx: Ctx, rng: Rng, kind: BackdropKind): number {
  const horizon = int(rng, 42, 54);
  switch (kind) {
    case 'park':
      drawPark(ctx, rng, pick(rng, SKIES), horizon);
      return horizon;
    case 'street':
      drawStreet(ctx, rng, pick(rng, SKIES), horizon);
      return horizon + 12;
    case 'beach':
      drawBeach(ctx, rng, pick(rng, SKIES), horizon);
      return horizon + 18;
    case 'room':
      return drawRoom(ctx, rng);
    case 'party':
      return drawParty(ctx, rng);
    case 'office':
      return drawOffice(ctx, rng);
    case 'cafe':
      return drawCafeInterior(ctx, rng);
    case 'night':
      return drawNightCity(ctx, rng);
  }
}
