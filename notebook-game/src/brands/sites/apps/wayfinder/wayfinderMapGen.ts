/**
 * Procedural street map: a seeded generator draws the road network, parks
 * and a river into SVG path data. Same seed, same city — every visit.
 */

export const MAP_W = 640;
export const MAP_H = 480;

export interface MapShape {
  roads: string[];
  avenues: string[];
  parks: { x: number; y: number; w: number; h: number; r: number }[];
  river: string;
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function jitterLine(rng: () => number, from: number, to: number, fixed: number, vertical: boolean): string {
  const steps = 6;
  const points: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const along = from + ((to - from) * i) / steps;
    const off = (i === 0 || i === steps ? 0 : (rng() - 0.5) * 22) + fixed;
    points.push(vertical ? `${Math.round(off)},${Math.round(along)}` : `${Math.round(along)},${Math.round(off)}`);
  }
  return `M ${points.join(' L ')}`;
}

const cache = new Map<number, MapShape>();

export function generateMap(seed = 1234567): MapShape {
  const hit = cache.get(seed);
  if (hit) return hit;

  const rng = mulberry32(seed);
  const roads: string[] = [];
  for (let x = 46; x < MAP_W; x += 58) roads.push(jitterLine(rng, -10, MAP_H + 10, x, true));
  for (let y = 42; y < MAP_H; y += 56) roads.push(jitterLine(rng, -10, MAP_W + 10, y, false));

  const avenues = [
    `M -10 ${MAP_H - 60} L ${MAP_W * 0.42} ${MAP_H * 0.46} L ${MAP_W + 10} ${MAP_H * 0.3}`,
    `M ${MAP_W * 0.3} -10 L ${MAP_W * 0.55} ${MAP_H * 0.5} L ${MAP_W * 0.72} ${MAP_H + 10}`,
  ];

  const parks = [
    { x: 238, y: 196, w: 84, h: 52, r: 2 },
    { x: 96, y: 286, w: 70, h: 60, r: 2 },
    { x: 452, y: 300, w: 96, h: 46, r: 2 },
    { x: 356, y: 62, w: 64, h: 44, r: 2 },
  ];

  const river =
    `M -10 ${MAP_H * 0.82} C ${MAP_W * 0.28} ${MAP_H * 0.68}, ${MAP_W * 0.42} ${MAP_H * 0.95}, ${MAP_W * 0.66} ${MAP_H * 0.8} ` +
    `C ${MAP_W * 0.82} ${MAP_H * 0.7}, ${MAP_W * 0.9} ${MAP_H * 0.84}, ${MAP_W + 10} ${MAP_H * 0.76}`;

  const shape: MapShape = { roads, avenues, parks, river };
  cache.set(seed, shape);
  return shape;
}
