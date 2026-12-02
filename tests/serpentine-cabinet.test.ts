import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { osymRows } from "../src/learning/osym";
import { serpentineCabinetExampleTitle, serpentineCabinetTitle, serpentineCell } from "../src/learning/serpentineCabinet";

it("changes row directions and keeps each pair of adjacent row sums constant", () => {
  expect([1, 2, 3].map((row) => serpentineCell(6, row, 2))).toEqual([10, 15, 22]);
  for (const width of [4, 6, 13]) {
    for (const row of [0, 1, 4, 5]) {
      const next = row + 1;
      for (let column = 0; column < width; column++) {
        expect(serpentineCell(width, row, column) + serpentineCell(width, next, column)).toBe(2 * next * width + 1);
      }
    }
  }
  expect(serpentineCell(13, 3, 8)).toBe(44);
  expect(serpentineCell(13, 4, 8)).toBe(61);
  expect(serpentineCell(13, 5, 8)).toBe(70);
  expect(osymRows.find(({ y, e, test, q }) => y === 2025 && e === "TYT" && test === "Temel Matematik" && q === 27))
    .toMatchObject({ a: "B", physicalPage: 31, topic: "detail-210" });
  expect(studyCheatSheet("detail-210")?.examples.find(({ title }) => title === serpentineCabinetExampleTitle)?.stepFigures)
    .toContain(serpentineCabinetTitle);
});
