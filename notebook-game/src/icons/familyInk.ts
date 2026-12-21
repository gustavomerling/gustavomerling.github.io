/** Font size of the initial in the 64 grid, by number of characters. */
export function letterSize(text: string): number {
  if (text.length <= 1) return 30;
  if (text.length === 2) return 23;
  return 18;
}
