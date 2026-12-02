import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { repeatingSupplement208 } from "../src/learning/depth208";
import { fractionOfPiece, fractionOfPieceExampleTitle, fractionOfPieceTitle, lowerShelf, radicalHeight, rootHeightExampleTitle, rootHeightTitle, upperShelf } from "../src/learning/fractionAndRootComparison";

it("retains the original whole and divides one share by the number of people", () => {
  for (const [people, denominator] of [[2, 12], [3, 18], [4, 24], [5, 30]]) {
    const portion = fractionOfPiece(people);
    expect(portion).toEqual({ numerator: 1, denominator });
    expect(people * portion.numerator / portion.denominator).toBeCloseTo(1 / 6);
  }
});

it("uses the same interval for the plotted height and the squared comparison", () => {
  for (const n of [2, 3, 4, 5, 6, lowerShelf ** 2, upperShelf ** 2]) {
    const { height, inside } = radicalHeight(n);
    expect(height ** 2).toBeCloseTo(n, 12);
    expect(inside).toBe(lowerShelf < height && height < upperShelf);
  }
  expect([2, 3, 5, 6].filter((n) => radicalHeight(n).inside)).toEqual([3]);
});

it("matches the first twelve source questions and shows both solved sheet diagrams", () => {
  const records = osymRows.filter(({ y, e, subject, q }) => y === 2018 && e === "TYT" && subject === "tyt-matematik" && q <= 12);
  const keyed = [[22, "DEBC"], [23, "BCDA"], [24, "BEBD"]] as const;
  expect(records.map(({ physicalPage, a }) => [physicalPage, a]))
    .toEqual(keyed.flatMap(([page, key]) => [...key].map((letter) => [page, letter])));
  expect(studyCheatSheet("detail-202")?.examples.find(({ title }) => title === fractionOfPieceExampleTitle)?.stepFigures?.[0])
    .toBe(fractionOfPieceTitle);
  const rational = studyCheatSheet("detail-202");
  expect(rational?.sections.find(({ title }) => title === repeatingSupplement208.title)?.figureTitle)
    .toBe(repeatingSupplement208.figureTitle);
  expect(rational?.examples.map(({ title }) => title)).toEqual(expect.arrayContaining(repeatingSupplement208.examples.map(({ title }) => title)));
  expect(studyCheatSheet("detail-208")?.examples.find(({ title }) => title === rootHeightExampleTitle)?.stepFigures?.[0])
    .toBe(rootHeightTitle);
});
