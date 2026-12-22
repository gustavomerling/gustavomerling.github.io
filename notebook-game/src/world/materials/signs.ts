import { CanvasTexture, SRGBColorSpace } from 'three';

// Small drawn pictures: signs, the elevator display and framed art. Each one is drawn once.
const cache = new Map<string, CanvasTexture>();

function drawn(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  let t = cache.get(key);
  if (!t) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    draw(c.getContext('2d')!);
    t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    cache.set(key, t);
  }
  return t;
}

export interface SignStyle {
  ink: string;
  back: string;
  // Height / width of the plate.
  ratio: number;
  font?: string;
  spacing?: number;
}

/** Text centered on a plate, as large as it fits. */
export function signTexture(text: string, { ink, back, ratio, font = '600 {px}px Georgia, serif', spacing = 0 }: SignStyle) {
  const w = 1024;
  const h = Math.round(w * ratio);
  return drawn(`sign|${text}|${ink}|${back}|${ratio}|${font}`, w, h, (g) => {
    g.fillStyle = back;
    g.fillRect(0, 0, w, h);
    g.fillStyle = ink;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.letterSpacing = `${spacing}px`;
    let px = h * 0.7;
    g.font = font.replace('{px}', String(px));
    px *= Math.min(1, (w * 0.88) / g.measureText(text).width);
    g.font = font.replace('{px}', String(px));
    g.fillText(text, w / 2 + spacing / 2, h / 2 + px * 0.04);
  });
}

/** Elevator display: floor and, while traveling, the arrow. */
export function displayTexture(floor: string, dir: -1 | 0 | 1) {
  return drawn(`display|${floor}|${dir}`, 256, 128, (g) => {
    g.fillStyle = '#0c0504';
    g.fillRect(0, 0, 256, 128);
    g.fillStyle = '#ff6a2b';
    g.font = '700 104px "Courier New", monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(floor, dir ? 168 : 128, 70);
    if (!dir) return;
    g.beginPath();
    g.moveTo(72, 64 - dir * 34);
    g.lineTo(38, 64 + dir * 26);
    g.lineTo(106, 64 + dir * 26);
    g.fill();
  });
}

const PALETTES = [
  ['#d9c7a3', '#b8653f', '#39505c', '#e9dfc9'],
  ['#c9d2cf', '#5d7a78', '#c79a4b', '#2d3a40'],
  ['#e2d5c5', '#7c8b6a', '#a34e3a', '#3f3a36'],
  ['#ccd3dc', '#33475f', '#d0a25a', '#7b4a44'],
];

/** Abstract print for a frame: hills and a sun, or stacked shapes. */
export function artTexture(seed: number) {
  return drawn(`art|${seed}`, 384, 512, (g) => {
    const [back, a, b, c] = PALETTES[seed % PALETTES.length];
    g.fillStyle = '#f1ece1';
    g.fillRect(0, 0, 384, 512);
    g.save();
    g.beginPath();
    g.rect(44, 52, 296, 408);
    g.clip();
    g.fillStyle = back;
    g.fillRect(44, 52, 296, 408);
    if (seed % 2 === 0) {
      g.fillStyle = b;
      g.beginPath();
      g.arc(150 + ((seed * 37) % 100), 180, 52, 0, Math.PI * 2);
      g.fill();
      [a, c].forEach((color, i) => {
        g.fillStyle = color;
        g.beginPath();
        g.moveTo(44, 460);
        for (let x = 44; x <= 340; x += 8) g.lineTo(x, 290 + i * 70 + Math.sin(x / (38 + i * 14) + seed + i) * 34);
        g.lineTo(340, 460);
        g.fill();
      });
    } else {
      [a, b, c].forEach((color, i) => {
        g.fillStyle = color;
        g.beginPath();
        g.ellipse(140 + ((seed * 53 + i * 71) % 110), 150 + i * 110, 78 - i * 12, 54 + i * 10, i * 0.6, 0, Math.PI * 2);
        g.fill();
      });
    }
    g.restore();
  });
}
