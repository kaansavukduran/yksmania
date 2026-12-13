import { overflowCatchSupplement } from "../src/learning/overflowCatch";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import {
  buoyancyPracticeGroup,
  buoyancyRepairGroup,
  buoyancySourceReview,
  buoyancySourceReviewSupplement,
  buoyancySourceReviewTitle,
} from "../src/learning/buoyancySourceReview";
import { sailPressureExample } from "../src/learning/mebiSailPressure";
import { sourceBuoyancyTransferSupplements } from "../src/learning/sourceBuoyancyTransfer";

it("binds the same current source exercises and worked examples to both readers", () => {
  const guide = studyGuide("sivilarin-kaldirma-kuvveti")!;
  const sheet = studyCheatSheet("detail-126")!;
  expect(buoyancySourceReview.filter((row) => row.group === buoyancyPracticeGroup)).toHaveLength(10);
  expect(buoyancySourceReview.filter((row) => row.group === buoyancyRepairGroup)).toHaveLength(4);
  const expectedExamples = [
    ...buoyancySourceReviewSupplement.examples,
    ...sourceBuoyancyTransferSupplements.flatMap(({ examples }) => examples ?? []),
  ];
  expect(expectedExamples).toHaveLength(4);
  expect(expectedExamples.map(({ scopeNote }) => scopeNote)).toEqual(["Ek pratik", "Ek pratik", "Ek pratik", "Ek pratik"]);
  const expectedOrder = [...expectedExamples, sailPressureExample, ...overflowCatchSupplement.examples];
  expect(guide.examples.slice(-expectedOrder.length)).toEqual(expectedOrder);

  const sheetExamples = sheet.examples.slice(-expectedOrder.length);
  expect(sheetExamples).toHaveLength(expectedOrder.length);
  for (const [index, example] of expectedOrder.entries()) {
    const shown = sheetExamples[index];
    expect(shown.title).toBe(example.title);
    expect(shown.prompt).toBe(example.prompt);
    expect(shown.scopeNote).toBe(example.scopeNote);
    expect(shown.answer).toBe(`${example.answer} ${example.check}`);
    expect(shown.steps).toHaveLength(example.steps.length);
    for (const [stepIndex, step] of example.steps.entries()) {
      expect(shown.steps[stepIndex]).toContain(step.label);
      expect(shown.steps[stepIndex]).toContain(step.explanation);
      if (step.expression) expect(shown.steps[stepIndex]).toContain(step.expression);
      expect(shown.stepFigures?.[stepIndex]).toBe(step.figureTitle);
    }
  }
  for (const reader of [guide, sheet]) {
    expect(reader.recall.slice(-14)).toEqual(buoyancySourceReview);
    expect(reader.sections.find(({ title }) => title === buoyancySourceReviewTitle)?.table?.rows).toHaveLength(5);
  }
});
