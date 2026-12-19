/** Rota /os (também funciona com a base de produção, ex.: /notebook-game/dist/os). */
export function isOsRoute(pathname: string) {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '/os' || clean.endsWith('/os');
}
