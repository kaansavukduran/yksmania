import { simplifySquareRoot } from "./forge093Math";

export const firstTile = { area: 10, tiled: false, mark: 30 };
const decimal = (n: number) => String(n).replace(".", ",");

export function measureSquare({ area, tiled, mark }: typeof firstTile) {
  if (!Number.isInteger(area) || area < 1 || area > 25 ||
      !Number.isInteger(mark) || mark < 0 || mark > 100) throw new RangeError("Alan veya cetvel değeri sınır dışında.");
  const across = tiled ? 2 : 1;
  const total = area * across * across;
  const root = simplifySquareRoot(total)!;
  const exact = root.inside === 1 ? String(root.outside)
    : (root.outside === 1 ? "" : String(root.outside)) + "√" + root.inside;
  const target = Math.floor(root.value * 10);
  const hit = mark * mark === total * 100;
  const bracket = mark * mark < total * 100 && total * 100 < (mark + 1) ** 2;
  const cm = decimal(mark / 10);
  const next = decimal((mark + 1) / 10);
  const trial = decimal(mark * mark / 100);
  const proof = hit ? cm + "² = " + total + ". İşaret kenara tam denk geliyor."
    : bracket ? cm + "² = " + trial + " < " + total + " < " + decimal((mark + 1) ** 2 / 100) + " = " + next +
      "². Kenar " + mark + " ile " + (mark + 1) + " mm arasında."
    : cm + "² = " + trial + (mark < target ? " < " + total + ". İşareti sağa taşı." : " > " + total + ". İşareti sola taşı.");
  const reading = "Alan " + total + " cm². Kenar " + exact + " cm. İşaret " + mark + " mm, yani " + cm + " cm.";
  return { area, total, mark, across, target, exact, side: root.value, proof, reading, hit, bracket };
}
