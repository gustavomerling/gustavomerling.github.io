// Locks the mouse only when the game asks (buttons and keys), never on any click of the page.
let element: HTMLElement | null = null;

/** The element that locks the mouse (the canvas). */
export function setLockElement(el: HTMLElement | null) {
  element = el;
}

// After Esc the browser refuses a new lock for about a second: keep trying for a while.
const RETRY_MS = 250;
const TRIES = 8;

/** Call it from a click or key press. */
export function lockPointer(tries = TRIES) {
  if (!element || document.pointerLockElement) return;
  const again = () => {
    if (tries > 1) setTimeout(() => lockPointer(tries - 1), RETRY_MS);
  };
  try {
    // Older browsers return nothing instead of a promise.
    void Promise.resolve(element.requestPointerLock() as unknown).catch(again);
  } catch {
    again();
  }
}

export function unlockPointer() {
  if (document.pointerLockElement) document.exitPointerLock();
}
