/** Pixel avatar: layered background, shoulders, head, hair, face and optional glasses. */

import { mix, shade } from './color';
import { BACKS, EYES, HAIRS, SHIRTS, SKINS } from './palette';
import { ellipse, grain, outline, rect, vignette, type Ctx } from './pixel';
import { chance, pick, type Rng } from './rng';

export const AVATAR_SIZE = 64;

const HAIR_STYLES = ['short', 'long', 'bald', 'bun', 'curly', 'cap'] as const;

function drawHair(ctx: Ctx, style: (typeof HAIR_STYLES)[number], hair: string, cap: string): void {
  const dark = shade(hair, -0.2);
  switch (style) {
    case 'short':
      ellipse(ctx, 32, 18, 14, 9, hair);
      rect(ctx, 18, 20, 3, 8, hair);
      rect(ctx, 43, 20, 3, 8, hair);
      rect(ctx, 21, 17, 22, 3, hair);
      break;
    case 'long':
      ellipse(ctx, 32, 18, 15, 10, hair);
      ellipse(ctx, 18, 34, 4, 14, hair);
      ellipse(ctx, 46, 34, 4, 14, hair);
      rect(ctx, 20, 16, 24, 4, hair);
      break;
    case 'bald':
      rect(ctx, 18, 25, 2, 6, hair);
      rect(ctx, 44, 25, 2, 6, hair);
      break;
    case 'bun':
      ellipse(ctx, 32, 7, 6, 5, hair);
      ellipse(ctx, 32, 18, 14, 9, hair);
      rect(ctx, 18, 20, 3, 7, hair);
      rect(ctx, 43, 20, 3, 7, hair);
      break;
    case 'curly': {
      const spots: [number, number, number][] = [
        [20, 20, 6],
        [27, 13, 7],
        [36, 12, 7],
        [43, 18, 6],
        [19, 28, 4],
        [45, 28, 4],
      ];
      for (const [x, y, r] of spots) ellipse(ctx, x, y, r, r, hair);
      for (const [x, y, r] of spots) ellipse(ctx, x + 2, y + 2, Math.max(1, r - 4), Math.max(1, r - 4), dark);
      break;
    }
    case 'cap': {
      ellipse(ctx, 32, 16, 14, 9, cap);
      rect(ctx, 18, 19, 28, 3, shade(cap, -0.25));
      rect(ctx, 29, 8, 6, 2, shade(cap, 0.3));
      break;
    }
  }
}

export function drawAvatar(ctx: Ctx, rng: Rng): void {
  const W = AVATAR_SIZE;
  const H = AVATAR_SIZE;

  const skin = pick(rng, SKINS);
  const hair = pick(rng, HAIRS);
  const shirt = pick(rng, SHIRTS);
  const back = pick(rng, BACKS);
  const eye = pick(rng, EYES);
  const cap = pick(rng, SHIRTS);
  const style = pick(rng, HAIR_STYLES);

  // Background: vertical gradient, optional soft circle.
  const backDark = shade(back, -0.18);
  for (let y = 0; y < H; y++) rect(ctx, 0, y, W, 1, mix(back, backDark, y / (H - 1)));
  if (chance(rng, 0.55)) ellipse(ctx, 32, 30, 21, 21, shade(back, 0.16));

  // Shoulders and collar.
  ellipse(ctx, 32, 69, 27, 15, shirt);
  rect(ctx, 25, 50, 14, 5, shade(shirt, -0.22));
  ellipse(ctx, 32, 52, 6, 5, shade(skin, -0.12));

  // Neck and ears.
  rect(ctx, 28, 41, 8, 10, shade(skin, -0.15));
  ellipse(ctx, 18, 31, 3, 4, shade(skin, -0.08));
  ellipse(ctx, 46, 31, 3, 4, shade(skin, -0.08));

  // Head: shaded base, then lighter upper-left side.
  ellipse(ctx, 32, 30, 13, 16, shade(skin, -0.1));
  ellipse(ctx, 31, 29, 12, 15, skin);

  drawHair(ctx, style, hair, cap);

  // Brows and eyes.
  const brow = shade(hair, -0.15);
  rect(ctx, 24, 24, 5, 2, brow);
  rect(ctx, 35, 24, 5, 2, brow);
  rect(ctx, 24, 27, 5, 3, '#f6f2ea');
  rect(ctx, 35, 27, 5, 3, '#f6f2ea');
  rect(ctx, 26, 28, 2, 2, eye);
  rect(ctx, 37, 28, 2, 2, eye);

  // Nose.
  rect(ctx, 32, 31, 2, 4, shade(skin, -0.2));

  // Mouth.
  const lip = shade(skin, -0.38);
  const mouth = pick(rng, ['smile', 'neutral', 'open'] as const);
  if (mouth === 'smile') {
    rect(ctx, 29, 39, 6, 1, lip);
    rect(ctx, 28, 38, 1, 1, lip);
    rect(ctx, 35, 38, 1, 1, lip);
  } else if (mouth === 'open') {
    rect(ctx, 29, 38, 6, 2, '#5a2a2a');
  } else {
    rect(ctx, 29, 38, 6, 1, lip);
  }

  // Optional glasses.
  if (chance(rng, 0.22)) {
    const frame = '#2a2a2e';
    outline(ctx, 23, 25, 9, 7, frame);
    outline(ctx, 33, 25, 9, 7, frame);
    rect(ctx, 32, 27, 1, 1, frame);
  }

  grain(ctx, W, H, rng, 6);
  vignette(ctx, W, H, 0.18);
}
