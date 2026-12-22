// Juice shared by the minigames: paper bits, floating texts and screen shake.
import { between, STAGE } from './types';

export const FONT = '"Barlow Condensed", "Arial Narrow", sans-serif';

interface Bit {
  x: number;
  y: number;
  vx: number;
  vy: number;
  spin: number;
  size: number;
  life: number;
  color: string;
}
interface Floater {
  x: number;
  y: number;
  text: string;
  color: string;
  size: number;
  life: number;
}

export function createFx() {
  let bits: Bit[] = [];
  let floaters: Floater[] = [];
  let shake = 0;
  let flash = 0;
  let flashColor = '#fff';

  return {
    burst(x: number, y: number, colors: string[], count = 14, power = 190) {
      for (let i = 0; i < count; i++) {
        const angle = between(0, Math.PI * 2);
        const speed = between(power * 0.3, power);
        bits.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 40,
          spin: between(-9, 9),
          size: between(3, 7),
          life: between(0.35, 0.75),
          color: colors[i % colors.length],
        });
      }
    },
    say(x: number, y: number, text: string, color: string, size = 20) {
      floaters.push({ x: Math.max(60, Math.min(STAGE.w - 60, x)), y, text, color, size, life: 0.95 });
    },
    shake(power: number) {
      shake = Math.max(shake, power);
    },
    flash(color: string) {
      flash = 0.22;
      flashColor = color;
    },
    step(dt: number) {
      shake = Math.max(0, shake - dt * 26);
      flash = Math.max(0, flash - dt);
      for (const b of bits) {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.vy += 420 * dt;
        b.life -= dt;
      }
      for (const f of floaters) {
        f.y -= 34 * dt;
        f.life -= dt;
      }
      bits = bits.filter((b) => b.life > 0);
      floaters = floaters.filter((f) => f.life > 0);
    },
    /** Call before drawing the scene, inside save/restore. */
    applyShake(ctx: CanvasRenderingContext2D) {
      if (shake > 0.2) ctx.translate(between(-shake, shake), between(-shake, shake));
    },
    draw(ctx: CanvasRenderingContext2D) {
      for (const b of bits) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, b.life * 3);
        ctx.translate(b.x, b.y);
        ctx.rotate(b.spin * b.life);
        ctx.fillStyle = b.color;
        ctx.fillRect(-b.size / 2, -b.size / 2, b.size, b.size * 0.7);
        ctx.restore();
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const f of floaters) {
        ctx.globalAlpha = Math.min(1, f.life * 2.5);
        ctx.font = `700 ${f.size}px ${FONT}`;
        ctx.lineWidth = 4;
        ctx.strokeStyle = 'rgba(12, 14, 24, 0.75)';
        ctx.strokeText(f.text, f.x, f.y);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, f.x, f.y);
      }
      ctx.globalAlpha = 1;
      if (flash > 0) {
        ctx.globalAlpha = flash * 1.6;
        ctx.fillStyle = flashColor;
        ctx.fillRect(0, 0, STAGE.w, STAGE.h);
        ctx.globalAlpha = 1;
      }
    },
  };
}
export type Fx = ReturnType<typeof createFx>;

export function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number | number[]) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
