/**
 * Scrolls a block into view inside the modal's own scroll container
 * instead of changing the page URL hash (the site lives at /brands).
 */
export function scrollWithinSite(from: Element, selector: string): void {
  const site = from.closest('.bs-site');
  site?.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
