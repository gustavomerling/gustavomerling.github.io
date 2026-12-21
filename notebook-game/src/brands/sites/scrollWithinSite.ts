function scrollParent(el: Element): HTMLElement | null {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const { overflowY } = getComputedStyle(p);
    if ((overflowY === 'auto' || overflowY === 'scroll') && p.scrollHeight > p.clientHeight) return p;
  }
  return null;
}

/**
 * Like Element.scrollIntoView, but only moves the nearest scrollable ancestor.
 * The native call also scrolls every overflow:hidden ancestor (OS window,
 * desktop, page), which shifts the whole /os layout when a site is inside the browser.
 */
export function scrollInContainer(
  el: Element,
  opts: { block?: 'start' | 'center' | 'end'; smooth?: boolean; offset?: number } = {},
): void {
  const parent = scrollParent(el);
  if (!parent) return;
  const { block = 'start', smooth = false, offset = 0 } = opts;
  const pr = parent.getBoundingClientRect();
  const er = el.getBoundingClientRect();
  let top = parent.scrollTop + (er.top - pr.top);
  if (block === 'center') top -= (parent.clientHeight - er.height) / 2;
  else if (block === 'end') top -= parent.clientHeight - er.height;
  else top -= offset;
  parent.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'auto' });
}

/**
 * Scrolls a block into view inside the site's own scroll container
 * instead of changing the page URL hash (the site lives at /brands or in a browser window).
 */
export function scrollWithinSite(from: Element, selector: string): void {
  const site = from.closest('.bs-site');
  const target = site?.querySelector(selector);
  if (!target) return;
  const nav = site?.querySelector('.bs-nav');
  scrollInContainer(target, { smooth: true, offset: nav ? nav.getBoundingClientRect().height : 0 });
}
