// A text field is focused (e.g.: the password on the notebook): game keys go to it.
export function isTyping() {
  const el = document.activeElement;
  return el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement;
}
