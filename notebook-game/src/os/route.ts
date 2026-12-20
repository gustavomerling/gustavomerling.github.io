// Route /os (also works with the production base, e.g.: /notebook-game/dist/os).
export function isOsRoute(pathname: string) {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '/os' || clean.endsWith('/os');
}

// Route /3d: viewer and refiner of the game's 3D assets.
export function is3dRoute(pathname: string) {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '/3d' || clean.endsWith('/3d');
}
