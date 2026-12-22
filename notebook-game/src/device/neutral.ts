// The brand apps ship with demo content about another missing person. In the game only its
// everyday part may show up, or it would mix with the story being played.
const DEMO_STORY = /marina|henrique|salles|clara\b|4821|0314|03\/14|march 14|missing|disappear|notebook|locked|password|\bbox\b|unsolved/i;

export function neutral<T>(items: readonly T[]): T[] {
  return items.filter((item) => !DEMO_STORY.test(JSON.stringify(item)));
}
