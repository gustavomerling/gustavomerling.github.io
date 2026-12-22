// Who owns the keyboard: a focused text field, or a game that captured it.
let captures = 0;
const listeners = new Set<() => void>();

export const isCaptured = () => captures > 0;
export function onCaptureChange(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

function setCaptures(n: number) {
  captures = n;
  for (const listener of listeners) listener();
}

/** A minigame takes every key (E included) until it calls the returned release. */
export function captureKeyboard() {
  setCaptures(captures + 1);
  let held = true;
  return () => {
    if (held) setCaptures(captures - 1);
    held = false;
  };
}

/** Game keys (E, C, Tab, ') are off: a field is focused (e.g.: the notebook password) or a minigame has the keyboard. */
export function isTyping() {
  if (isCaptured()) return true;
  const el = document.activeElement;
  return el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement;
}
