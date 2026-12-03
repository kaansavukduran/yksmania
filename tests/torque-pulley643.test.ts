import { expect, it } from "vitest";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { torquePulleyFigure } from "../src/learning/sectionFigures/torquePulleyEvidenceFigure";
import { leftPulleyArm, rightPulleyArm, torquePulleyAt, torquePulleyTitle } from "../src/learning/torquePulleyEvidence";

it("balances torque and weight for all loads with the two rope forces pointing in opposite directions", () => {
  for (const weight of [20, 30, 40, 50, 60]) {
    const { ropeForce, reaction } = torquePulleyAt(weight);
    expect((leftPulleyArm + rightPulleyArm) * ropeForce).toBeCloseTo(rightPulleyArm * weight);
    expect(reaction).toBe(weight);
    const ropeArrows = torquePulleyFigure.draw(weight, 1).els.flatMap((element) =>
      element.k === "vec" && element.tone === "a" ? [element] : [],
    );
    expect(ropeArrows).toHaveLength(2);
    expect(ropeArrows[0].b[1] - ropeArrows[0].a[1]).toBeLessThan(0);
    expect(ropeArrows[1].b[1] - ropeArrows[1].a[1]).toBeGreaterThan(0);
  }
  expect(torquePulleyAt(40)).toEqual({ ropeForce: 30, reaction: 40 });
});

it("keeps the mechanism and the force diagram with the worked example in both surfaces", () => {
  const guide = studyGuide("tork-denge")!;
  const sheet = studyCheatSheet("detail-371")!;
  for (const content of [guide, sheet]) {
    expect(content.sections.find((section) => section.title === torquePulleyTitle)?.figureTitle).toBe(torquePulleyTitle);
  }
  const exampleTitle = "Biri çubuğu aşağı, biri yukarı çeken iki ip";
  expect(guide.examples.find((example) => example.title === exampleTitle)?.steps[0].figureTitle).toBe(torquePulleyTitle);
  expect(sheet.examples.find((example) => example.title === exampleTitle)?.stepFigures?.[0]).toBe(torquePulleyTitle);
});
