/** Semente aleatória curta (letras e números). */
export function randomSeed(): string {
  return Math.random().toString(36).slice(2, 10);
}
