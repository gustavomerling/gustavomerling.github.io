/** Hair, caps and beanies, in two layers: behind the head and over the forehead. */

import { mix, shade } from './color';
import type { HeadBox } from './headBox';
import type { Person } from './person';
import { ellipse, pixel, rect, rrect, type Ctx } from './pixel';

/** Dome over the top of the head, ending above the brows. */
function cap(ctx: Ctx, b: HeadBox, color: string, grow = 0): void {
  ellipse(ctx, b.cx, b.cy - b.h(0.86), b.fw + 1 + grow, b.h(0.44) + grow, color);
}

/** Short hair over the temples, down toward the ears. */
function temples(ctx: Ctx, b: HeadBox, color: string, len = 0.42): void {
  const w = b.u1(3);
  rect(ctx, b.cx - b.fw - 1, b.cy - b.h(0.66), w, b.h(len + 0.24), color);
  rect(ctx, b.cx + b.fw - w + 2, b.cy - b.h(0.66), w, b.h(len + 0.24), color);
}

function highlight(ctx: Ctx, b: HeadBox, color: string): void {
  if (b.k < 0.5) return;
  rect(ctx, b.cx - b.u(6), b.cy - b.h(1.05), b.u1(5), b.u1(1), shade(color, 0.18));
}

/** Layer drawn before the face (long hair falling behind, buns, afro volume). */
export function drawHairBack(ctx: Ctx, p: Person, b: HeadBox): void {
  const c = p.hair;
  const dark = shade(c, -0.18);
  switch (p.hairStyle) {
    case 'long':
      rrect(ctx, b.cx - b.fw - b.u1(3), b.cy - b.h(0.4), b.fw * 2 + b.u1(3) * 2 + 1, b.h(1.75), b.u(4), dark);
      break;
    case 'bob':
      rrect(ctx, b.cx - b.fw - b.u1(2), b.cy - b.h(0.5), b.fw * 2 + b.u1(2) * 2 + 1, b.h(1.2), b.u(3), dark);
      break;
    case 'bun':
      ellipse(ctx, b.cx, b.cy - b.fh - b.u(4), b.u1(6), b.u1(5), c);
      ellipse(ctx, b.cx + b.u(2), b.cy - b.fh - b.u(3), b.u1(3), b.u1(2), dark);
      break;
    case 'ponytail':
      ellipse(ctx, b.cx + b.fw + b.u1(2), b.cy + b.h(0.15), b.u1(4), b.h(0.75), dark);
      break;
    case 'afro':
      ellipse(ctx, b.cx, b.cy - b.h(0.3), b.fw + b.u1(7), b.fh + b.u1(3), c);
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        pixel(ctx, b.cx + Math.cos(a) * (b.fw + b.u(4)), b.cy - b.h(0.3) + Math.sin(a) * (b.fh), dark);
      }
      break;
    case 'curly':
      for (const [dx, dy] of [
        [-1, 0.1],
        [1, 0.1],
        [-0.9, -0.4],
        [0.9, -0.4],
      ] as const) {
        ellipse(ctx, b.cx + dx * b.fw, b.cy + dy * b.fh, b.u1(5), b.u1(6), dark);
      }
      break;
    default:
      break;
  }
}

/** Layer drawn after the face (hairline, fringe, side curtains, hats). */
export function drawHairFront(ctx: Ctx, p: Person, b: HeadBox): void {
  const c = p.hair;
  const dark = shade(c, -0.22);
  switch (p.hairStyle) {
    case 'short':
      cap(ctx, b, c);
      temples(ctx, b, c);
      rect(ctx, b.cx - b.fw + b.u1(3), b.cy - b.h(0.62), b.fw * 2 - b.u1(3) * 2, b.u1(2), c);
      highlight(ctx, b, c);
      break;
    case 'buzz': {
      const fuzz = mix(p.skin, c, 0.6);
      cap(ctx, b, fuzz, -1);
      temples(ctx, b, fuzz, 0.3);
      break;
    }
    case 'sidepart':
      cap(ctx, b, c, 1);
      temples(ctx, b, c);
      ellipse(ctx, b.cx + b.u(3), b.cy - b.h(0.58), Math.round(b.fw * 0.72), b.h(0.2), c);
      rect(ctx, b.cx - b.u(5), b.cy - b.h(1.02), b.u1(1), b.h(0.3), dark);
      highlight(ctx, b, c);
      break;
    case 'spiky':
      cap(ctx, b, c);
      temples(ctx, b, c, 0.3);
      for (let i = -3; i <= 3; i++) {
        const x = b.cx + Math.round((i * b.fw) / 3.5);
        const tall = b.u1(4) + (i % 2 === 0 ? b.u(2) : 0);
        for (let s = 0; s < tall; s++) {
          const w = Math.max(1, Math.round(((tall - s) / tall) * b.u1(3)));
          rect(ctx, x - Math.floor(w / 2), b.cy - b.h(1.2) - s, w, 1, c);
        }
      }
      break;
    case 'long':
      cap(ctx, b, c, 1);
      rect(ctx, b.cx - b.fw + b.u1(2), b.cy - b.h(0.66), b.fw * 2 - b.u1(2) * 2, b.u1(3), c);
      ellipse(ctx, b.cx - b.fw, b.cy + b.h(0.2), b.u1(4), b.h(0.9), c);
      ellipse(ctx, b.cx + b.fw, b.cy + b.h(0.2), b.u1(4), b.h(0.9), c);
      highlight(ctx, b, c);
      break;
    case 'bob':
      cap(ctx, b, c, 1);
      // Straight bangs down to the brows.
      rect(ctx, b.cx - b.fw, b.cy - b.h(0.82), b.fw * 2 + 1, b.h(0.34), c);
      rect(ctx, b.cx - b.fw, b.cy - b.h(0.5), b.fw * 2 + 1, b.u1(1), dark);
      ellipse(ctx, b.cx - b.fw, b.cy + b.h(0.05), b.u1(3), b.h(0.6), c);
      ellipse(ctx, b.cx + b.fw, b.cy + b.h(0.05), b.u1(3), b.h(0.6), c);
      break;
    case 'bun':
    case 'ponytail':
      cap(ctx, b, c, -1);
      temples(ctx, b, c, 0.3);
      highlight(ctx, b, c);
      break;
    case 'curly': {
      const spots: [number, number, number][] = [
        [-0.75, -0.55, 5],
        [-0.35, -0.95, 6],
        [0.2, -1.0, 6],
        [0.7, -0.7, 5],
        [-0.95, -0.15, 4],
        [0.95, -0.15, 4],
      ];
      for (const [dx, dy, r] of spots) ellipse(ctx, b.cx + dx * b.fw, b.cy + dy * b.fh, b.u1(r), b.u1(r), c);
      for (const [dx, dy, r] of spots) {
        ellipse(ctx, b.cx + dx * b.fw + b.u(2), b.cy + dy * b.fh + b.u(2), b.u1(r - 4), b.u1(r - 4), dark);
      }
      break;
    }
    case 'afro':
      cap(ctx, b, c, 1);
      temples(ctx, b, c, 0.3);
      break;
    case 'bald':
      rect(ctx, b.cx - b.fw - 1, b.cy - b.h(0.35), b.u1(2), b.h(0.4), c);
      rect(ctx, b.cx + b.fw, b.cy - b.h(0.35), b.u1(2), b.h(0.4), c);
      if (b.k >= 0.5) rect(ctx, b.cx - b.u(5), b.cy - b.h(0.85), b.u1(4), b.u1(1), shade(p.skin, 0.25));
      break;
    case 'cap': {
      const hat = p.hatColor;
      temples(ctx, b, c, 0.25);
      ellipse(ctx, b.cx, b.cy - b.h(0.78), b.fw + 1, b.h(0.52), hat);
      rect(ctx, b.cx - b.fw - 1, b.cy - b.h(0.55), b.fw * 2 + 3, b.u1(3), shade(hat, -0.28));
      rect(ctx, b.cx - b.u(2), b.cy - b.h(1.28), b.u1(4), b.u1(1), shade(hat, 0.3));
      if (b.k >= 0.6) rect(ctx, b.cx - b.u(5), b.cy - b.h(1.0), b.u1(3), b.u1(1), shade(hat, 0.2));
      break;
    }
    case 'beanie': {
      const hat = p.hatColor;
      temples(ctx, b, c, 0.25);
      ellipse(ctx, b.cx, b.cy - b.h(0.74), b.fw + 2, b.h(0.6), hat);
      const bandY = b.cy - b.h(0.6);
      rect(ctx, b.cx - b.fw - 2, bandY, b.fw * 2 + 5, b.u1(4), shade(hat, -0.18));
      if (b.k >= 0.6) {
        for (let x = b.cx - b.fw; x <= b.cx + b.fw; x += 2) rect(ctx, x, bandY, 1, b.u1(4), shade(hat, -0.3));
      }
      break;
    }
  }
}
