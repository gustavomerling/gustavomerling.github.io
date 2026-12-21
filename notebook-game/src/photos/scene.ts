/** Pixel scene photo: sky and landscape layers, a standing figure, film finish and date stamp. */

import { mix, shade } from './color';
import { drawPixelText, pixelTextWidth } from './bitmapFont';
import { drawFigure } from './figure';
import { SKIES } from './palette';
import { applyTone, ellipse, grain, rect, vignette, type Ctx, type Tone } from './pixel';
import { chance, int, pick, type Rng } from './rng';

export const PHOTO_W = 160;
export const PHOTO_H = 90;

type Kind = 'park' | 'street' | 'beach' | 'room';
const KINDS: Kind[] = ['park', 'street', 'beach', 'room'];

function drawSky(ctx: Ctx, sky: (typeof SKIES)[number], horizon: number): void {
  for (let y = 0; y < horizon; y++) {
    rect(ctx, 0, y, PHOTO_W, 1, mix(sky.top, sky.bot, y / Math.max(1, horizon - 1)));
  }
}

function drawSun(ctx: Ctx, sky: (typeof SKIES)[number], cx: number, cy: number, r: number): void {
  ellipse(ctx, cx, cy, r + 2, r + 2, mix(sky.bot, sky.sun, 0.4));
  ellipse(ctx, cx, cy, r, r, sky.sun);
}

function drawPark(ctx: Ctx, rng: Rng, sky: (typeof SKIES)[number], horizon: number): void {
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

function drawStreet(ctx: Ctx, rng: Rng, sky: (typeof SKIES)[number], horizon: number): void {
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

function drawBeach(ctx: Ctx, rng: Rng, sky: (typeof SKIES)[number], horizon: number): void {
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

function drawRoom(ctx: Ctx, rng: Rng): void {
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
}

export function drawScene(ctx: Ctx, rng: Rng): void {
  const W = PHOTO_W;
  const H = PHOTO_H;
  const kind = pick(rng, KINDS);
  const tone = pick<Tone>(rng, ['sepia', 'sepia', 'bw', 'color']);
  let horizon = int(rng, 42, 54);

  if (kind === 'park') drawPark(ctx, rng, pick(rng, SKIES), horizon);
  else if (kind === 'street') drawStreet(ctx, rng, pick(rng, SKIES), horizon);
  else if (kind === 'beach') drawBeach(ctx, rng, pick(rng, SKIES), horizon);
  else {
    drawRoom(ctx, rng);
    horizon = 60;
  }

  // Standing figure.
  const feet = int(rng, Math.max(horizon + 20, 74), 86);
  const px = int(rng, 40, 120);
  drawFigure(ctx, px, feet, int(rng, 22, 30), rng);

  // Film finish.
  applyTone(ctx, W, H, tone);
  grain(ctx, W, H, rng, 10);
  vignette(ctx, W, H, 0.35);

  // Date stamp (DD/MM/YYYY).
  const day = String(int(rng, 1, 28)).padStart(2, '0');
  const month = String(int(rng, 1, 12)).padStart(2, '0');
  const year = String(int(rng, 1990, 2005));
  const stamp = `${day}/${month}/${year}`;
  const sx = W - 4 - pixelTextWidth(stamp);
  const sy = H - 5;
  drawPixelText(ctx, stamp, sx + 1, sy + 1, 'rgba(0,0,0,0.55)');
  drawPixelText(ctx, stamp, sx, sy, '#ffb347');
}
