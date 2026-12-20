/** Rota /mobile: visualizador de apps do celular (mock). */
export function isMobileRoute(pathname: string) {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  return clean === 'mobile' || clean.endsWith('mobile');
}
