// Route /notes: viewer for physical notes/photos/letters (mock).
export function isNotesRoute(pathname: string) {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  return clean === 'notes' || clean.endsWith('notes');
}