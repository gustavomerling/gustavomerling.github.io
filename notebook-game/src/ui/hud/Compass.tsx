import { useEffect, useRef } from 'react';
import { nextStop, objectiveOf } from '../../game/objective';
import type { Vec3 } from '../../game/places';
import { useGame } from '../../game/store';
import { playerBridge } from '../../player/playerBridge';
import { bearingTo, flatDistance, headingOf, markerAt, TAPE } from './compassMath';
import { drawCompass } from './drawCompass';

// Closer than this the direction only spins around.
const HERE = 1.1;

function markerFor(heading: number, target: Vec3 | undefined) {
  if (!target) return null;
  const { x, y, z } = playerBridge.pos;
  const me: Vec3 = [x, y, z];
  const { pos, via } = nextStop(me, target);
  const away = flatDistance(me, pos);
  if (away < HERE) return via ? { x: TAPE.w / 2, side: 0 as const, text: via } : null;
  return { ...markerAt(heading, bearingTo(me, pos)), text: `${via ? `${via}, ` : ''}${Math.round(away)} m` };
}

/** Tape with the directions and an orange marker on the next place to go. Drawn outside React, on every frame. */
export function Compass() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    el.width = TAPE.w * ratio;
    el.height = TAPE.h * ratio;
    ctx.scale(ratio, ratio);
    let frame = 0;
    const loop = () => {
      const heading = headingOf(playerBridge.yaw);
      drawCompass(ctx, heading, markerFor(heading, objectiveOf(useGame.getState()).target));
      frame = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={canvas} className="compass" style={{ width: TAPE.w, height: TAPE.h }} aria-hidden />;
}
