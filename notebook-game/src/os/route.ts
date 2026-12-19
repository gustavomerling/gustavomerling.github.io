/** Rota /os (também funciona com a base de produção, ex.: /notebook-game/dist/os). */
export function isOsRoute(pathname: string) {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '/os' || clean.endsWith('/os');
}

/** Rota /3d: visualizador e refinador de assets 3D do jogo. */
export function is3dRoute(pathname: string) {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '/3d' || clean.endsWith('/3d');
}
