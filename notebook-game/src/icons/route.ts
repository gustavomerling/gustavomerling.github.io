/** Route /icons: icon option picker (3 options per brand, monopoly and system app). */
export function isIconsRoute(pathname: string) {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  return clean === 'icons' || clean.endsWith('/icons');
}
