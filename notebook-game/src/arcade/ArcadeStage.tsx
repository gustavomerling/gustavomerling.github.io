import { useEffect, useRef } from 'react';
import { virtualPointer } from '../world/routine/cursorMath';
import { STAGE, type ArcadeEngine, type ArcadeHud } from './types';

interface ArcadeStageProps {
  engine: ArcadeEngine;
  /** false freezes the round (rules on screen, game paused). */
  running: boolean;
  onHud: (hud: ArcadeHud) => void;
  onOver: () => void;
}

// A breath before the action, at the start and when coming back from a pause.
const GET_READY = 0.6;

/** Canvas that runs an engine: frame loop, sharpness, pointer (real or of the in-game screen) and keys. */
export function ArcadeStage({ engine, running, onHud, onOver }: ArcadeStageProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const live = useRef({ running, onHud, onOver });
  live.current = { running, onHud, onOver };

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const held = new Set<string>();
    let mouseX: number | null = null;
    let raf = 0;
    let last = performance.now();
    let hold = GET_READY;
    let told = '';
    let over = false;

    // The canvas follows the real pixels: the notebook screen is scaled by CSS.
    const sharpen = () => {
      const ratio = Math.min(2.5, Math.max(1, (canvas.getBoundingClientRect().width / STAGE.w) * window.devicePixelRatio));
      const w = Math.round(STAGE.w * ratio);
      if (canvas.width === w) return;
      canvas.width = w;
      canvas.height = Math.round(STAGE.h * ratio);
    };

    const pointer = () => {
      const x = virtualPointer.active ? virtualPointer.x : mouseX;
      const rect = canvas.getBoundingClientRect();
      return x === null || !rect.width ? null : ((x - rect.left) / rect.width) * STAGE.w;
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!live.current.running) hold = GET_READY;
      else if (hold > 0) hold -= dt;
      else engine.step(dt, { x: pointer(), held });
      sharpen();
      ctx.setTransform(canvas.width / STAGE.w, 0, 0, canvas.height / STAGE.h, 0, 0);
      engine.draw(ctx);

      const hud = engine.hud();
      const key = `${hud.done}|${hud.lives}|${Math.ceil(hud.left)}|${hud.combo}`;
      if (key !== told) {
        told = key;
        live.current.onHud(hud);
      }
      if (!over && engine.result()) {
        over = true;
        live.current.onOver();
      }
    };

    const onDown = (e: KeyboardEvent) => {
      if (!live.current.running || e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^(Arrow|Space|Tab|Backspace|Quote|Slash)/.test(e.code)) e.preventDefault();
      held.add(e.code);
      if (!e.repeat) engine.onKey?.(e.key, e.code);
    };
    const onUp = (e: KeyboardEvent) => held.delete(e.code);
    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
    };
    const onPress = () => {
      if (live.current.running) engine.onPress?.();
    };

    // Canvas text falls back to Arial until the font is in.
    void document.fonts?.load('700 20px "Barlow Condensed"');
    void document.fonts?.load('600 20px "Barlow Condensed"');
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onPress);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onPress);
    };
  }, [engine]);

  return <canvas ref={ref} className="arcade-canvas" aria-hidden />;
}
