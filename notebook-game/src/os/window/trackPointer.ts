import type { PointerEvent as ReactPointerEvent } from 'react';
import { OS } from '../layout';

// Follows the pointer in OS pixels (the screen may be scaled) until it is released.
export function trackPointer(e: ReactPointerEvent<HTMLElement>, onDelta: (dx: number, dy: number) => void) {
  const rect = e.currentTarget.closest('.os-screen')?.getBoundingClientRect();
  const scale = rect && rect.width > 0 ? rect.width / OS.w : 1;
  const startX = e.clientX;
  const startY = e.clientY;
  const onMove = (ev: PointerEvent) => onDelta((ev.clientX - startX) / scale, (ev.clientY - startY) / scale);
  const onUp = () => {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
  };
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
}
