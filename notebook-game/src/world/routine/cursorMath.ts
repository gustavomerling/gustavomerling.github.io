/** HTML pixels of the screen (`width` wide) per mouse pixel, from its real rect in the DOM. */
export function cursorScale(screen: Element | null, width: number) {
  const shown = screen?.getBoundingClientRect().width ?? 0;
  return shown > 0 ? width / shown : 1;
}

/** Tip of the cursor on screen (client pixels) while the real mouse is locked, for whoever follows it (minigames). */
export const virtualPointer = { active: false, x: 0, y: 0 };

export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

// Virtual cursor click: finds the element under the arrow tip and focuses/clicks it (the real mouse is locked).
let lastClick: { el: Element; t: number } | null = null;
const DOUBLE_MS = 350;

export function clickAt(_cursor: HTMLElement, tipX: number, tipY: number) {
  const el = document.elementFromPoint(tipX, tipY);
  if (!el) return;
  clickElement(el);
  // The real mouse is locked, so the browser never produces dblclick: two quick clicks on the same target make one.
  const now = performance.now();
  if (lastClick && lastClick.el === el && now - lastClick.t < DOUBLE_MS) {
    el.dispatchEvent(new MouseEvent('dblclick', { bubbles: true, cancelable: true, detail: 2 }));
    lastClick = null;
  } else lastClick = { el, t: now };
}

function clickElement(el: Element) {
  if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
    el.focus();
    return;
  }
  // As with a real click, leaving the field takes the focus away (and gives the keys back to the game).
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  // Lucide icons are SVG (not HTMLElement): walk up via closest to find the button.
  const btn = el.closest('button, [role="button"]');
  if (btn instanceof HTMLElement) { btn.click(); return; }
  el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
}

// The real mouse is locked, so :hover never fires. Duplicates each :hover rule as .vhover (applied by the virtual cursor).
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
    for (const rule of add) { try { sheet.insertRule(rule, sheet.cssRules.length); } catch { /* skip */ } }
  }
}

let hovered: Element[] = [];
/** Marks the element under the tip (and its ancestors) with .vhover, as the browser would with :hover. */
export function setVirtualHover(x: number, y: number) {
  const el = document.elementFromPoint(x, y);
  const next: Element[] = [];
  for (let n: Element | null = el; n; n = n.parentElement) next.push(n);
  for (const n of hovered) if (!next.includes(n)) n.classList.remove('vhover');
  for (const n of next) n.classList.add('vhover');
  hovered = next;
}

// Scrolls the nearest scrollable ancestor of the element under the tip.
export function scrollAt(x: number, y: number, dx: number, dy: number) {
  for (let n: Element | null = document.elementFromPoint(x, y); n; n = n.parentElement) {
    const s = getComputedStyle(n);
    const canY = /(auto|scroll)/.test(s.overflowY) && n.scrollHeight > n.clientHeight;
    const canX = /(auto|scroll)/.test(s.overflowX) && n.scrollWidth > n.clientWidth;
    if (canY || canX) { n.scrollBy(canX ? dx : 0, canY ? dy : 0); return; }
  }
}
