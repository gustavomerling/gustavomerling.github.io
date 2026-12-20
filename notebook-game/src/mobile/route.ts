/** Route /mobile: mobile operating system (preview). */
export function isMobileRoute(pathname: string) {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  return clean === 'mobile' || clean.endsWith('mobile');
}
