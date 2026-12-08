export function areAnagrams(first: string | null, second: string | null): boolean {
  if (first === null || second === null) {
    return false;
  }

  const normalize = (value: string): string[] =>
    [...value.toLowerCase()]
      .filter((character) => /[\p{L}\p{N}]/u.test(character))
      .sort();

  const normalizedFirst = normalize(first);
  const normalizedSecond = normalize(second);

  return (
    normalizedFirst.length === normalizedSecond.length &&
    normalizedFirst.every((character, index) => character === normalizedSecond[index])
  );
}
