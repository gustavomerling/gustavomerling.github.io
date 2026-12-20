/** Route /photos: procedural photo and avatar generator (preview). */
export function isPhotosRoute(pathname: string) {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  return clean === 'photos' || clean.endsWith('photos');
}
