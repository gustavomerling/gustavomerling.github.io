/** Route /games: the work minigames, free to try. */
export function isGamesRoute(pathname: string) {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  return clean === 'games' || clean.endsWith('/games');
}
