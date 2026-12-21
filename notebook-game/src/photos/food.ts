/** Pixel food for delivery apps: a dish on a plate over a table. */

import { mix, shade } from './color';
import { ellipse, grain, rect, rrect, vignette, type Ctx } from './pixel';
import { chance, int, pick, type Rng } from './rng';
import { PHOTO_H, PHOTO_W } from './scene';

type Dish = 'burger' | 'pizza' | 'sushi' | 'salad' | 'pasta';
const DISHES: Dish[] = ['burger', 'pizza', 'sushi', 'salad', 'pasta'];

const PLATE = '#eceae2';

function drawTable(ctx: Ctx, rng: Rng): void {
  const W = PHOTO_W;
  const H = PHOTO_H;
  const table = pick(rng, ['#8a5a3a', '#b08a5a', '#d8cbb8', '#6b4a35', '#c9a878']);
  for (let y = 0; y < H; y++) rect(ctx, 0, y, W, 1, mix(shade(table, -0.12), table, y / H));
  if (chance(rng, 0.55)) {
    for (let y = 6; y < H; y += 9) rect(ctx, 0, y, W, 1, shade(table, -0.14));
  } else {
    const stripe = shade(table, 0.22);
    for (let x = 0; x < W; x += 14) rect(ctx, x, 0, 2, H, stripe);
    for (let y = 0; y < H; y += 14) rect(ctx, 0, y, W, 2, stripe);
  }
}

function drawPlate(ctx: Ctx, cx: number, cy: number, rx: number, ry: number): void {
  ellipse(ctx, cx + 2, cy + 3, rx + 2, ry + 1, 'rgba(0,0,0,0.3)');
  ellipse(ctx, cx, cy, rx, ry, PLATE);
  ellipse(ctx, cx, cy, rx - 6, ry - 4, shade(PLATE, 0.3));
  ellipse(ctx, cx, cy, rx - 10, ry - 6, '#dcd9cf');
}

function drawBurger(ctx: Ctx, rng: Rng): void {
  type Layer = 'lettuce' | 'cheese' | 'patty' | 'tomato' | 'onion' | 'bacon';
  const pool: Layer[] = ['lettuce', 'cheese', 'patty', 'tomato', 'onion', 'bacon'];
  // Pick 3-5 fillings, always including at least one patty.
  const count = int(rng, 3, 5);
  const fillings: Layer[] = [];
  for (let i = 0; i < count; i++) fillings.push(pick(rng, pool));
  if (!fillings.includes('patty')) fillings[int(rng, 0, fillings.length - 1)] = 'patty';

  const height: Record<Layer, number> = { lettuce: 4, cheese: 3, patty: 8, tomato: 4, onion: 3, bacon: 3 };
  const topBunH = 16;
  const bottomBunH = 8;
  const fillingsH = fillings.reduce((s, l) => s + height[l], 0);
  const startY = Math.max(0, 62 - bottomBunH - fillingsH - topBunH);

  // Top bun.
  ellipse(ctx, 80, startY + 10, 31, 14, '#dfa95c');
  ellipse(ctx, 77, startY + 7, 24, 9, '#ecbd74');
  for (let i = 0; i < 9; i++) {
    ellipse(ctx, int(rng, 56, 104), int(rng, startY + 2, startY + 14), 2, 1, '#f7ead0');
  }

  let y = startY + topBunH;
  for (const layer of fillings) {
    if (layer === 'lettuce') {
      const green = pick(rng, ['#6aa84f', '#7bb35a', '#5f9a48']);
      for (let x = 50; x <= 110; x += 7) ellipse(ctx, x, y + 2, 5, 3, green);
    } else if (layer === 'cheese') {
      const cheese = pick(rng, ['#f2c230', '#f7d44a', '#ffcc33']);
      rect(ctx, 51, y, 58, 3, cheese);
      for (let i = 0; i < 3; i++) rect(ctx, int(rng, 54, 102), y + 2, 4, 2, cheese);
    } else if (layer === 'patty') {
      rrect(ctx, 50, y, 60, 8, 3, '#5a3a26');
      for (let i = 0; i < 10; i++) rect(ctx, int(rng, 54, 104), int(rng, y + 2, y + 5), 3, 1, '#452b1b');
    } else if (layer === 'tomato') {
      for (const tx of [62, 80, 98]) ellipse(ctx, tx, y + 2, 11, 3, pick(rng, ['#d94a3a', '#e05545', '#c83e30']));
      for (const tx of [62, 80, 98]) ellipse(ctx, tx - 2, y + 1, 3, 1, '#f07a6a');
    } else if (layer === 'onion') {
      for (const ox of [64, 82, 100]) {
        ellipse(ctx, ox, y + 1, 8, 2, '#d8c8e0');
        ellipse(ctx, ox, y + 1, 5, 1, '#efe6f2');
      }
    } else if (layer === 'bacon') {
      const bacon = pick(rng, ['#b84a3a', '#c45a40']);
      rect(ctx, 52, y, 56, 2, bacon);
      for (let bx = 54; bx < 106; bx += 6) rect(ctx, bx, y + (bx % 12 === 0 ? 1 : 0), 3, 2, shade(bacon, 0.2));
    }
    y += height[layer];
  }

  // Bottom bun.
  rrect(ctx, 52, y, 56, bottomBunH, 4, '#d9a45a');
}

function drawPizza(ctx: Ctx, rng: Rng): void {
  ellipse(ctx, 80, 47, 45, 27, '#d9a45a');
  ellipse(ctx, 80, 46, 39, 23, '#b53a2a');
  ellipse(ctx, 80, 46, 36, 21, '#f0c64a');
  // Cheese blotches.
  for (let i = 0; i < 14; i++) {
    ellipse(ctx, int(rng, 52, 108), int(rng, 32, 60), int(rng, 3, 5), int(rng, 2, 3), '#f7d672');
  }
  // Pepperoni.
  for (let i = 0; i < 11; i++) {
    const ang = rng() * Math.PI * 2;
    const rad = Math.sqrt(rng());
    const px = Math.round(80 + Math.cos(ang) * rad * 28);
    const py = Math.round(46 + Math.sin(ang) * rad * 15);
    ellipse(ctx, px, py, int(rng, 3, 4), int(rng, 2, 3), '#96301f');
    ellipse(ctx, px - 1, py - 1, 1, 1, '#b8442c');
  }
  // Basil.
  for (let i = 0; i < 5; i++) ellipse(ctx, int(rng, 58, 102), int(rng, 36, 56), 2, 1, '#3f7a3a');
}

function drawSushi(ctx: Ctx, rng: Rng): void {
  const fillings = ['#e8743a', '#c0392b', '#7fae4a', '#f2d24a', '#e8b08a'];
  const rolls = 4;
  for (let i = 0; i < rolls; i++) {
    const x = 36 + i * 22;
    const y = 46 + (i % 2 === 0 ? 0 : 3);
    ellipse(ctx, x, y, 10, 10, '#23262a');
    ellipse(ctx, x, y, 8, 8, '#f4f0e6');
    ellipse(ctx, x, y, 4, 4, pick(rng, fillings));
    ellipse(ctx, x - 3, y - 3, 2, 1, '#ffffff');
  }
  // Soy dish and wasabi.
  ellipse(ctx, 126, 60, 10, 6, '#3a2c22');
  ellipse(ctx, 126, 60, 8, 4, '#1b1410');
  ellipse(ctx, 28, 62, 5, 4, '#8fae4a');
}

function drawSalad(ctx: Ctx, rng: Rng): void {
  // Bowl.
  ellipse(ctx, 80, 48, 42, 25, '#dcd9cf');
  ellipse(ctx, 80, 45, 36, 19, '#f4f2ea');
  // Leaves.
  const greens = ['#4f8a3d', '#6aa84f', '#3f7a3a', '#86b85a'];
  for (let i = 0; i < 26; i++) {
    const ang = rng() * Math.PI * 2;
    const rad = Math.sqrt(rng());
    ellipse(ctx, 80 + Math.cos(ang) * rad * 30, 44 + Math.sin(ang) * rad * 13, int(rng, 5, 9), int(rng, 4, 6), pick(rng, greens));
  }
  // Tomato, cucumber, egg.
  for (let i = 0; i < 5; i++) {
    ellipse(ctx, int(rng, 58, 102), int(rng, 34, 52), 4, 3, '#c0392b');
  }
  for (let i = 0; i < 4; i++) {
    ellipse(ctx, int(rng, 58, 102), int(rng, 34, 52), 3, 2, '#a9d18e');
  }
  ellipse(ctx, 86, 42, 7, 5, '#f6f2e6');
  ellipse(ctx, 86, 42, 3, 2, '#f2c230');
}

function drawPasta(ctx: Ctx, rng: Rng): void {
  // Nest.
  ellipse(ctx, 80, 45, 36, 18, '#d9b04a');
  const tones = ['#e8c95a', '#f0d36a', '#d2a83e', '#e3bd50'];
  for (let i = 0; i < 18; i++) {
    const ang = rng() * Math.PI * 2;
    const rad = Math.sqrt(rng());
    ellipse(ctx, 80 + Math.cos(ang) * rad * 28, 45 + Math.sin(ang) * rad * 13, int(rng, 4, 8), int(rng, 2, 3), pick(rng, tones));
  }
  // Sauce and meatballs.
  ellipse(ctx, 80, 43, 15, 8, '#b83a2a');
  ellipse(ctx, 80, 42, 11, 5, '#cf4a32');
  for (const [mx, my] of [
    [64, 50],
    [74, 55],
    [96, 51],
  ] as const) {
    const ox = int(rng, -3, 3);
    ellipse(ctx, mx + ox, my, 6, 5, '#6b4226');
    ellipse(ctx, mx + ox - 2, my - 2, 2, 1, '#8a5a38');
  }
  for (let i = 0; i < 4; i++) ellipse(ctx, int(rng, 68, 92), int(rng, 34, 46), 2, 1, '#3f7a3a');
}

export function drawFood(ctx: Ctx, rng: Rng): void {
  const W = PHOTO_W;
  const H = PHOTO_H;
  drawTable(ctx, rng);
  drawPlate(ctx, 80, 48, 56, 29);

  const dish = pick(rng, DISHES);
  if (dish === 'burger') drawBurger(ctx, rng);
  else if (dish === 'pizza') drawPizza(ctx, rng);
  else if (dish === 'sushi') drawSushi(ctx, rng);
  else if (dish === 'salad') drawSalad(ctx, rng);
  else drawPasta(ctx, rng);

  grain(ctx, W, H, rng, 5);
  vignette(ctx, W, H, 0.22);
}
