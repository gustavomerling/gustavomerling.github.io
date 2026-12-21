/** Side view of a car model. */

import { drawPixelTextCentered } from './bitmapFont';
import { shade } from './color';
import type { CarModel } from './carModels';
import { ellipse, rect, rrect, type Ctx } from './pixel';

export interface CarPaint {
  body: string;
  roof: string;
  taxi: boolean;
  alloy: boolean;
}

function drawWheel(ctx: Ctx, x: number, cy: number, r: number, alloy: boolean): void {
  ellipse(ctx, x, cy, r, r, '#1b1b1f');
  const rim = Math.max(2, r - 3);
  ellipse(ctx, x, cy, rim, rim, alloy ? '#c8ccd2' : '#8a9098');
  if (alloy) {
    rect(ctx, x - rim + 1, cy, rim * 2 - 1, 1, '#7a8088');
    rect(ctx, x, cy - rim + 1, 1, rim * 2 - 1, '#7a8088');
  }
  ellipse(ctx, x, cy, 1, 1, '#3a3e46');
}

export function drawCarSide(ctx: Ctx, m: CarModel, paint: CarPaint, cx: number, baseline: number): void {
  const { body } = paint;
  const bodyBottom = baseline - Math.round(m.wheelR * 0.45) - m.clearance;
  const waistY = bodyBottom - m.bodyH;
  const roofY = waistY - m.roofH;
  const [baseBack, baseFront, roofBack, roofFront] = m.cabin.map((v) => cx + v);
  const bodyBack = cx - m.half;
  const bodyFront = cx + m.half;

  // Ground shadow.
  ellipse(ctx, cx, baseline + 1, m.half + 4, 3, 'rgba(0,0,0,0.30)');

  // Cabin trapezoid, glass and pillars.
  const span = Math.max(1, waistY - roofY);
  for (let y = roofY; y <= waistY; y++) {
    const t = (y - roofY) / span;
    const xl = Math.round(roofBack + (baseBack - roofBack) * t);
    const xr = Math.round(roofFront + (baseFront - roofFront) * t);
    rect(ctx, xl, y, xr - xl, 1, y < roofY + 2 ? paint.roof : body);
  }
  for (let y = roofY + 3; y < waistY - 1; y++) {
    const t = (y - roofY) / span;
    const xl = Math.round(roofBack + (baseBack - roofBack) * t) + 3;
    const xr = Math.round(roofFront + (baseFront - roofFront) * t) - 4;
    if (xr > xl) rect(ctx, xl, y, xr - xl, 1, y < roofY + 5 ? '#c7dfe8' : '#7fa6bd');
  }
  // Pillars: one in the middle, more along a van.
  const pillarCount = m.name === 'van' ? 3 : m.name === 'wagon' || m.name === 'suv' ? 2 : 1;
  for (let i = 1; i <= pillarCount; i++) {
    const px = Math.round(roofBack + ((roofFront - roofBack) * i) / (pillarCount + 1));
    rect(ctx, px, roofY + 2, 2, waistY - roofY - 2, body);
  }
  // Reflection streak on the glass.
  rect(ctx, roofBack + 6, roofY + 5, 1, Math.max(1, Math.round(m.roofH * 0.45)), '#d8ecf2');

  // Lower body.
  rrect(ctx, bodyBack, waistY, bodyFront - bodyBack, bodyBottom - waistY, 4, body);
  rect(ctx, bodyBack + 3, waistY + 3, bodyFront - bodyBack - 6, 1, shade(body, 0.22));
  rect(ctx, bodyBack + 4, bodyBottom - 3, bodyFront - bodyBack - 8, 2, shade(body, -0.28));
  if (m.name === 'pickup') {
    rect(ctx, bodyBack, waistY, baseBack - bodyBack, 2, shade(body, 0.18));
    rect(ctx, bodyBack + 2, waistY + 2, baseBack - bodyBack - 4, 1, shade(body, -0.35));
  }

  // Doors, handle, lights, bumpers, mirror.
  const doorX = Math.round((baseBack + baseFront) / 2);
  rect(ctx, doorX, waistY + 2, 1, bodyBottom - waistY - 5, shade(body, -0.3));
  rect(ctx, baseFront - 2, waistY + 2, 1, bodyBottom - waistY - 5, shade(body, -0.3));
  rect(ctx, doorX + 4, waistY + 5, 4, 1, shade(body, -0.4));
  rect(ctx, bodyFront - 4, waistY + 5, 4, 4, '#ffe9a0');
  rect(ctx, bodyBack, waistY + 5, 3, 4, '#b5302a');
  rect(ctx, bodyFront - 2, bodyBottom - 6, 3, 4, '#3a3a3e');
  rect(ctx, bodyBack - 1, bodyBottom - 6, 3, 4, '#3a3a3e');
  rect(ctx, baseFront + 1, waistY - 2, 4, 2, shade(body, -0.25));

  // Taxi roof sign.
  if (paint.taxi) {
    const sx = Math.round((roofBack + roofFront) / 2);
    rrect(ctx, sx - 10, roofY - 6, 21, 6, 1, '#f4f0e0');
    drawPixelTextCentered(ctx, 'TAXI', sx, roofY - 5, '#1f1f24');
  }

  // Wheel arches, then wheels.
  for (const wx of [cx - m.wheelX, cx + m.wheelX]) {
    ellipse(ctx, wx, baseline - m.wheelR, m.wheelR + 2, m.wheelR + 2, shade(body, -0.55));
  }
  for (const wx of [cx - m.wheelX, cx + m.wheelX]) {
    drawWheel(ctx, wx, baseline - m.wheelR, m.wheelR, paint.alloy);
  }
}
