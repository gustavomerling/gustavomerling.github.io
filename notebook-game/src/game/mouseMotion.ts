import { createMouseFilter } from './mouseFilter';

// The movement of the locked mouse, already without the browser's jumps. The camera and the notebook cursor read from here.
type Listener = (dx: number, dy: number) => void;

const listeners = new Set<Listener>();
export const mouseFilter = createMouseFilter();

function onMove(e: MouseEvent) {
  const motion = mouseFilter.next(e.movementX, e.movementY);
  if (motion) for (const fn of listeners) fn(motion[0], motion[1]);
}

/** Calls `fn` on every real movement. Returns the function that stops it. */
export function onMouseMotion(fn: Listener) {
  if (listeners.size === 0) {
    document.addEventListener('mousemove', onMove);
    document.addEventListener('pointerlockchange', mouseFilter.reset);
  }
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
    if (listeners.size > 0) return;
    document.removeEventListener('mousemove', onMove);
    document.removeEventListener('pointerlockchange', mouseFilter.reset);
  };
}
