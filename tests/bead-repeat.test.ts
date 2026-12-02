import { expect, it } from "vitest";
import { beadCounts, beadRepeatExampleTitle, beadRepeatFigure, beadRepeatTitle } from "../src/learning/beadRepeat";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { osymRows } from "../src/learning/osym";

it("keeps the visible tails fixed and derives the missing beads from each repetition", () => {
  for (let n = 3; n <= 7; n++) {
    expect(beadCounts(n)).toMatchObject({ left: ["M", "M"], right: ["M", "S", "Y"], outsideGap: 2, insideGap: n - 2, total: n * 4 });
  }
  expect(beadRepeatFigure.draw(5, 2).readout?.[0]).toContain("İç fark 5 − 2 = 3. İpte 20 boncuk var.");
  expect(osymRows.find(({ y, e, test, q }) => y === 2019 && e === "TYT" && test === "Temel Matematik" && q === 25))
    .toMatchObject({ a: "C", physicalPage: 30, topic: "detail-210" });
  expect(studyCheatSheet("detail-210")?.examples.find(({ title }) => title === beadRepeatExampleTitle)?.stepFigures).toContain(beadRepeatTitle);
});
