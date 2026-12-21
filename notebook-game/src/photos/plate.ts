/** License plates: random plate text and the readable plate drawing. */

import { drawPixelText, pixelTextWidth } from './bitmapFont';
import { rect, rrect, type Ctx } from './pixel';
import { int, type Rng } from './rng';

const LETTERS = 'ABCDEFGHJKLMNPRSTUVWXYZ';

export function randomPlate(rng: Rng): string {
  const l = () => LETTERS[int(rng, 0, LETTERS.length - 1)];
  return `${l()}${l()}${l()}-${int(rng, 0, 9)}${int(rng, 0, 9)}${int(rng, 0, 9)}${int(rng, 0, 9)}`;
}

export const PLATE_H = 9;

export function plateWidth(text: string): number {
  return pixelTextWidth(text) + 6;
}

/** Plate centered on cx with its top at y. */
export function drawPlate(ctx: Ctx, cx: number, y: number, text: string): void {
  const w = plateWidth(text);
  const x = Math.round(cx - w / 2);
  rrect(ctx, x, y, w, PLATE_H, 1, '#2a2a2e');
  rect(ctx, x + 1, y + 1, w - 2, PLATE_H - 2, '#f1efe6');
  rect(ctx, x + 1, y + 1, w - 2, 1, '#2f5fa8');
  drawPixelText(ctx, text, x + 3, y + 3, '#1f1f24');
}
