import { useEffect, useRef } from 'react';
import { MousePointer2 } from 'lucide-react';
import { SCREEN } from '../../game/places';
import { clamp, clickAt, cursorScale } from './cursorMath';

const H = (SCREEN.px * 9) / 16;

/** Cursor dentro do HTML da tela, movido pelo mouse (travado pelo pointer lock). Clique foca o campo sob a ponta. Atualiza o DOM direto, sem re-render. */
export function ScreenCursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const p = { x: SCREEN.px / 2, y: H / 2 };
    const draw = () => {
      if (ref.current) ref.current.style.transform = `translate(${p.x}px, ${p.y}px)`;
    };
    draw();
    const onMove = (e: MouseEvent) => {
      const k = cursorScale();
      p.x = clamp(p.x + e.movementX * k, 0, SCREEN.px - 2);
      p.y = clamp(p.y + e.movementY * k, 0, H - 2);
      draw();
    };
    const onDown = (e: MouseEvent) => {
      if (e.button === 0 && ref.current) clickAt(ref.current);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
    };
  }, []);
  return (
    <div ref={ref} className="screen-cursor">
      <MousePointer2 size={20} fill="currentColor" stroke="#111" strokeWidth={1.5} />
    </div>
  );
}
