import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { expansionWorkedFigure, expansionWorkedTitle, magnetWorkedFigure, magnetWorkedTitle } from "../src/learning/foundationPhysicsWorkedExamples";
import { studyGuide } from "../src/learning/guides/index";
import { expansionWorkedFigures, magnetWorkedFigures } from "../src/learning/sectionFigures/foundationPhysicsWorkedFigures";

it.each([
  ["genlesme", "detail-120", expansionWorkedTitle, expansionWorkedFigure],
  ["miknatislar-ve-manyetik-alan", "detail-124", magnetWorkedTitle, magnetWorkedFigure],
])("shows %s figure only at the last step of its existing example", (lesson, topic, title, figure) => {
  const worked = studyGuide(lesson)?.examples.filter(example => example.title === title);
  expect(worked).toHaveLength(1);
  expect(worked?.[0].steps.map(step => step.figureTitle)).toEqual([undefined, undefined, figure]);
  const sheet = studyCheatSheet(topic)?.examples.filter(example => example.title === title);
  expect(sheet).toHaveLength(1);
  expect(sheet?.[0].stepFigures).toEqual([undefined, undefined, figure]);
});

it("distinguishes initial length from the extra two millimetres and shows paired outward forces", () => {
  const rod = expansionWorkedFigures[expansionWorkedFigure].draw();
  expect(rod.readout[0]).toContain("0,002 m = 2 mm");
  expect(rod.readout[1]).toContain("2,502 m");
  const magnets = magnetWorkedFigures[magnetWorkedFigure].draw();
  expect(magnets.els.filter(el => el.k === "text").slice(0,4).map(el => el.s)).toEqual(["N", "S", "S", "N"]);
  const directions = magnets.els.filter(el => el.k === "vec").map(el => el.b[0] - el.a[0]);
  expect(directions).toHaveLength(2);
  expect(directions[0]).toBeLessThan(0);
  expect(directions[1]).toBeCloseTo(-directions[0]);
});
