import { SCREEN, SCREEN_FILL } from '../../game/places';

/** Pixels do HTML da tela por pixel do mouse. Baseado no rect real da tela no DOM. */
export function cursorScale() {
  const el = document.querySelector('.laptop-os, .os-screen');
  if (el) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0) return SCREEN.px / rect.width;
  }
  const shown = SCREEN_FILL * Math.min(window.innerWidth, (window.innerHeight * 16) / 9);
  return SCREEN.px / shown;
}

export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** Clique do cursor virtual: acha o elemento sob a ponta da seta e foca/clica nele (o mouse real está travado). */
export function clickAt(_cursor: HTMLElement, tipX: number, tipY: number) {
  const el = document.elementFromPoint(tipX, tipY);
  if (!el) return;
  if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
    el.focus();
    return;
  }
  // Ícones lucide são SVG (não HTMLElement): sobe pelo closest para achar o botão.
  const btn = el.closest('button, [role="button"]');
  if (btn instanceof HTMLElement) { btn.click(); return; }
  el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
}

/** O mouse real está travado, então :hover nunca dispara. Duplica cada regra :hover como .vhover (aplicada pelo cursor virtual). */
let hoverMirrored = false;
export function mirrorHoverRules() {
  if (hoverMirrored) return;
  hoverMirrored = true;
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try { rules = sheet.cssRules; } catch { continue; }
    const add: string[] = [];
    for (const r of Array.from(rules)) {
      if (r instanceof CSSStyleRule && r.selectorText.includes(':hover')) {
        add.push(`${r.selectorText.replace(/:hover/g, '.vhover')} { ${r.style.cssText} }`);
      }
    }
    for (const rule of add) { try { sheet.insertRule(rule, sheet.cssRules.length); } catch { /* ignora */ } }
  }
}

let hovered: Element[] = [];
/** Marca o elemento sob a ponta (e seus ancestrais) com .vhover, como o navegador faria com :hover. */
export function setVirtualHover(x: number, y: number) {
  const el = document.elementFromPoint(x, y);
  const next: Element[] = [];
  for (let n: Element | null = el; n; n = n.parentElement) next.push(n);
  for (const n of hovered) if (!next.includes(n)) n.classList.remove('vhover');
  for (const n of next) n.classList.add('vhover');
  hovered = next;
}

/** Rola o ancestral rolável mais próximo do elemento sob a ponta. */
export function scrollAt(x: number, y: number, dx: number, dy: number) {
  for (let n: Element | null = document.elementFromPoint(x, y); n; n = n.parentElement) {
    const s = getComputedStyle(n);
    const canY = /(auto|scroll)/.test(s.overflowY) && n.scrollHeight > n.clientHeight;
    const canX = /(auto|scroll)/.test(s.overflowX) && n.scrollWidth > n.clientWidth;
    if (canY || canX) { n.scrollBy(canX ? dx : 0, canY ? dy : 0); return; }
  }
}
