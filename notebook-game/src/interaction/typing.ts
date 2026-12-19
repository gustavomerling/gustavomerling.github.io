/** Um campo de texto está focado (ex.: a senha no notebook): as teclas do jogo ficam para ele. */
export function isTyping() {
  const el = document.activeElement;
  return el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement;
}
