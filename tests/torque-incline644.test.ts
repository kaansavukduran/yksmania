import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { torqueInclineAt, torqueInclineTitle } from "../src/learning/torqueInclineEvidence";

it("preserves both force balances and the moment of the right-hand force at all angles", () => {
  for (const angle of [15, 30, 45, 60, 75]) {
    const model = torqueInclineAt(angle);
    expect(model.forceUp).toBe(16);
    expect(model.forceUp * 2.5).toBe(40);
    expect(model.reactionUp + model.forceUp).toBe(40);
    expect(model.reactionLeft).toBe(model.forceRight);
    expect(model.force).toBeCloseTo(Math.hypot(model.forceRight, model.forceUp));
  }
  expect(torqueInclineAt(30).force).toBeCloseTo(32);
  expect(torqueInclineAt(75).forceRight).toBeLessThan(torqueInclineAt(15).forceRight);
});

it("connects the same figure to the lesson, study sheet, and worked example", () => {
  const guide = studyGuide("tork-denge")!;
  const sheet = studyCheatSheet("detail-371")!;
  for (const content of [guide, sheet]) {
    expect(content.sections.find(({ title }) => title === torqueInclineTitle)?.figureTitle).toBe(torqueInclineTitle);
  }
  const exampleTitle = "Çubuğu çeken kuvvetin açısı 30° olursa";
  expect(guide.examples.find(({ title }) => title === exampleTitle)?.steps[0].figureTitle).toBe(torqueInclineTitle);
  expect(sheet.examples.find(({ title }) => title === exampleTitle)?.stepFigures?.[0]).toBe(torqueInclineTitle);
});
