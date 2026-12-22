import { TAPE, ticksAt, type Tick } from './compassMath';

const FONT = "'Barlow Condensed', 'Arial Narrow', sans-serif";
const STICKER = '#ff5b26';
const MID = 15; // where the tape runs; the marker and its text sit on and below it

// The tape fades out at both ends.
const fade = (x: number) => Math.min(1, Math.min(x, TAPE.w - x) / 70);

function drawTick(ctx: CanvasRenderingContext2D, { x, name }: Tick) {
  ctx.globalAlpha = fade(x);
  if (name) {
    ctx.font = `700 19px ${FONT}`;
    ctx.fillText(name, x, MID + 1);
  } else ctx.fillRect(x - 1, MID - 4, 2, 8);
}

/** `marker` is where to go; its text is the distance or the stop on the way. */
export function drawCompass(ctx: CanvasRenderingContext2D, heading: number, marker: { x: number; side: -1 | 0 | 1; text: string } | null) {
  ctx.clearRect(0, 0, TAPE.w, TAPE.h);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
  ctx.shadowBlur = 5;
  ctx.fillStyle = '#ffffff';
  for (const tick of ticksAt(heading)) drawTick(ctx, tick);
  ctx.globalAlpha = 1;
  if (!marker) return;

  const { x, side, text } = marker;
  ctx.fillStyle = STICKER;
  ctx.beginPath();
  if (side === 0) {
    ctx.moveTo(x, MID - 11);
    ctx.lineTo(x + 9, MID);
    ctx.lineTo(x, MID + 11);
    ctx.lineTo(x - 9, MID);
  } else {
    ctx.moveTo(x + side * 11, MID);
    ctx.lineTo(x - side * 6, MID - 10);
    ctx.lineTo(x - side * 6, MID + 10);
  }
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = `600 16px ${FONT}`;
  const half = ctx.measureText(text).width / 2;
  ctx.fillText(text, Math.max(half + 4, Math.min(TAPE.w - half - 4, x)), MID + 22);
}
