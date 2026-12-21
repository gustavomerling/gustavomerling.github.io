/** More dishes: ramen, tacos, hot dog, steak, pancakes, dumplings, poke, cake and breakfast. */

import { mix, shade } from './color';
import { ellipse, pixel, rect, rrect, type Ctx } from './pixel';
import { chance, int, pick, type Rng } from './rng';

/** Fills a bowl drawn by the caller at (80, 46). */
export function drawRamen(ctx: Ctx, rng: Rng): void {
  const broth = pick(rng, ['#d9a860', '#c98a4a', '#e8c890', '#b8582f']);
  ellipse(ctx, 80, 44, 34, 15, broth);
  ellipse(ctx, 80, 42, 30, 11, shade(broth, 0.1));
  // Noodles.
  for (let i = 0; i < 9; i++) {
    const y = 38 + int(rng, 0, 10);
    rect(ctx, int(rng, 54, 70), y, int(rng, 12, 24), 1, '#f2dc98');
  }
  // Chashu slices.
  for (const [x, y] of [
    [66, 40],
    [74, 46],
  ]) {
    ellipse(ctx, x, y, 7, 5, '#c98a7a');
    ellipse(ctx, x, y, 5, 3, '#e8b8a8');
  }
  // Egg halves.
  for (const x of [92, 102]) {
    ellipse(ctx, x, 42, 5, 4, '#f6f2e6');
    ellipse(ctx, x, 42, 2, 2, '#f2a030');
  }
  // Nori sheet and scallions.
  rect(ctx, 100, 30, 7, 12, '#1f2a22');
  for (let i = 0; i < 12; i++) pixel(ctx, int(rng, 60, 104), int(rng, 36, 52), pick(rng, ['#6aa84f', '#86b85a']));
}

export function drawTacos(ctx: Ctx, rng: Rng): void {
  const shell = pick(rng, ['#e8c060', '#d9a845', '#f0d070']);
  for (const x of [52, 80, 108]) {
    const y = 48 + int(rng, -2, 2);
    ellipse(ctx, x, y, 14, 11, shade(shell, -0.1));
    ellipse(ctx, x, y - 4, 12, 6, pick(rng, ['#6b3a22', '#8a4a2a', '#5a3a2a']));
    for (let i = 0; i < 6; i++) ellipse(ctx, x + int(rng, -9, 9), y - 7 + int(rng, -1, 2), 2, 1, pick(rng, ['#6aa84f', '#c0392b', '#f2d24a', '#f4f0e6']));
    ellipse(ctx, x, y + 3, 14, 7, shell);
    rect(ctx, x - 10, y + 2, 20, 1, shade(shell, 0.15));
  }
  // Lime wedge.
  ellipse(ctx, 126, 64, 5, 3, '#7fae4a');
  ellipse(ctx, 126, 63, 3, 1, '#c8e08a');
}

export function drawHotdog(ctx: Ctx, rng: Rng): void {
  rrect(ctx, 44, 44, 72, 14, 6, '#d9a45a');
  rrect(ctx, 46, 42, 68, 8, 4, '#e8b870');
  rrect(ctx, 40, 41, 80, 7, 3, pick(rng, ['#a8452a', '#b8553a']));
  rect(ctx, 44, 42, 72, 1, '#c86a4a');
  // Mustard zigzag, ketchup line.
  for (let x = 44; x < 116; x++) pixel(ctx, x, 43 + (Math.floor(x / 3) % 2), '#f2c230');
  if (chance(rng, 0.6)) for (let x = 46; x < 114; x += 2) pixel(ctx, x, 46, '#c0392b');
  if (chance(rng, 0.5)) for (let i = 0; i < 8; i++) pixel(ctx, int(rng, 48, 112), int(rng, 41, 44), '#f4f0e6');
}

export function drawSteak(ctx: Ctx, rng: Rng): void {
  const meat = pick(rng, ['#6b3a22', '#7a4428', '#5a2f1c']);
  ellipse(ctx, 70, 46, 24, 15, meat);
  ellipse(ctx, 68, 44, 20, 11, shade(meat, 0.1));
  for (let i = 0; i < 4; i++) {
    for (let k = 0; k < 14; k++) pixel(ctx, 56 + i * 7 + k, 36 + k, shade(meat, -0.35));
  }
  ellipse(ctx, 90, 40, 3, 2, '#f2e8c8');
  // Fries stack.
  for (let i = 0; i < 12; i++) {
    const x = int(rng, 96, 118);
    const y = int(rng, 40, 56);
    rect(ctx, x, y, int(rng, 8, 14), 2, pick(rng, ['#f2c25a', '#e8b048', '#f7d070']));
  }
  // Greens.
  for (let i = 0; i < 3; i++) ellipse(ctx, int(rng, 50, 64), int(rng, 58, 62), 3, 3, pick(rng, ['#3f7a3a', '#4f8a3d']));
}

export function drawPancakes(ctx: Ctx, rng: Rng): void {
  const count = int(rng, 3, 5);
  const cake = '#d9a45a';
  for (let i = 0; i < count; i++) {
    const y = 56 - i * 5;
    ellipse(ctx, 80, y, 30, 9, shade(cake, -0.15));
    ellipse(ctx, 80, y - 1, 29, 8, cake);
  }
  const topY = 56 - (count - 1) * 5 - 2;
  ellipse(ctx, 80, topY, 22, 5, '#e8b870');
  // Syrup and butter.
  ellipse(ctx, 80, topY, 16, 4, '#8a4a1a');
  for (const x of [58, 66, 96, 104]) rect(ctx, x, topY + 2, 2, int(rng, 4, 10), '#8a4a1a');
  rect(ctx, 76, topY - 3, 8, 4, '#f7e8a0');
  // Berries.
  for (let i = 0; i < 6; i++) ellipse(ctx, int(rng, 52, 108), int(rng, 60, 66), 2, 2, pick(rng, ['#3a3a8a', '#c0392b']));
}

export function drawDumplings(ctx: Ctx, rng: Rng): void {
  const skin = pick(rng, ['#f4ecd8', '#eadcc0']);
  const spots: [number, number][] = [
    [58, 40],
    [80, 37],
    [102, 40],
    [66, 54],
    [94, 54],
  ];
  for (const [x, y] of spots) {
    ellipse(ctx, x, y + 2, 11, 6, shade(skin, -0.15));
    ellipse(ctx, x, y, 10, 6, skin);
    for (let k = -6; k <= 6; k += 3) pixel(ctx, x + k, y - 4 + Math.abs(k) / 3, shade(skin, -0.2));
    if (chance(rng, 0.5)) rect(ctx, x - 6, y + 4, 12, 2, '#c98a4a');
  }
  // Dipping sauce.
  ellipse(ctx, 128, 62, 8, 5, '#f4f0e6');
  ellipse(ctx, 128, 62, 6, 3, '#3a1f12');
}

/** Fills a bowl drawn by the caller. */
export function drawPoke(ctx: Ctx, rng: Rng): void {
  ellipse(ctx, 80, 44, 34, 15, '#f4f0e6');
  const sections: [number, number, string][] = [
    [64, 40, '#e8743a'],
    [92, 38, '#7fae4a'],
    [72, 52, '#5aa84a'],
    [98, 50, '#c0392b'],
  ];
  for (const [x, y, c] of sections) {
    for (let i = 0; i < 6; i++) rect(ctx, x + int(rng, -6, 4), y + int(rng, -3, 3), 4, 3, c);
  }
  // Avocado fan.
  for (let i = 0; i < 4; i++) ellipse(ctx, 84 + i * 3, 46, 2, 5, i % 2 ? '#a8c870' : '#c8e08a');
  for (let i = 0; i < 14; i++) pixel(ctx, int(rng, 52, 108), int(rng, 34, 56), pick(rng, ['#f4f0e6', '#1f1f1f']));
}

export function drawCake(ctx: Ctx, rng: Rng): void {
  const sponge = pick(rng, ['#e8c88a', '#5a3324', '#f0d8b0']);
  const cream = pick(rng, ['#f7f2e6', '#f2c8d8', '#8a4a2a']);
  // Slice seen from the side: layers.
  const x0 = 58;
  const w = 46;
  let y = 30;
  rect(ctx, x0, y, w, 5, cream);
  y += 5;
  for (let i = 0; i < 3; i++) {
    rect(ctx, x0, y, w, 7, sponge);
    y += 7;
    if (i < 2) {
      rect(ctx, x0, y, w, 3, cream);
      y += 3;
    }
  }
  rect(ctx, x0 + w - 2, 30, 2, y - 30, shade(sponge, -0.2));
  // Strawberry and drips.
  ellipse(ctx, x0 + 14, 27, 5, 4, '#c0392b');
  rect(ctx, x0 + 13, 22, 3, 2, '#3f7a3a');
  for (let i = 0; i < 3; i++) rect(ctx, x0 + 6 + i * 14, 35, 2, int(rng, 2, 5), cream);
  // Fork on the plate.
  rect(ctx, 112, 40, 2, 18, '#c8ccd2');
  for (let i = 0; i < 3; i++) rect(ctx, 110 + i * 2, 36, 1, 5, '#c8ccd2');
}

export function drawBreakfast(ctx: Ctx, rng: Rng): void {
  // Two fried eggs.
  for (const [x, y] of [
    [64, 40],
    [86, 50],
  ]) {
    ellipse(ctx, x, y, 12, 8, '#f8f6ee');
    ellipse(ctx, x + 1, y, 4, 4, '#f2a830');
    pixel(ctx, x, y - 2, '#f8d890');
  }
  // Bacon strips.
  for (let i = 0; i < 2; i++) {
    for (let x = 92; x < 120; x++) {
      const y = 32 + i * 6 + Math.round(Math.sin(x / 3) * 1.5);
      rect(ctx, x, y, 1, 3, x % 4 < 2 ? '#b84a3a' : '#e8a080');
    }
  }
  // Toast.
  rrect(ctx, 42, 50, 22, 18, 4, '#b07a3a');
  rrect(ctx, 44, 52, 18, 14, 3, '#e0b070');
  if (chance(rng, 0.5)) rect(ctx, 48, 56, 8, 5, mix('#f7e8a0', '#e0b070', 0.3));
}
