import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { buoyancyPracticeGroup, buoyancyRepairGroup, buoyancySourceReview, buoyancySourceReviewTitle } from "../src/learning/buoyancySourceReview";

it("binds the same current source exercises and worked examples to both readers", () => {
  const guide = studyGuide("sivilarin-kaldirma-kuvveti")!;
  const sheet = studyCheatSheet("detail-126")!;
  expect(buoyancySourceReview.filter((row) => row.group === buoyancyPracticeGroup)).toHaveLength(10);
  expect(buoyancySourceReview.filter((row) => row.group === buoyancyRepairGroup)).toHaveLength(4);
  for (const reader of [guide, sheet]) {
    expect(reader.recall.slice(-14)).toEqual(buoyancySourceReview);
    expect(reader.sections.find(({ title }) => title === buoyancySourceReviewTitle)?.table?.rows).toHaveLength(5);
    expect(reader.examples.slice(-3).map(({ scopeNote }) => scopeNote)).toEqual(["Ek pratik", "Ek pratik", "Ek pratik"]);
  }
});
