/** Pixel car for ride apps: side view over a studio, street or garage backdrop. */

import { mix, shade } from './color';
import { SKIES } from './palette';
import { ellipse, grain, rect, rrect, vignette, type Ctx } from './pixel';
import { int, pick, type Rng } from './rng';
import { PHOTO_H, PHOTO_W } from './scene';

const BODY_COLORS = ['#c0392b', '#2f6fb5', '#d9a520', '#e8e6e0', '#9aa0a8', '#2a2a2e', '#3f8a5b', '#e07a3a', '#7a5aa6'];
type Backdrop = 'studio' | 'street' | 'garage';
const BACKDROPS: Backdrop[] = ['studio', 'street', 'garage'];

function drawBackdrop(ctx: Ctx, rng: Rng, kind: Backdrop, baseline: number): void {
  const W = PHOTO_W;
  const H = PHOTO_H;
  if (kind === 'studio') {
    const wall = pick(rng, ['#b9c2cc', '#cfc6b8', '#9fb0b8', '#d6d0c4']);
    for (let y = 0; y < H; y++) {
      const color =
        y < baseline
          ? mix(shade(wall, -0.15), wall, y / baseline)
          : mix(shade(wall, -0.1), shade(wall, -0.3), (y - baseline) / (H - baseline));
      rect(ctx, 0, y, W, 1, color);
    }
    rect(ctx, 0, baseline, W, 1, shade(wall, -0.35));
    return;
  }
  if (kind === 'street') {
    const sky = pick(rng, SKIES);
    for (let y = 0; y < baseline; y++) rect(ctx, 0, y, W, 1, mix(sky.top, sky.bot, y / baseline));
    const sil = pick(rng, ['#6a7686', '#7a7268', '#5f6f7f']);
    for (let x = -4; x < W; ) {
      const bw = int(rng, 14, 28);
      const bh = int(rng, 12, 30);
      rect(ctx, x, baseline - bh, bw, bh, sil);
      x += bw + int(rng, 0, 3);
    }
    const road = pick(rng, ['#4a4a50', '#3f3f45']);
    rect(ctx, 0, baseline, W, H - baseline, road);
    rect(ctx, 0, baseline, W, 2, '#6a6a70');
    const dashY = baseline + Math.max(4, Math.floor((H - baseline) / 2));
    for (let x = 6; x < W; x += 24) rect(ctx, x, dashY, 12, 2, '#e6dfc4');
    return;
  }
  // garage
  const wall = pick(rng, ['#4a4a52', '#3f434a', '#55493f']);
  for (let y = 0; y < baseline; y++) rect(ctx, 0, y, W, 1, mix(shade(wall, -0.2), wall, y / baseline));
  for (let x = 0; x < W; x += 16) rect(ctx, x, 0, 1, baseline, shade(wall, -0.2));
  const floor = pick(rng, ['#6a6a68', '#737370']);
  rect(ctx, 0, baseline, W, H - baseline, floor);
  rect(ctx, 0, baseline, W, 1, shade(floor, -0.3));
  for (let x = 10; x < W; x += 30) {
    const ly = baseline + 6;
    if (ly < H - 1) rect(ctx, x, ly, 14, 1, shade(floor, -0.15));
  }
}

export function drawCar(ctx: Ctx, rng: Rng): void {
  const W = PHOTO_W;
  const H = PHOTO_H;
  const body = pick(rng, BODY_COLORS);
  const wheelR = int(rng, 8, 9);
  const roadLine = int(rng, 62, 68);
  const baseline = int(rng, 82, 86);
  const cx = 80;
  const waistY = baseline - int(rng, 23, 27);
  const roofY = waistY - int(rng, 13, 17);

  drawBackdrop(ctx, rng, pick(rng, BACKDROPS), roadLine);

  // Ground shadow.
  ellipse(ctx, cx, Math.min(H - 2, baseline + 1), 52, 3, 'rgba(0,0,0,0.30)');

  // Cabin (trapezoid) with glass and center pillar.
  const baseBack = cx - int(rng, 31, 37);
  const baseFront = cx + int(rng, 17, 25);
  const roofBack = cx - int(rng, 19, 25);
  const roofFront = cx + int(rng, 6, 14);
  const span = Math.max(1, waistY - roofY);
  for (let y = roofY; y <= waistY; y++) {
    const t = (y - roofY) / span;
    const xl = Math.round(roofBack + (baseBack - roofBack) * t);
    const xr = Math.round(roofFront + (baseFront - roofFront) * t);
    rect(ctx, xl, y, xr - xl, 1, body);
  }
  for (let y = roofY + 3; y < waistY - 2; y++) {
    const t = (y - roofY) / span;
    const xl = Math.round(roofBack + (baseBack - roofBack) * t) + 4;
    const xr = Math.round(roofFront + (baseFront - roofFront) * t) - 4;
    if (xr > xl) rect(ctx, xl, y, xr - xl, 1, y < roofY + 5 ? '#c7dfe8' : '#7fa6bd');
  }
  const midX = Math.round((roofBack + roofFront) / 2);
  rect(ctx, midX, roofY + 2, 2, waistY - roofY - 3, body);

  // Lower body (sits low on the wheels so they don't look floaty).
  const bodyBottom = baseline - Math.round(wheelR * 0.45);
  const bodyBack = cx - 48;
  const bodyFront = cx + 48;
  rrect(ctx, bodyBack, waistY, bodyFront - bodyBack, bodyBottom - waistY, 4, body);
  rect(ctx, bodyBack + 4, bodyBottom - 3, bodyFront - bodyBack - 8, 2, shade(body, -0.28));

  // Door line, handle, lights, mirror.
  rect(ctx, midX + 1, waistY + 2, 1, bodyBottom - waistY - 5, shade(body, -0.3));
  rect(ctx, midX + 4, waistY + 4, 4, 1, shade(body, -0.4));
  rect(ctx, bodyFront - 4, waistY + 5, 4, 4, '#ffe9a0');
  rect(ctx, bodyBack, waistY + 5, 3, 4, '#b5302a');
  rect(ctx, baseFront + 2, waistY - 2, 4, 2, shade(body, -0.25));

  // Wheels.
  for (const wx of [cx - 29, cx + 29]) {
    ellipse(ctx, wx, baseline - wheelR, wheelR, wheelR, '#1b1b1f');
    ellipse(ctx, wx, baseline - wheelR, Math.max(2, wheelR - 4), Math.max(2, wheelR - 4), '#aab0b8');
    ellipse(ctx, wx, baseline - wheelR, 2, 2, '#4a4e56');
  }

  grain(ctx, W, H, rng, 6);
  vignette(ctx, W, H, 0.28);
}
