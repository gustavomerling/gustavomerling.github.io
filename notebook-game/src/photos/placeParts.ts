/** Building parts for place images: street frame, signs, awnings, windows, doors, lights. */

import { drawPixelTextCentered, pixelTextWidth } from './bitmapFont';
import { mix, shade } from './color';
import { PHOTO_H, PHOTO_W } from './frame';
import { SKIES } from './palette';
import { ellipse, rect, type Ctx } from './pixel';
import { chance, int, pick, type Rng } from './rng';

export type TimeOfDay = 'day' | 'dusk' | 'night';

/** Drawing context for a place: lights are deferred at night so they glow over the dark tint. */
export interface PlaceCtx {
  ctx: Ctx;
  rng: Rng;
  time: TimeOfDay;
  glows: (() => void)[];
}

export function glow(pc: PlaceCtx, draw: () => void): void {
  if (pc.time === 'night') pc.glows.push(draw);
  else draw();
}

export const WALLS = ['#c9a878', '#b59a84', '#a8b0a0', '#cfc0a8', '#b98f7a', '#9fb0b8', '#d8c8b0', '#8a9aa8', '#c8b8c8'];
export const SIGN_COLORS = ['#a83a32', '#2f6f8a', '#3f7a4a', '#c98a2a', '#5a4a8a', '#1f2a3a', '#7a2a4a'];
export const AWNINGS = ['#b53a30', '#2f6f8a', '#3f7a4a', '#c98a2a', '#7a4a8a', '#2a2a2e'];

function skyColors(time: TimeOfDay, rng: Rng): { top: string; bot: string } {
  if (time === 'night') return SKIES[2];
  if (time === 'dusk') return SKIES[1];
  return pick(rng, [SKIES[0], SKIES[0], { top: '#8fa8b8', bot: '#d0dae0', sun: '#ffffff' }]);
}

/**
 * Sky strip, neighbors on both sides and the main facade (x0..x1, from roofY to ground).
 * Returns the facade wall color.
 */
export function streetFrame(pc: PlaceCtx, x0: number, x1: number, roofY: number, ground: number): string {
  const { ctx, rng } = pc;
  const sky = skyColors(pc.time, rng);
  for (let y = 0; y < ground; y++) rect(ctx, 0, y, PHOTO_W, 1, mix(sky.top, sky.bot, y / ground));
  // Neighbors.
  const left = pick(rng, WALLS);
  const right = pick(rng, WALLS);
  const lTop = int(rng, 0, 14);
  const rTop = int(rng, 0, 14);
  rect(ctx, 0, lTop, x0, ground - lTop, shade(left, -0.12));
  rect(ctx, x1, rTop, PHOTO_W - x1, ground - rTop, shade(right, -0.12));
  for (const [nx, nw, top, wall] of [
    [0, x0, lTop, left],
    [x1, PHOTO_W - x1, rTop, right],
  ] as const) {
    for (let wy = top + 5; wy < ground - 14; wy += 12) {
      for (let wx = nx + 3; wx < nx + nw - 6; wx += 10) {
        const lit = chance(rng, 0.4);
        rect(ctx, wx, wy, 5, 7, shade(wall, -0.4));
        if (lit) glow(pc, () => rect(ctx, wx, wy, 5, 7, '#e8c46a'));
      }
    }
  }
  // Facade.
  const wall = pick(rng, WALLS);
  rect(ctx, x0, roofY, x1 - x0, ground - roofY, wall);
  rect(ctx, x0, roofY, x1 - x0, 3, shade(wall, -0.3));
  rect(ctx, x0 - 1, roofY + 3, x1 - x0 + 2, 1, shade(wall, 0.15));
  rect(ctx, x1 - 2, roofY, 2, ground - roofY, shade(wall, -0.15));
  return wall;
}

export function drawSidewalk(pc: PlaceCtx, top: number): void {
  const { ctx, rng } = pc;
  const walk = pick(rng, ['#9a9a96', '#8f8f8a', '#a5a39c']);
  rect(ctx, 0, top, PHOTO_W, PHOTO_H - top, walk);
  rect(ctx, 0, top, PHOTO_W, 1, shade(walk, -0.25));
  for (let x = int(rng, 4, 14); x < PHOTO_W; x += 22) rect(ctx, x, top + 1, 1, PHOTO_H - top, shade(walk, -0.15));
  // Curb and a strip of road.
  const curb = PHOTO_H - 5;
  rect(ctx, 0, curb, PHOTO_W, 1, shade(walk, 0.2));
  rect(ctx, 0, curb + 1, PHOTO_W, PHOTO_H - curb - 1, '#45454a');
}

/** Sign board with the shop name. Neon at night. */
export function drawSign(pc: PlaceCtx, cx: number, y: number, text: string, color: string, neon = false): void {
  const { ctx } = pc;
  const scale = pixelTextWidth(text, 2) + 12 <= 100 ? 2 : 1;
  const w = pixelTextWidth(text, scale) + 10;
  const h = 5 * scale + 6;
  const x = Math.round(cx - w / 2);
  rect(ctx, x - 1, y - 1, w + 2, h + 2, shade(color, -0.4));
  rect(ctx, x, y, w, h, color);
  const ink = neon ? '#ffe0f0' : '#f6f0e0';
  drawPixelTextCentered(ctx, text, cx, y + 3, ink, scale);
  if (neon) {
    glow(pc, () => {
      ellipse(ctx, cx, y + h / 2, w / 2 + 6, h / 2 + 5, 'rgba(255,120,190,0.18)');
      drawPixelTextCentered(ctx, text, cx, y + 3, '#ffd0ea', scale);
    });
  }
}

export function drawAwning(pc: PlaceCtx, y: number, x0: number, x1: number, color?: string): void {
  const { ctx, rng } = pc;
  const a = color ?? pick(rng, AWNINGS);
  const b = '#f1ece0';
  const striped = chance(rng, 0.7);
  for (let x = x0; x < x1; x += 8) {
    const c = striped && ((x - x0) / 8) % 2 !== 0 ? b : a;
    const w = Math.min(8, x1 - x);
    rect(ctx, x, y, w, 9, c);
    ellipse(ctx, x + w / 2, y + 9, w / 2, 2, c);
  }
  rect(ctx, x0, y, x1 - x0, 2, shade(a, -0.25));
}

/** Shop window with warm interior; contents is drawn inside (x, y, w, h). */
export function drawShopWindow(
  pc: PlaceCtx,
  x: number,
  y: number,
  w: number,
  h: number,
  contents?: (x: number, y: number, w: number, h: number) => void,
): void {
  const { ctx } = pc;
  rect(ctx, x - 2, y - 2, w + 4, h + 4, '#3a2f26');
  rect(ctx, x, y, w, h, '#5a5048');
  glow(pc, () => {
    rect(ctx, x, y, w, h, '#f2d58a');
    rect(ctx, x, y + h - 5, w, 5, '#d9b46a');
    contents?.(x, y, w, h);
    rect(ctx, x + 2, y + 2, Math.max(2, Math.floor(w / 5)), h - 6, 'rgba(255,255,255,0.35)');
  });
}

export function drawDoor(pc: PlaceCtx, x: number, y: number, w: number, h: number, color: string): void {
  const { ctx } = pc;
  rect(ctx, x - 2, y - 2, w + 4, h + 2, '#3a2f26');
  rect(ctx, x, y, w, h, color);
  rect(ctx, x + 3, y + 4, w - 6, Math.floor(h * 0.45), '#6a6058');
  glow(pc, () => rect(ctx, x + 3, y + 4, w - 6, Math.floor(h * 0.45), '#ffe9a0'));
  rect(ctx, x + w - 5, y + Math.floor(h / 2), 2, 2, '#d9b04a');
}

/** Simple street lamp; the bulb glows. */
export function drawLamp(pc: PlaceCtx, x: number, base: number, h: number): void {
  const { ctx } = pc;
  rect(ctx, x, base - h, 2, h, '#2c2c30');
  rect(ctx, x - 4, base - h - 3, 10, 3, '#2c2c30');
  glow(pc, () => {
    ellipse(ctx, x + 1, base - h + 4, 10, 8, 'rgba(255,230,160,0.2)');
    ellipse(ctx, x + 1, base - h, 3, 2, '#ffe9a8');
  });
}

export function drawTree(pc: PlaceCtx, x: number, base: number, h: number): void {
  const { ctx, rng } = pc;
  rect(ctx, x - 2, base - h, 4, h, pick(rng, ['#5a4030', '#4a3526', '#6b4a32']));
  const leaf = pick(rng, ['#2f6b3a', '#3d7d45', '#4a8a4a', '#2a5f38']);
  ellipse(ctx, x, base - h - 4, int(rng, 10, 14), int(rng, 8, 11), leaf);
  ellipse(ctx, x - 5, base - h + 2, 7, 6, shade(leaf, 0.12));
  ellipse(ctx, x + 6, base - h + 1, 7, 6, shade(leaf, -0.14));
}
