/** Rota /notes: visualizador de notas/fotos/cartas físicas (mock). */
export function isNotesRoute(pathname: string) {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  return clean === 'notes' || clean.endsWith('notes');
}