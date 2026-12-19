import { useEffect, useRef } from 'react';
import { MousePointer2 } from 'lucide-react';
import { SCREEN } from '../../game/places';
import { OS } from '../../os/layout';
import { clamp, clickAt, cursorScale } from './cursorMath';

const H = (SCREEN.px * 9) / 16;

/**
 * Cursor virtual das telas dos notebooks: o mouse real está travado, então o movimento vira posição
 * deste cursor no HTML. Clique foca campo ou aciona botão sob a ponta; pointerdown/move/up sintéticos
 * deixam arrastar janelas e focar a janela clicada.
 */
export function ScreenCursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const p = { x: SCREEN.px / 2, y: H / 2 };
    let dragging = false;
    const draw = () => {
      if (ref.current) ref.current.style.transform = `translate(${p.x}px, ${p.y}px)`;
    };
    draw();

    /** Posição da ponta da seta em coordenadas de cliente (para os eventos sintéticos). */
    const tip = () => {
      const el = ref.current;
      const box = (el?.closest('.os-screen, .laptop-screen') ?? el)?.getBoundingClientRect();
      if (!box) return { x: 0, y: 0 };
      return { x: box.left + (p.x / OS.w) * box.width, y: box.top + (p.y / H) * box.height };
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

    const onMove = (e: MouseEvent) => {
      const k = cursorScale();
      p.x = clamp(p.x + e.movementX * k, 0, SCREEN.px - 2);
      p.y = clamp(p.y + e.movementY * k, 0, H - 2);
      draw();
      if (dragging) fire(window, 'pointermove', 1);
    };
    const onDown = (e: MouseEvent) => {
      if (e.button !== 0 || !ref.current) return;
      const c = tip();
      const el = document.elementFromPoint(c.x, c.y);
      if (el) fire(el, 'pointerdown', 1);
      dragging = true;
      clickAt(ref.current);
    };
    const onUp = (e: MouseEvent) => {
      if (e.button !== 0 || !dragging) return;
      dragging = false;
      fire(window, 'pointerup', 0);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);
  return (
    <div ref={ref} className="screen-cursor">
      <MousePointer2 size={20} fill="currentColor" stroke="#111" strokeWidth={1.5} />
    </div>
  );
}
