import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { osymRows } from "../src/learning/osym";
import { perpendicularRoadDistances, roadDistancesExampleTitle, roadDistancesFigure, roadDistancesTitle } from "../src/learning/perpendicularRoadDistances";

it("uses perpendicular segments and keeps equal distances explicit", () => {
  for (let x = 1; x <= 8; x++) {
    const main = perpendicularRoadDistances(x, "main");
    const side = perpendicularRoadDistances(x, "side");
    expect(main.map(({ distance }) => distance)).toEqual([2, 5, x]);
    expect(side.map(({ distance }) => distance)).toEqual([6, 2, 4]);
    for (const item of main) expect(item.to).toEqual([0, item.from[1]]);
    for (const item of side) expect(item.to).toEqual([item.from[0], 0]);
  }
  expect(roadDistancesFigure.draw(2, 0).readout?.[0]).toContain("A (2) = C (2) < B (5)");
  expect(roadDistancesFigure.draw(8, 1).readout?.[0]).toContain("B (2) < C (4) < A (6)");
  expect(osymRows.find(({ y, e, test, q }) => y === 2019 && e === "TYT" && test === "Temel Matematik" && q === 6))
    .toMatchObject({ a: "B", physicalPage: 25, topic: "detail-205" });
  expect(studyCheatSheet("detail-205")?.examples.find(({ title }) => title === roadDistancesExampleTitle)?.stepFigures).toContain(roadDistancesTitle);
});
