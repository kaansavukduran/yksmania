import { expect, it } from "vitest";
import { circuitElementsExample } from "../src/learning/circuitElements";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { currentDirectionsExampleTitle, currentDirectionsSection, currentDirectionsTable, currentDirectionsTitle, currentExtraScope, currentNumericalExamples, currentSnapshot } from "../src/learning/currentDirections";
import { lessonGuides, studyGuide } from "../src/learning/guides";
import { resonanceObservationExample } from "../src/learning/resonanceObservation";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("keeps battery current rightward and compares both alternating peaks with the zero crossing", () => {
  const moments = [0, 1, 2];
  expect(moments.map((moment) => currentSnapshot(false, moment))).toEqual(Array(3).fill({ direction: 1, heats: true }));
  expect(moments.map((moment) => currentSnapshot(true, moment))).toEqual([
    { direction: 1, heats: true }, { direction: 0, heats: false }, { direction: -1, heats: true },
  ]);
  const figure = sectionFigures["alternatif-akim"][currentDirectionsTitle];
  expect(moments.map((moment) => figure.draw(moment, 1).els.flatMap((el) => el.k === "vec" ? [Math.sign(el.b[0] - el.a[0])] : [])))
    .toEqual([[1], [], [-1]]);
  expect(figure.draw(0, 1).readout?.[1]).toBe(figure.draw(2, 1).readout?.[1]);
  expect(figure.draw(1, 1).readout?.[1]).toBe("O anda akım dirençte ısı üretmez.");
});

it("puts the observation first in the existing lesson and sheet with the numerical examples still available", () => {
  const raw = lessonGuides.get("alternatif-akim")!;
  const guide = studyGuide("alternatif-akim")!;
  expect(guide.sections.map(({ title }) => title)).toEqual(raw.sections.map(({ title }) => title));
  expect(guide.sections[0]).toMatchObject({ title: currentDirectionsSection, figureTitle: currentDirectionsTitle });
  expect(guide.examples[0].title).toBe(currentDirectionsExampleTitle);
  expect(guide.examples[1]).toEqual(circuitElementsExample);
  expect(guide.examples[2]).toEqual(resonanceObservationExample);
  expect(guide.examples.slice(3)).toEqual(raw.examples.map((example) =>
    currentNumericalExamples.includes(example.title) ? { ...example, scopeNote: currentExtraScope } : example));
  expect(guide.examples.filter(({ scopeNote }) => scopeNote === currentExtraScope).map(({ title }) => title))
    .toEqual(currentNumericalExamples);
  const sheet = studyCheatSheet("detail-383")!;
  expect(sheet.sections.find(({ title }) => title === currentDirectionsSection))
    .toMatchObject({ figureTitle: currentDirectionsTitle, table: currentDirectionsTable });
  expect(sheet.examples[0].stepFigures).toEqual([currentDirectionsTitle, undefined, undefined]);
});
