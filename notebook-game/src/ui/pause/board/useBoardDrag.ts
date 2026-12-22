import { useRef, useState, type PointerEvent as ReactPointerEvent, type RefObject } from 'react';
import { factIdOf, SHEET, type Pin, type PinId } from '../../../game/board';
import type { ReportBlank } from '../../../game/report';
import { useGame } from '../../../game/store';

export interface Wire {
  pin: Pin;
  x: number;
  y: number;
}

const CLICK = 4; // board pixels: less than this is a click, not a drag

const questionUnder = (e: PointerEvent) =>
  document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-blank]')?.dataset.blank as ReportBlank | undefined;

/**
 * Drags cards around. A fact dragged over the report stays where it was and pulls a line
 * instead (`wire`); dropped on a question, it answers it.
 */
export function useBoardDrag(board: RefObject<HTMLDivElement | null>, scale: number, onClick: (id: PinId) => void) {
  const movePin = useGame((s) => s.movePin);
  const connect = useGame((s) => s.connect);
  const [wire, setWire] = useState<Wire | null>(null);
  const [over, setOver] = useState<ReportBlank | null>(null);
  // Swallows the click the browser sends after a drag.
  const dragged = useRef(false);

  const start = (e: ReactPointerEvent, pin: Pin) => {
    if (e.button !== 0 || !board.current) return;
    const rect = board.current.getBoundingClientRect();
    const at = (ev: { clientX: number; clientY: number }) => ({ x: (ev.clientX - rect.left) / scale, y: (ev.clientY - rect.top) / scale });
    const from = at(e);
    const fact = factIdOf(pin.id);
    dragged.current = false;

    const onMove = (ev: PointerEvent) => {
      const p = at(ev);
      if (!dragged.current && Math.hypot(p.x - from.x, p.y - from.y) < CLICK) return;
      dragged.current = true;
      const wiring = fact !== null && p.x > SHEET.x - 12;
      setWire(wiring ? { pin, ...p } : null);
      setOver(wiring ? questionUnder(ev) ?? null : null);
      if (wiring) movePin(pin.id, pin.x, pin.y);
      else movePin(pin.id, pin.x + p.x - from.x, pin.y + p.y - from.y);
    };
    const stop = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', stop);
      setWire(null);
      setOver(null);
    };
    const onUp = (ev: PointerEvent) => {
      const blank = dragged.current && fact ? questionUnder(ev) : undefined;
      if (blank && fact) connect(fact, blank);
      stop();
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', stop);
  };

  const click = (id: PinId) => {
    if (!dragged.current) onClick(id);
    dragged.current = false;
  };

  return { wire, over, start, click };
}
