/** Storefronts: restaurant, cafe, market, bakery, bar, pharmacy and laundromat. */

import { shade } from './color';
import {
  drawAwning,
  drawDoor,
  drawShopWindow,
  drawSidewalk,
  drawSign,
  glow,
  SIGN_COLORS,
  streetFrame,
  type PlaceCtx,
} from './placeParts';
import { ellipse, rect, rrect } from './pixel';
import { chance, int, pick } from './rng';

const GROUND = 72;

function frame(pc: PlaceCtx): { x0: number; x1: number; roof: number; mid: number } {
  const x0 = int(pc.rng, 4, 18);
  const x1 = 160 - int(pc.rng, 4, 18);
  const roof = int(pc.rng, 4, 12);
  streetFrame(pc, x0, x1, roof, GROUND);
  return { x0, x1, roof, mid: Math.round((x0 + x1) / 2) };
}

function tableSilhouette(pc: PlaceCtx) {
  return (x: number, y: number, w: number, h: number) => {
    rect(pc.ctx, x + Math.floor(w / 2) - 6, y + h - 10, 12, 2, '#6b4a30');
    rect(pc.ctx, x + Math.floor(w / 2) - 1, y + h - 8, 2, 8, '#6b4a30');
  };
}

export function drawRestaurant(pc: PlaceCtx): void {
  const { rng } = pc;
  const f = frame(pc);
  drawSign(pc, f.mid, f.roof + 6, pick(rng, ['DINER', 'GRILL', 'BISTRO', 'NOODLES', 'TACOS', 'PIZZA', 'SUSHI', 'KITCHEN']), pick(rng, SIGN_COLORS));
  drawAwning(pc, f.roof + 24, f.x0 + 6, f.x1 - 6);
  drawShopWindow(pc, f.x0 + 10, 46, f.mid - f.x0 - 26, 20, tableSilhouette(pc));
  drawDoor(pc, f.mid - 11, 44, 22, GROUND - 44, pick(rng, ['#6b4a30', '#4a3a2a', '#2f5a6a']));
  drawShopWindow(pc, f.mid + 16, 46, f.x1 - f.mid - 26, 20, tableSilhouette(pc));
  drawSidewalk(pc, GROUND);
  if (chance(rng, 0.5)) {
    // Menu board on the sidewalk.
    const bx = int(rng, 16, 130);
    rect(pc.ctx, bx, GROUND + 2, 10, 10, '#2a2f2c');
    rect(pc.ctx, bx + 2, GROUND + 4, 6, 1, '#d8d8cc');
    rect(pc.ctx, bx + 2, GROUND + 7, 5, 1, '#d8d8cc');
  }
}

export function drawCafe(pc: PlaceCtx): void {
  const { ctx, rng } = pc;
  const f = frame(pc);
  drawSign(pc, f.mid, f.roof + 6, pick(rng, ['CAFE', 'COFFEE', 'ESPRESSO', 'BEANS']), pick(rng, SIGN_COLORS));
  drawAwning(pc, f.roof + 26, f.x0 + 12, f.x1 - 12);
  drawShopWindow(pc, f.x0 + 14, 48, 44, 20, (x, y, _w, h) => {
    for (let i = 0; i < 3; i++) ellipse(ctx, x + 8 + i * 14, y + h - 6, 3, 2, '#f4f0e6');
  });
  drawDoor(pc, f.x1 - 44, 46, 22, GROUND - 46, pick(rng, ['#3f6b4a', '#6b4a30', '#2f4a6a']));
  drawSidewalk(pc, GROUND);
  // Outdoor table with cups.
  const tx = int(rng, 40, 120);
  ellipse(ctx, tx, GROUND + 6, 10, 3, '#e8e2d4');
  rect(ctx, tx - 1, GROUND + 8, 2, 6, '#3a3a3e');
  rect(ctx, tx - 3, GROUND + 3, 2, 2, '#5a3a26');
  rect(ctx, tx + 2, GROUND + 3, 2, 2, '#5a3a26');
}

export function drawMarket(pc: PlaceCtx): void {
  const { ctx, rng } = pc;
  const f = frame(pc);
  drawSign(pc, f.mid, f.roof + 6, pick(rng, ['MARKET', 'GROCERY', 'FRESH']), pick(rng, SIGN_COLORS));
  drawAwning(pc, f.roof + 24, f.x0 + 4, f.x1 - 4);
  const fx = f.x0 + 8;
  const fw = f.x1 - f.x0 - 16;
  drawShopWindow(pc, fx, 46, fw, GROUND - 46, (x, y, w, h) => {
    for (let sx = x + 8; sx < x + w; sx += 24) rect(ctx, sx, y, 2, h, '#6b4a30');
    rect(ctx, x, y + 10, w, 2, '#6b4a30');
    for (let px = x + 4; px < x + w - 2; px += 7) {
      ellipse(ctx, px, y + 6, 2, 2, pick(rng, ['#c0392b', '#e07a3a', '#6aa84f', '#d9a520']));
      ellipse(ctx, px + 2, y + 17, 2, 2, pick(rng, ['#c0392b', '#e07a3a', '#6aa84f', '#d9a520']));
    }
  });
  drawSidewalk(pc, GROUND);
  for (let i = 0; i < int(rng, 2, 3); i++) {
    const cx = 14 + i * 46 + int(rng, 0, 6);
    rrect(ctx, cx, GROUND + 3, 30, 9, 2, '#a8763e');
    for (let k = 0; k < 5; k++) ellipse(ctx, cx + 4 + k * 6, GROUND + 3, 3, 2, pick(rng, ['#c0392b', '#e07a3a', '#6aa84f', '#d9a520']));
  }
}

export function drawBakery(pc: PlaceCtx): void {
  const { ctx, rng } = pc;
  const f = frame(pc);
  drawSign(pc, f.mid, f.roof + 6, pick(rng, ['BAKERY', 'BREAD', 'PASTRY']), pick(rng, ['#c98a2a', '#7a2a4a', '#5a3a26']));
  drawAwning(pc, f.roof + 24, f.x0 + 8, f.x1 - 8, pick(rng, ['#e8a0b0', '#c98a2a', '#7a4a8a']));
  drawShopWindow(pc, f.x0 + 10, 44, f.x1 - f.x0 - 50, 24, (x, y, w, h) => {
    rect(ctx, x, y + 11, w, 1, '#8a6a45');
    for (let bx = x + 4; bx < x + w - 6; bx += 10) {
      ellipse(ctx, bx + 3, y + 8, 4, 3, '#c98a4a');
      ellipse(ctx, bx + 3, y + h - 7, 4, 2, pick(rng, ['#e8b870', '#f2c8d8', '#8a4a2a']));
    }
  });
  drawDoor(pc, f.x1 - 32, 44, 20, GROUND - 44, '#5a3a26');
  drawSidewalk(pc, GROUND);
}

export function drawBar(pc: PlaceCtx): void {
  const { ctx, rng } = pc;
  const f = frame(pc);
  const wall = shade('#3a2a2a', 0);
  rect(ctx, f.x0, f.roof + 3, f.x1 - f.x0 - 2, GROUND - f.roof - 3, wall);
  drawSign(pc, f.mid, f.roof + 8, pick(rng, ['BAR', 'PUB', 'LOUNGE', 'TAVERN']), '#1f1a22', true);
  drawShopWindow(pc, f.x0 + 12, 40, f.mid - f.x0 - 26, 22, (x, y, w, h) => {
    rect(ctx, x, y + h - 8, w, 8, '#6b3a22');
    for (let i = 0; i < 3; i++) rect(ctx, x + 6 + i * 8, y + h - 14, 3, 6, '#c9963c');
  });
  drawDoor(pc, f.mid - 10, 42, 20, GROUND - 42, '#2a1f1a');
  drawShopWindow(pc, f.mid + 16, 40, f.x1 - f.mid - 28, 22);
  drawSidewalk(pc, GROUND);
}

export function drawPharmacy(pc: PlaceCtx): void {
  const { ctx, rng } = pc;
  const f = frame(pc);
  drawSign(pc, f.mid - 8, f.roof + 6, 'PHARMACY', '#2f7a4a');
  // Green cross.
  const cx = f.x1 - 18;
  const cy = f.roof + 13;
  rect(ctx, cx - 6, cy - 2, 13, 5, '#3fae5a');
  rect(ctx, cx - 2, cy - 6, 5, 13, '#3fae5a');
  glow(pc, () => {
    ellipse(ctx, cx, cy, 11, 11, 'rgba(90,255,140,0.18)');
    rect(ctx, cx - 6, cy - 2, 13, 5, '#7fff9a');
    rect(ctx, cx - 2, cy - 6, 5, 13, '#7fff9a');
  });
  drawShopWindow(pc, f.x0 + 10, 40, f.x1 - f.x0 - 50, GROUND - 46, (x, y, w, h) => {
    for (let sy = y + 6; sy < y + h; sy += 8) {
      rect(ctx, x, sy, w, 1, '#c8ccd2');
      for (let bx = x + 3; bx < x + w - 3; bx += 5) rect(ctx, bx, sy - 4, 3, 4, pick(rng, ['#f4f0e6', '#c0392b', '#2f6fb5', '#3fae5a']));
    }
  });
  drawDoor(pc, f.x1 - 32, 42, 20, GROUND - 42, '#c8ccd2');
  drawSidewalk(pc, GROUND);
}

export function drawLaundromat(pc: PlaceCtx): void {
  const { ctx, rng } = pc;
  const f = frame(pc);
  drawSign(pc, f.mid, f.roof + 6, pick(rng, ['LAUNDRY', 'WASH']), pick(rng, ['#2f6fb5', '#2f8f9a']));
  drawShopWindow(pc, f.x0 + 8, 36, f.x1 - f.x0 - 18, GROUND - 40, (x, y, w, h) => {
    for (let mx = x + 4; mx < x + w - 14; mx += 18) {
      rect(ctx, mx, y + h - 18, 14, 18, '#e8e4dc');
      ellipse(ctx, mx + 7, y + h - 9, 5, 5, '#3a4a5a');
      ellipse(ctx, mx + 7, y + h - 9, 3, 3, '#8ab0d0');
    }
  });
  drawSidewalk(pc, GROUND);
}
