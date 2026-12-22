import { useEffect, useRef } from 'react';
import { MousePointer2 } from 'lucide-react';
import { onMouseMotion } from '../../game/mouseMotion';
import { useGame } from '../../game/store';
import { isPaused } from '../../game/usePaused';
import { clamp, clickAt, cursorScale, mirrorHoverRules, scrollAt, setVirtualHover, virtualPointer } from './cursorMath';

interface ScreenCursorProps {
  /** Size of the screen in its own HTML pixels. */
  width: number;
  height: number;
}

/**
 * Virtual cursor for the notebook and phone screens: the real mouse is locked, so movement becomes position
 * of this cursor in the HTML. Click focuses a field or triggers a button under the tip; synthetic
 * pointerdown/move/up allow dragging windows and focusing the clicked window.
 */
export function ScreenCursor({ width, height }: ScreenCursorProps) {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const TIP_RATIO = 3 / 24;

  useEffect(() => {
    const p = { x: width / 2, y: height / 2 };
    let dragging = false;
    const draw = () => {
      if (ref.current) ref.current.style.transform = `translate(${p.x}px, ${p.y}px)`;
    };
    draw();
    mirrorHoverRules();

    // Position of the arrow tip in client coordinates (single source of truth for click).
    const tip = () => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return { x: 0, y: 0 };
      // Tip of the MousePointer2 arrow: point (3,3) of 24 in the viewBox. Uses the real rect (already with 3D perspective).
      return { x: r.left + r.width * TIP_RATIO, y: r.top + r.height * TIP_RATIO };
    };

    const fire = (target: EventTarget, type: string, buttons: number) => {
      const c = tip();
      target.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          cancelable: true,
          composed: true,
          pointerId: 1,
          pointerType: 'mouse',
          isPrimary: true,
          button: 0,
          buttons,
          clientX: c.x,
          clientY: c.y,
        }),
      );
    };

    // Paused, the real mouse is on the case board: this one waits.
    const waiting = () => isPaused(useGame.getState());

    const onMove = (dx: number, dy: number) => {
      if (waiting()) return;
      const k = cursorScale(containerRef.current, width);
      p.x = clamp(p.x + dx * k, 0, width - 2);
      p.y = clamp(p.y + dy * k, 0, height - 2);
      draw();
      const t = tip();
      virtualPointer.active = true;
      virtualPointer.x = t.x;
      virtualPointer.y = t.y;
      setVirtualHover(t.x, t.y);
      if (dragging) fire(window, 'pointermove', 1);
    };
    const onDown = (e: MouseEvent) => {
      if (e.button !== 0 || !ref.current || waiting()) return;
      const c = tip();
      const el = document.elementFromPoint(c.x, c.y);
      if (el) fire(el, 'pointerdown', 1);
      dragging = true;
      clickAt(ref.current, c.x, c.y);
    };
    const onWheel = (e: WheelEvent) => {
      if (waiting()) return;
      const t = tip();
      scrollAt(t.x, t.y, e.deltaX, e.deltaY);
    };
    const onUp = (e: MouseEvent) => {
      if (e.button !== 0 || !dragging) return;
      dragging = false;
      fire(window, 'pointerup', 0);
    };

    const stopMotion = onMouseMotion(onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => {
      virtualPointer.active = false;
      stopMotion();
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('wheel', onWheel);
    };
  }, [width, height]);

  return (
    <div ref={containerRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <div ref={ref} className="screen-cursor">
        <MousePointer2 size={20} fill="currentColor" stroke="#111" strokeWidth={1.5} />
      </div>
    </div>
  );
}
