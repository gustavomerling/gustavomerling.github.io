/** Route /brands: brand replacement planner. */
export function isBrandsRoute(pathname: string) {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  return clean === 'brands' || clean.endsWith('brands');
}