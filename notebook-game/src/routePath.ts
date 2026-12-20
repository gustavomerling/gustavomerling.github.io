/**
 * Current preview route. Hash routes win over the pathname: on GitHub Pages
 * deep links like /notebook-game/dist/photos redirect (root 404.html) to
 * /notebook-game/dist/#/photos, so every page opens from the same index.
 */
export function routePath(): string {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  return hash ? `/${hash}` : window.location.pathname;
}
