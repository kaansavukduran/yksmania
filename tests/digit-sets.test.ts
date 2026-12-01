import { expect, it } from "vitest";
import { digitSetMembership, digitSetsTitle } from "../src/learning/digitSets";
import { digitSetsFigure } from "../src/learning/sectionFigures/digitSetsFigure";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";

it("puts each number into exactly the regions its definition requires", () => {
  const primes = new Set([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]);
  const endingInFour = new Set([4, 14, 24, 34, 44]);
  for (let n = 1; n <= 49; n++) {
    const expected = { even: n % 2 === 0, prime: primes.has(n), endsInFour: endingInFour.has(n), twoDigits: n >= 10 };
    expect(digitSetMembership(n)).toEqual(expected);
    const frame = digitSetsFigure.draw(n, 0);
    const point = frame.els.find((el) => el.k === "pt");
    if (point?.k !== "pt") throw Error("Missing selected number");
    const inside = frame.els.flatMap((el) => el.k === "circle"
      ? [Math.hypot(el.c[0] - point.p[0], el.c[1] - point.p[1]) < el.r]
      : []);
    expect(inside).toEqual([expected.even, expected.prime, expected.endsInFour]);

    const digitFrame = digitSetsFigure.draw(n, 1);
    const digitPoint = digitFrame.els.find((el) => el.k === "pt");
    if (digitPoint?.k !== "pt") throw Error("Missing digit group");
    expect(digitPoint.p[0] > 0).toBe(expected.twoDigits);
  }
});

it("uses the same memberships in the accessible quick-sheet table", () => {
  expect(studyCheatSheet("detail-222")?.sections).toContainEqual(expect.objectContaining({
    figureTitle: digitSetsTitle,
    table: expect.objectContaining({
      rows: expect.arrayContaining([["2", "Evet", "Evet", "Hayır", "1"], ["14", "Evet", "Hayır", "Evet", "2"]]),
    }),
  }));
});
