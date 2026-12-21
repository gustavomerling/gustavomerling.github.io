/** Front view of a car model, with a readable plate on the bumper. */

import { drawPixelTextCentered } from './bitmapFont';
import { mix, shade } from './color';
import type { CarModel } from './carModels';
import type { CarPaint } from './carSide';
import { ellipse, rect, rrect, type Ctx } from './pixel';
import { drawPlate } from './plate';

export function drawCarFront(ctx: Ctx, m: CarModel, paint: CarPaint, cx: number, baseline: number, plate: string): void {
  const { body } = paint;
  // The front view is drawn larger than the side view so the car fills the frame.
  const S = 1.35;
  const hw = Math.round(m.frontHalf * S);
  const bodyH = Math.round(m.bodyH * 0.85 * S) + m.clearance;
  const bodyBottom = baseline - 4 - m.clearance;
  const bodyTop = bodyBottom - bodyH;
  const roofH = Math.round(m.roofH * S);
  const slope = m.name === 'van' ? 4 : m.name === 'kei' ? 5 : 11;

  // Ground shadow and tires.
  ellipse(ctx, cx, baseline, hw + 4, 3, 'rgba(0,0,0,0.32)');
  rect(ctx, cx - hw + 3, bodyBottom - 3, 12, baseline - bodyBottom + 3, '#1b1b1f');
  rect(ctx, cx + hw - 14, bodyBottom - 3, 12, baseline - bodyBottom + 3, '#1b1b1f');

  // Windshield frame and glass.
  const glassTop = bodyTop - roofH;
  for (let y = glassTop; y < bodyTop; y++) {
    const t = (y - glassTop) / Math.max(1, roofH);
    const half = Math.round(hw - 4 - slope * (1 - t));
    rect(ctx, cx - half, y, half * 2 + 1, 1, y < glassTop + 2 ? paint.roof : body);
  }
  for (let y = glassTop + 3; y < bodyTop - 1; y++) {
    const t = (y - glassTop) / Math.max(1, roofH);
    const half = Math.round(hw - 7 - slope * (1 - t));
    if (half > 0) rect(ctx, cx - half, y, half * 2 + 1, 1, mix('#a9cadb', '#6f93aa', t));
  }
  // Glass reflection diagonal.
  for (let i = 0; i < Math.min(8, roofH - 4); i++) rect(ctx, cx - 8 + i, glassTop + 3 + i, 2, 1, '#d8ecf2');

  // Mirrors.
  rect(ctx, cx - hw - 4, bodyTop - 6, 6, 4, body);
  rect(ctx, cx + hw - 1, bodyTop - 6, 6, 4, body);

  // Body, hood highlight.
  rrect(ctx, cx - hw, bodyTop, hw * 2 + 1, bodyBottom - bodyTop, 4, body);
  rect(ctx, cx - hw + 3, bodyTop, hw * 2 - 5, 2, shade(body, 0.2));
  rect(ctx, cx - hw + 1, bodyBottom - 2, hw * 2 - 1, 2, shade(body, -0.3));

  // Headlights and grille.
  const lightY = bodyTop + 4;
  rect(ctx, cx - hw + 4, lightY, 15, 5, '#f4ecc8');
  rect(ctx, cx + hw - 18, lightY, 15, 5, '#f4ecc8');
  rect(ctx, cx - hw + 5, lightY + 1, 5, 3, '#ffffff');
  rect(ctx, cx + hw - 9, lightY + 1, 5, 3, '#ffffff');
  rect(ctx, cx - 16, lightY, 33, 8, '#2a2a2e');
  for (let gy = lightY + 2; gy < lightY + 8; gy += 2) rect(ctx, cx - 15, gy, 31, 1, '#55555c');

  // Bumper and plate.
  rect(ctx, cx - hw - 1, bodyBottom - 7, hw * 2 + 3, 4, shade(body, -0.45));
  drawPlate(ctx, cx, bodyBottom - 10, plate);

  if (paint.taxi) {
    rrect(ctx, cx - 10, glassTop - 6, 21, 6, 1, '#f4f0e0');
    drawPixelTextCentered(ctx, 'TAXI', cx, glassTop - 5, '#1f1f24');
  }
}
