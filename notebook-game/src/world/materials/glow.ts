import { CanvasTexture } from 'three';

let made: CanvasTexture | null = null;

/** Round spot, white in the middle and black at the edge, as an alpha map: soft shadows and pools of light. */
export function glowTexture() {
  if (made) return made;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const g = canvas.getContext('2d')!;
  const spot = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  spot.addColorStop(0, '#ffffff');
  spot.addColorStop(0.5, '#8c8c8c');
  spot.addColorStop(1, '#000000');
  g.fillStyle = spot;
  g.fillRect(0, 0, size, size);
  made = new CanvasTexture(canvas);
  return made;
}
