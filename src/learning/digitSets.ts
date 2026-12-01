export const digitSetsTitle = "Bir sayının küme sınırlarını izle";
export const digitSetMin = 1;
export const digitSetMax = 49;

export function digitSetMembership(n: number) {
  const even = n % 2 === 0;
  const endsInFour = n % 10 === 4;
  const twoDigits = n >= 10;
  let prime = n > 1;
  for (let factor = 2; factor * factor <= n; factor += 1) {
    if (n % factor === 0) {
      prime = false;
      break;
    }
  }
  return { even, endsInFour, twoDigits, prime };
}
