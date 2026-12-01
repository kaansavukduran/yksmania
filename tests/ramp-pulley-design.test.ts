import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { rampPulleyDesign, rampPulleyExampleTitle, rampPulleyTitle } from "../src/learning/rampPulleyDesign";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("compares pull and rope travel with the same work in both layouts", () => {
  expect(rampPulleyDesign(1, 7)).toEqual({ force: 10, travel: 1, work: 10, fits: false });
  expect(rampPulleyDesign(2, 7)).toEqual({ force: 5, travel: 2, work: 10, fits: true });
  expect(rampPulleyDesign(2, 4).fits).toBe(false);
  expect(rampPulleyDesign(1, 10).fits).toBe(true);
  const figure = sectionFigures["basit-makineler-ayt"][rampPulleyTitle];
  expect(figure.draw(7, 0).readout?.join(" ")).toContain("Düzenek sınırı aşar");
  expect(figure.draw(7, 1).readout?.join(" ")).toContain("Düzenek iki sınırı karşılar");
});

it("keeps the combination table and last worked step in the separate Kopya Kağıdı", () => {
  const sheet = studyCheatSheet("detail-373")!;
  expect(sheet.sections.find(({ title }) => title === rampPulleyTitle)?.table?.rows)
    .toEqual([["Sabit makara", "10", "1", "10"], ["Hareketli makara", "5", "2", "10"]]);
  expect(sheet.examples.find(({ title }) => title === rampPulleyExampleTitle)?.stepFigures)
    .toEqual([undefined, undefined, rampPulleyTitle]);
});
