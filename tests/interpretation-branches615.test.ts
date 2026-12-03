import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import {
  interpretationBranchesExample,
  interpretationBranchesFigure as figure,
  interpretationBranchesTitle,
} from "../src/learning/islamicInterpretationBranches";

it("keeps the two Şia branches and their distinct relation with jurisprudence", () => {
  expect(figure.picks?.map(({ label, detail }) => [label, detail[0]])).toEqual([
    ["İmamiye", expect.stringContaining("on iki imamı kabul eder")],
    ["Zeydiye", expect.stringContaining("on iki ile sınırlamaz")],
    ["Caferilik", expect.stringContaining("fıkhi eksendedir")],
  ]);
  const frame = figure.draw(0, 0, 2);
  const jurisprudence = frame.els.filter(element => element.k === "seg" && element.dash);
  expect(jurisprudence).toHaveLength(1);
  expect(jurisprudence[0]).toMatchObject({ a: [-2.5, expect.any(Number)], b: [-2.5, expect.any(Number)], bold: true });
  expect(frame.els.filter(element => element.k === "seg")).toHaveLength(3);
});

it("opens the same diagram from the normal lesson and the matching Kopya Kağıdı step", () => {
  const guide = studyGuide("islam-dusuncesinde-mezhepler")!;
  const sheet = studyCheatSheet("detail-86")!;
  for (const surface of [guide, sheet]) {
    expect(surface.sections.find(section => section.title === "İmamiye ve Zeydiye")?.figureTitle)
      .toBe(interpretationBranchesTitle);
  }
  expect(guide.examples.find(example => example.title === interpretationBranchesExample)?.steps[1].figureTitle)
    .toBe(interpretationBranchesTitle);
  expect(sheet.examples?.find(example => example.title === interpretationBranchesExample)?.stepFigures?.[1])
    .toBe(interpretationBranchesTitle);
});
