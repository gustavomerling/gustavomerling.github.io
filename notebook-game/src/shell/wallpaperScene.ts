import { createRng } from '../photos/rng';

// Landscape wallpaper shared by Legacy OS (desktop) and Legacy Mobile, drawn in a 1600 x 1000 box
// (sliced to fill: the desktop sees all of it, the phone sees the middle third).
export const WALL = { w: 1600, h: 1000 } as const;

export type WallTheme = 'dawn' | 'dusk' | 'night';

export interface WallPalette {
  sky: [string, string, string];
  sun: string;
  glow: string;
  ridges: [string, string, string, string];
  haze: string;
  stars: number;
}

export const WALL_PALETTES: Record<WallTheme, WallPalette> = {
  dawn: {
    sky: ['#17235e', '#4a64cf', '#f4b9a3'],
    sun: '#fff0d4',
    glow: '#ffc9a8',
    ridges: ['#7b7fd0', '#5250aa', '#33307c', '#1b1a4c'],
    haze: '#f6c7b6',
    stars: 18,
  },
  dusk: {
    sky: ['#22123b', '#8b3c6c', '#f6a06c'],
    sun: '#ffe1b0',
    glow: '#ff9f73',
    ridges: ['#b45d7c', '#7d3b67', '#4b2251', '#25112f'],
    haze: '#f29b85',
    stars: 26,
  },
  night: {
    sky: ['#04061a', '#0f1a45', '#2f3a86'],
    sun: '#eef1ff',
    glow: '#7f8fe8',
    ridges: ['#2a3170', '#1d2254', '#13173a', '#0a0c22'],
    haze: '#4a57b0',
    stars: 90,
  },
};

const SUN = { x: 880, y: 600 };

export const SUN_POS = SUN;

// Smooth ridge line through seeded points (Catmull-Rom turned into cubic Beziers), closed to the bottom.
function ridgePath(base: number, amp: number, step: number, seed: string) {
  const rng = createRng(seed);
  const pts: [number, number][] = [];
  for (let x = -step; x <= WALL.w + step; x += step) {
    const wave = Math.sin(x / 260 + base) * 0.45 + (rng() - 0.5) * 1.1;
    pts.push([x, base - amp * (0.55 + wave * 0.6)]);
  }
  let d = `M${pts[0][0]},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0]},${p2[1].toFixed(1)}`;
  }
  return `${d} L${WALL.w + step},${WALL.h} L${-step},${WALL.h} Z`;
}

// Four ridges from the far (light, tall) to the near (dark, low) one.
export const RIDGES = [
  ridgePath(640, 120, 160, 'ridge-a'),
  ridgePath(730, 95, 130, 'ridge-b'),
  ridgePath(820, 80, 110, 'ridge-c'),
  ridgePath(930, 60, 90, 'ridge-d'),
];

export interface Star {
  x: number;
  y: number;
  r: number;
  o: number;
}

// Deterministic star field in the upper sky.
export function starField(count: number): Star[] {
  const rng = createRng(`stars-${count}`);
  return Array.from({ length: count }, () => ({
    x: rng() * WALL.w,
    y: rng() * 520,
    r: 0.8 + rng() * 1.8,
    o: 0.25 + rng() * 0.65,
  }));
}
