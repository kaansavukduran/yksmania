import { expect, it } from "vitest";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { torqueHingeAt, torqueHingeTitle } from "../src/learning/torqueHingeEvidence";

it("balances the forces and both moments at each selectable height", () => {
  for (const step of [2, 3, 4, 5, 6]) {
    const state = torqueHingeAt(step);
    expect(state.height).toBe(step / 2);
    expect(state.weightArm).toBe(1);
    expect(state.pull * state.height - 40 * state.weightArm).toBeCloseTo(0);
    expect(state.reactionX - state.pull).toBe(0);
    expect(state.reactionY - 40).toBe(0);
  }
  expect(torqueHingeAt(4)).toMatchObject({ pull: 20, reactionX: 20, reactionY: 40 });
});

it("opens the same verified diagram and worked example in both study surfaces", () => {
  const guide = studyGuide("tork-denge")!;
  const sheet = studyCheatSheet("detail-371")!;
  for (const content of [guide, sheet]) {
    expect(content.sections.find((section) => section.title === torqueHingeTitle)?.figureTitle).toBe(torqueHingeTitle);
  }
  const exampleTitle = "Menteşeye bağlı eğik çubuğu yatay kuvvetle tut";
  expect(guide.examples.find((example) => example.title === exampleTitle)?.steps[0].figureTitle).toBe(torqueHingeTitle);
  expect(sheet.examples.find((example) => example.title === exampleTitle)?.stepFigures?.[0]).toBe(torqueHingeTitle);
});
