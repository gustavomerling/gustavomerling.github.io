import { SCREEN, SCREEN_FILL } from '../../game/places';

/** Pixels do HTML da tela por pixel do mouse: a tela aparece com SCREEN_FILL da vista (limitada pela largura ou altura). */
export function cursorScale() {
  const shown = SCREEN_FILL * Math.min(window.innerWidth, (window.innerHeight * 16) / 9);
  return SCREEN.px / shown;
}

export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** Clique do cursor virtual: acha o elemento sob a ponta da seta e foca/clica nele (o mouse real está travado). */
export function clickAt(cursor: HTMLElement) {
  const r = cursor.getBoundingClientRect();
  const x = r.left + r.width * 0.17; // ponta da seta do MousePointer2
  const y = r.top + r.height * 0.17;
  const el = document.elementFromPoint(x, y);
  if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) el.focus();
  else if (el instanceof HTMLElement && el.closest('button')) el.closest('button')!.click();
  else if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
}
