import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { resolveGuideStep } from "../src/learning/guides/position";
import { pressureFirstPrediction, pressureMixedGroup, pressureRecall, pressureRepairGroup } from "../src/learning/sourcePressureRecall";

it("reuses the optional prediction and the two grouped practice sets in both readers", () => {
  expect(pressureRecall.filter(({ group }) => group === pressureMixedGroup)).toHaveLength(8);
  expect(pressureRecall.filter(({ group }) => group === pressureRepairGroup)).toHaveLength(4);
  expect(new Set(pressureRecall.map(({ prompt }) => prompt)).size).toBe(12);
  const guide = studyGuide("basinc");
  const sheet = studyCheatSheet("detail-125");
  expect(guide?.quickReference?.prediction).toEqual(pressureFirstPrediction);
  expect(sheet?.sections[0].prediction).toEqual(pressureFirstPrediction);
  for (const reader of [guide, sheet]) {
    expect(reader?.recall.filter(({ group }) => group === pressureMixedGroup || group === pressureRepairGroup)).toEqual(pressureRecall);
  }
});

it("keeps the published pressure reading and practice positions after adding the reference", () => {
  const guide = studyGuide("basinc")!;
  const count = guide.sections.length;
  expect(guide.sections[resolveGuideStep("basinc", 4, 31, count)].title).toBe("Durgun sıvıda düşey derinliği ölç");
  expect(guide.sections[30].title).toBe("Sprey şişesinde sıvı uca nasıl çıkar?");
  expect(resolveGuideStep("basinc", 31, 31, count)).toBe(count);
  expect(resolveGuideStep("basinc", 32, 31, count)).toBe(count + 1);
});
