/**
 * Returns a new array with elements in random order (Fisher-Yates).
 * Does not mutate the original array.
 *
 * Future: accept an options object to support weighted shuffle,
 * difficulty-based soft-start, or seeded randomness.
 */
export function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
