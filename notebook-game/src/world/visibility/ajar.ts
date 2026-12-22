// Doors that are not fully closed, by id. It counts the swing: a closing door only leaves when the leaf reaches the frame.
type Listener = (id: string, open: boolean) => void;

export const ajar = new Set<string>();
const listeners = new Set<Listener>();

/** Called by the doors every frame: only a change counts. */
export function setAjar(id: string, open: boolean) {
  if (ajar.has(id) === open) return;
  if (open) ajar.add(id);
  else ajar.delete(id);
  for (const fn of listeners) fn(id, open);
}

export function onAjar(fn: Listener) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
