/** 3 x 5 pixel font for the photo date stamp. */

import type { Ctx } from './pixel';
import { rect } from './pixel';

const GLYPHS: Record<string, string[]> = {
  '0': ['111', '101', '101', '101', '111'],
  '1': ['010', '110', '010', '010', '111'],
  '2': ['111', '001', '111', '100', '111'],
  '3': ['111', '001', '111', '001', '111'],
  '4': ['101', '101', '111', '001', '001'],
  '5': ['111', '100', '111', '001', '111'],
  '6': ['111', '100', '111', '101', '111'],
  '7': ['111', '001', '010', '010', '010'],
  '8': ['111', '101', '111', '101', '111'],
  '9': ['111', '101', '111', '001', '111'],
  '/': ['001', '001', '010', '100', '100'],
  ' ': ['000', '000', '000', '000', '000'],
};

export const GLYPH_W = 3;
export const GLYPH_H = 5;
export const GLYPH_GAP = 1;

export function drawPixelText(ctx: Ctx, text: string, x: number, y: number, color: string): void {
  let cx = x;
  for (const ch of text) {
    const glyph = GLYPHS[ch] ?? GLYPHS[' '];
    for (let gy = 0; gy < GLYPH_H; gy++) {
      for (let gx = 0; gx < GLYPH_W; gx++) {
        if (glyph[gy][gx] === '1') rect(ctx, cx + gx, y + gy, 1, 1, color);
      }
    }
    cx += GLYPH_W + GLYPH_GAP;
  }
}

export function pixelTextWidth(text: string): number {
  return text.length * (GLYPH_W + GLYPH_GAP) - GLYPH_GAP;
}
