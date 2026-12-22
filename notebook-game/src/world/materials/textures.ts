import { CanvasTexture, RepeatWrapping, SRGBColorSpace, type Texture } from 'three';

// Textures drawn on canvas (no files): floors, walls, furniture, outdoor ground and facades.
export type TextureKind =
  | 'wood' | 'tile' | 'smallTile' | 'concrete' | 'pavement' | 'asphalt' | 'grass'
  // almost white, to be tinted by the material color
  | 'plaster' | 'grain' | 'fabric' | 'carpet' | 'wallTile' | 'slats' | 'brick';

type Draw = (g: CanvasRenderingContext2D, s: number, rnd: () => number) => void;

// Seeded random: the texture comes out the same every time.
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function speckle(g: CanvasRenderingContext2D, s: number, rnd: () => number, n: number, colors: string[], size = 2) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = colors[Math.floor(rnd() * colors.length)];
    g.fillRect(rnd() * s, rnd() * s, size, size);
  }
}

const DRAW: Record<TextureKind, { meters: number; draw: Draw }> = {
  // wood planks: 6 boards per tile, staggered joints
  wood: {
    meters: 1.8,
    draw: (g, s, rnd) => {
      const rows = 6;
      const h = s / rows;
      for (let r = 0; r < rows; r++) {
        let x = -rnd() * s * 0.5;
        while (x < s) {
          const len = s * (0.35 + rnd() * 0.4);
          const l = 34 + rnd() * 10;
          g.fillStyle = `hsl(26, ${30 + rnd() * 10}%, ${l}%)`;
          g.fillRect(x, r * h, len, h);
          for (let k = 0; k < 7; k++) {
            g.strokeStyle = `rgba(40,25,15,${0.08 + rnd() * 0.1})`;
            g.lineWidth = 1 + rnd();
            const y = r * h + rnd() * h;
            g.beginPath();
            g.moveTo(x, y);
            g.bezierCurveTo(x + len * 0.3, y + (rnd() - 0.5) * 6, x + len * 0.7, y + (rnd() - 0.5) * 6, x + len, y);
            g.stroke();
          }
          g.fillStyle = 'rgba(20,12,6,0.55)';
          g.fillRect(x, r * h, 2, h);
          x += len;
        }
        g.fillStyle = 'rgba(20,12,6,0.6)';
        g.fillRect(0, r * h, s, 2);
      }
    },
  },
  // porcelanato 60 cm
  tile: {
    meters: 1.2,
    draw: (g, s, rnd) => {
      g.fillStyle = '#b9b2a6';
      g.fillRect(0, 0, s, s);
      const n = 2;
      const t = s / n;
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
          g.fillStyle = `hsl(38, 10%, ${70 + rnd() * 6}%)`;
          g.fillRect(i * t + 2, j * t + 2, t - 4, t - 4);
        }
      speckle(g, s, rnd, 1600, ['rgba(90,80,70,0.12)', 'rgba(255,255,255,0.15)'], 2);
    },
  },
  // azulejo pequeno do banheiro
  smallTile: {
    meters: 0.8,
    draw: (g, s, rnd) => {
      g.fillStyle = '#9fa7a8';
      g.fillRect(0, 0, s, s);
      const n = 8;
      const t = s / n;
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
          g.fillStyle = `hsl(190, 8%, ${84 + rnd() * 6}%)`;
          g.fillRect(i * t + 1.5, j * t + 1.5, t - 3, t - 3);
        }
    },
  },
  // burned cement floor of the corridor
  concrete: {
    meters: 2.4,
    draw: (g, s, rnd) => {
      g.fillStyle = '#8a8c86';
      g.fillRect(0, 0, s, s);
      for (let i = 0; i < 40; i++) {
        const [cx, cy, r] = [rnd() * s, rnd() * s, 20 + rnd() * 90];
        const grd = g.createRadialGradient(cx, cy, 0, cx, cy, r);
        grd.addColorStop(0, `rgba(${rnd() > 0.5 ? '255,255,255' : '40,40,40'},0.06)`);
        grd.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = grd;
        g.fillRect(0, 0, s, s);
      }
      speckle(g, s, rnd, 2500, ['rgba(50,50,50,0.15)', 'rgba(255,255,255,0.1)'], 1.5);
      g.fillStyle = 'rgba(40,40,40,0.4)';
      g.fillRect(0, 0, s, 2);
      g.fillRect(0, 0, 2, s);
    },
  },
  // sidewalk of 50 cm concrete slabs
  pavement: {
    meters: 1,
    draw: (g, s, rnd) => {
      g.fillStyle = '#6f6d68';
      g.fillRect(0, 0, s, s);
      const n = 2;
      const t = s / n;
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
          g.fillStyle = `hsl(40, 5%, ${58 + rnd() * 8}%)`;
          g.fillRect(i * t + 3, j * t + 3, t - 6, t - 6);
        }
      speckle(g, s, rnd, 2500, ['rgba(40,40,40,0.18)', 'rgba(255,255,255,0.12)'], 2);
    },
  },
  // painted wall: soft stains and roller marks
  plaster: {
    meters: 2.2,
    draw: (g, s, rnd) => {
      g.fillStyle = '#f6f6f4';
      g.fillRect(0, 0, s, s);
      for (let i = 0; i < 26; i++) {
        const [cx, cy, r] = [rnd() * s, rnd() * s, 40 + rnd() * 110];
        const tone = rnd() > 0.5 ? '255,255,255' : '120,116,108';
        // drawn on the neighbor tiles too, so the repetition has no seam
        for (const ox of [-s, 0, s])
          for (const oy of [-s, 0, s]) {
            const grd = g.createRadialGradient(cx + ox, cy + oy, 0, cx + ox, cy + oy, r);
            grd.addColorStop(0, `rgba(${tone},0.09)`);
            grd.addColorStop(1, `rgba(${tone},0)`);
            g.fillStyle = grd;
            g.fillRect(0, 0, s, s);
          }
      }
      speckle(g, s, rnd, 5000, ['rgba(90,86,78,0.07)', 'rgba(255,255,255,0.35)'], 1.5);
    },
  },
  // furniture wood, grain along the horizontal
  grain: {
    meters: 0.9,
    draw: (g, s, rnd) => {
      g.fillStyle = '#f0ebe4';
      g.fillRect(0, 0, s, s);
      for (let i = 0; i < 150; i++) {
        const y = rnd() * s;
        const k = 2 + rnd() * 5;
        g.strokeStyle = rnd() > 0.35 ? `rgba(70,45,25,${0.05 + rnd() * 0.16})` : 'rgba(255,255,255,0.25)';
        g.lineWidth = 0.6 + rnd() * 2.2;
        g.beginPath();
        // whole periods: the left end meets the right end
        for (let x = 0; x <= s; x += 16) g.lineTo(x, y + Math.sin((x / s) * Math.PI * 2) * k + Math.sin((x / s) * Math.PI * 4 + i) * 1.5);
        g.stroke();
      }
    },
  },
  fabric: {
    meters: 0.16,
    draw: (g, s, rnd) => {
      g.fillStyle = '#e9e9e9';
      g.fillRect(0, 0, s, s);
      const n = 32;
      const t = s / n;
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
          const l = ((i + j) % 2 ? 97 : 84) - rnd() * 7;
          g.fillStyle = `hsl(0, 0%, ${l}%)`;
          g.fillRect(i * t + 1, j * t + 1, t - 2, t - 2);
        }
    },
  },
  carpet: {
    meters: 0.6,
    draw: (g, s, rnd) => {
      g.fillStyle = '#dedede';
      g.fillRect(0, 0, s, s);
      speckle(g, s, rnd, 14000, ['rgba(60,60,60,0.16)', 'rgba(255,255,255,0.4)', 'rgba(120,120,120,0.14)'], 3);
    },
  },
  // bathroom wall: 20 x 10 cm tiles, staggered
  wallTile: {
    meters: 0.8,
    draw: (g, s, rnd) => {
      g.fillStyle = '#b9bdbc';
      g.fillRect(0, 0, s, s);
      const [tw, th] = [s / 4, s / 8];
      for (let r = 0; r < 8; r++)
        for (let c = -1; c < 4; c++) {
          // half tile cut by the edge: both halves share the same tone
          g.fillStyle = `hsl(180, 6%, ${r % 2 && (c === -1 || c === 3) ? 95 : 93 + rnd() * 5}%)`;
          g.fillRect((c + (r % 2 ? 0.5 : 0)) * tw + 2, r * th + 2, tw - 4, th - 4);
        }
    },
  },
  // vertical wood slats, 6 cm each
  slats: {
    meters: 0.48,
    draw: (g, s, rnd) => {
      const n = 8;
      const t = s / n;
      for (let i = 0; i < n; i++) {
        const grd = g.createLinearGradient(i * t, 0, (i + 1) * t, 0);
        const l = 84 + rnd() * 10;
        grd.addColorStop(0, 'hsl(28, 20%, 22%)');
        grd.addColorStop(0.14, 'hsl(28, 20%, 24%)');
        grd.addColorStop(0.2, `hsl(30, 30%, ${l + 4}%)`);
        grd.addColorStop(0.9, `hsl(30, 28%, ${l - 10}%)`);
        grd.addColorStop(1, 'hsl(28, 20%, 30%)');
        g.fillStyle = grd;
        g.fillRect(i * t, 0, t + 1, s);
      }
    },
  },
  // running bond: 22.5 x 7.5 cm bricks
  brick: {
    meters: 0.9,
    draw: (g, s, rnd) => {
      g.fillStyle = '#d9d6d0';
      g.fillRect(0, 0, s, s);
      const [bw, bh] = [s / 4, s / 12];
      for (let r = 0; r < 12; r++)
        for (let c = -1; c < 4; c++) {
          // half brick cut by the edge: both halves share the same tone
          g.fillStyle = `hsl(20, 12%, ${r % 2 && (c === -1 || c === 3) ? 82 : 70 + rnd() * 26}%)`;
          g.fillRect((c + (r % 2 ? 0.5 : 0)) * bw + 2, r * bh + 2, bw - 4, bh - 4);
        }
      speckle(g, s, rnd, 5000, ['rgba(60,40,30,0.12)', 'rgba(255,255,255,0.14)'], 2);
    },
  },
  asphalt: {
    meters: 4,
    draw: (g, s, rnd) => {
      g.fillStyle = '#2d2e30';
      g.fillRect(0, 0, s, s);
      speckle(g, s, rnd, 9000, ['#3a3b3d', '#252628', '#45464a', '#1d1e20'], 2);
    },
  },
  grass: {
    meters: 3,
    draw: (g, s, rnd) => {
      g.fillStyle = '#3f5a2c';
      g.fillRect(0, 0, s, s);
      for (let i = 0; i < 30; i++) {
        const [cx, cy, r] = [rnd() * s, rnd() * s, 30 + rnd() * 80];
        const grd = g.createRadialGradient(cx, cy, 0, cx, cy, r);
        grd.addColorStop(0, `rgba(${rnd() > 0.5 ? '90,110,50' : '35,55,25'},0.35)`);
        grd.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = grd;
        g.fillRect(0, 0, s, s);
      }
      speckle(g, s, rnd, 12000, ['#4e6e33', '#2f4720', '#5b7a3a', '#384f26'], 2);
    },
  },
};

const base = new Map<string, CanvasTexture>();

function canvasTexture(key: string, size: number, draw: Draw, seed: number) {
  let t = base.get(key);
  if (!t) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    draw(c.getContext('2d')!, size, seeded(seed));
    t = new CanvasTexture(c);
    t.wrapS = t.wrapT = RepeatWrapping;
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    base.set(key, t);
  }
  return t;
}

// Floor texture for an area of `w` x `d` meters (repeats at real scale).
export function surfaceTexture(kind: TextureKind, w: number, d: number): Texture {
  const { meters, draw } = DRAW[kind];
  const t = canvasTexture(kind, 512, draw, kind.length * 977).clone();
  t.repeat.set(w / meters, d / meters);
  t.needsUpdate = true;
  return t;
}

/** The shared texture of a kind, for meshes whose UVs are already in tiles (see `boxUv` with `tileMeters`). */
export function sharedTexture(kind: TextureKind): Texture {
  return canvasTexture(kind, 512, DRAW[kind].draw, kind.length * 977);
}

export const tileMeters = (kind: TextureKind) => DRAW[kind].meters;

// Distant building facade: `lit` = only lit windows (for the night glow).
export function facadeTexture(lit: boolean, w: number, h: number, seed: number): Texture {
  const key = lit ? 'facade-lit' : 'facade';
  const t = canvasTexture(
    key,
    256,
    (g, s, rnd) => {
      g.fillStyle = lit ? '#000000' : '#ffffff';
      g.fillRect(0, 0, s, s);
      const cols = 8;
      const rows = 8;
      const cw = s / cols;
      const ch = s / rows;
      for (let i = 0; i < cols; i++)
        for (let j = 0; j < rows; j++) {
          const on = rnd() < 0.35;
          if (lit) g.fillStyle = on ? `hsl(${38 + rnd() * 10}, 80%, ${55 + rnd() * 20}%)` : '#000000';
          else g.fillStyle = '#5d6670';
          g.fillRect(i * cw + cw * 0.22, j * ch + ch * 0.25, cw * 0.56, ch * 0.5);
        }
    },
    7,
  ).clone();
  // each tile has 8 x 8 windows: 2.6 m x 3 m each
  t.repeat.set(w / (8 * 2.6), h / (8 * 3));
  t.offset.set((seed * 0.37) % 1, (seed * 0.61) % 1);
  t.needsUpdate = true;
  return t;
}
