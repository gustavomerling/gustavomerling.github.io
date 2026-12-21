/** Pixel food for delivery apps: a dish on a plate, bowl or board over a table, with sides. */

import { mix, shade } from './color';
import { drawBurger, drawPasta, drawPizza, drawSalad, drawSushi } from './dishesClassic';
import { drawBreakfast, drawCake, drawDumplings, drawHotdog, drawPancakes, drawPoke, drawRamen, drawSteak, drawTacos } from './dishesMore';
import { PHOTO_H, PHOTO_W } from './frame';
import { ellipse, grain, rect, rrect, vignette, type Ctx } from './pixel';
import { chance, int, pick, type Rng } from './rng';

type Container = 'plate' | 'bowl' | 'board' | 'small';

interface Dish {
  draw: (ctx: Ctx, rng: Rng) => void;
  containers: Container[];
}

const DISHES: Dish[] = [
  { draw: drawBurger, containers: ['plate', 'board'] },
  { draw: drawPizza, containers: ['plate', 'board'] },
  { draw: drawSushi, containers: ['plate', 'board'] },
  { draw: drawSalad, containers: ['plate'] },
  { draw: drawPasta, containers: ['plate'] },
  { draw: drawRamen, containers: ['bowl'] },
  { draw: drawTacos, containers: ['plate', 'board'] },
  { draw: drawHotdog, containers: ['plate', 'board'] },
  { draw: drawSteak, containers: ['plate', 'board'] },
  { draw: drawPancakes, containers: ['plate'] },
  { draw: drawDumplings, containers: ['plate', 'board'] },
  { draw: drawPoke, containers: ['bowl'] },
  { draw: drawCake, containers: ['small'] },
  { draw: drawBreakfast, containers: ['plate'] },
];

const PLATE = '#eceae2';

function drawTable(ctx: Ctx, rng: Rng): void {
  const table = pick(rng, ['#8a5a3a', '#b08a5a', '#d8cbb8', '#6b4a35', '#c9a878', '#3a3a3e', '#e8e4dc']);
  for (let y = 0; y < PHOTO_H; y++) rect(ctx, 0, y, PHOTO_W, 1, mix(shade(table, -0.12), table, y / PHOTO_H));
  const pattern = pick(rng, ['planks', 'check', 'plain'] as const);
  if (pattern === 'planks') {
    for (let y = 6; y < PHOTO_H; y += 9) rect(ctx, 0, y, PHOTO_W, 1, shade(table, -0.14));
  } else if (pattern === 'check') {
    const stripe = pick(rng, ['#c0392b', '#2f6fb5', '#3f7a4a', shade(table, 0.22)]);
    for (let x = 0; x < PHOTO_W; x += 14) rect(ctx, x, 0, 5, PHOTO_H, mix(table, stripe, 0.45));
    for (let y = 0; y < PHOTO_H; y += 14) rect(ctx, 0, y, PHOTO_W, 5, mix(table, stripe, 0.45));
  }
}

function drawContainer(ctx: Ctx, kind: Container, rng: Rng): void {
  if (kind === 'plate') {
    ellipse(ctx, 82, 51, 58, 30, 'rgba(0,0,0,0.3)');
    ellipse(ctx, 80, 48, 56, 29, PLATE);
    ellipse(ctx, 80, 48, 50, 25, shade(PLATE, 0.3));
    ellipse(ctx, 80, 48, 46, 23, '#dcd9cf');
  } else if (kind === 'small') {
    ellipse(ctx, 82, 51, 44, 22, 'rgba(0,0,0,0.3)');
    ellipse(ctx, 80, 48, 42, 21, PLATE);
    ellipse(ctx, 80, 48, 36, 17, '#dcd9cf');
  } else if (kind === 'bowl') {
    const bowl = pick(rng, ['#2a2a2e', '#f1ece0', '#b5442e', '#2f4a6a']);
    ellipse(ctx, 82, 52, 46, 26, 'rgba(0,0,0,0.3)');
    ellipse(ctx, 80, 50, 44, 26, shade(bowl, -0.2));
    ellipse(ctx, 80, 45, 42, 20, bowl);
    ellipse(ctx, 80, 45, 37, 17, shade(bowl, -0.35));
  } else {
    const wood = pick(rng, ['#b07a4a', '#c9965a', '#8a5a3a']);
    rrect(ctx, 22, 22, 120, 54, 6, 'rgba(0,0,0,0.3)');
    rrect(ctx, 18, 18, 124, 54, 6, wood);
    for (let y = 24; y < 70; y += 6) rect(ctx, 24, y, 112, 1, shade(wood, -0.12));
    rrect(ctx, 136, 40, 12, 8, 3, shade(wood, -0.1));
  }
}

function drawSides(ctx: Ctx, rng: Rng): void {
  if (chance(rng, 0.45)) {
    // Drink glass at the right edge.
    const liquid = pick(rng, ['#3a1f12', '#f2a030', '#e8b848', '#c8dce8', '#b5302a']);
    const x = int(rng, 142, 148);
    rect(ctx, x, 8, 14, 30, 'rgba(255,255,255,0.35)');
    rect(ctx, x + 1, 14, 12, 23, liquid);
    if (liquid === '#e8b848') rect(ctx, x + 1, 12, 12, 3, '#f7f2e6');
    rect(ctx, x + 2, 15, 1, 20, 'rgba(255,255,255,0.4)');
  }
  if (chance(rng, 0.4)) {
    // Fork and knife on the left.
    rect(ctx, 6, 26, 2, 40, '#c8ccd2');
    for (let i = 0; i < 3; i++) rect(ctx, 4 + i * 2, 20, 1, 7, '#c8ccd2');
    rrect(ctx, 12, 20, 3, 46, 1, '#d8dce0');
  }
}

export function drawFood(ctx: Ctx, rng: Rng): void {
  drawTable(ctx, rng);
  const dish = pick(rng, DISHES);
  drawSides(ctx, rng);
  drawContainer(ctx, pick(rng, dish.containers), rng);
  dish.draw(ctx, rng);
  grain(ctx, PHOTO_W, PHOTO_H, rng, 5);
  vignette(ctx, PHOTO_W, PHOTO_H, 0.22);
}
