import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { lessonGuides, studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";
import { transformerExtraScope, transformerModes, transformerNumericalExamples, transformerObservation, transformerObservationExampleTitle, transformerObservationSection, transformerObservationTitle, transformerUseTable } from "../src/learning/transformerObservation";

it("separates the initial DC transition, steady DC, ideal AC and AC losses", () => {
  expect(transformerModes.map((_, mode) => transformerObservation(mode, 2))).toEqual([
    { flux: "transition", output: "transient", relation: -1, loss: false },
    { flux: "steady", output: "none", relation: -1, loss: false },
    { flux: "alternating", output: "continuous", relation: -1, loss: false },
    { flux: "alternating", output: "continuous", relation: -1, loss: true },
  ]);
  expect([2, 4, 6].map((turns) => transformerObservation(2, turns).relation)).toEqual([-1, 0, 1]);
  const figure = sectionFigures.transformatorler[transformerObservationTitle];
  expect(figure.draw(6, 1).els.some(({ k }) => k === "vec")).toBe(false);
  expect(figure.draw(2, 0).els.some(({ k }) => k === "vec")).toBe(true);
  expect(figure.draw(4, 2).readout).toContain("İdeal modelde giriş ve çıkış gerilimleri eşit.");
});

it("keeps the original reading order and supplies the comparison in the lesson and the sheet", () => {
  const raw = lessonGuides.get("transformatorler")!;
  const guide = studyGuide("transformatorler")!;
  expect(guide.sections.map(({ title }) => title)).toEqual(raw.sections.map(({ title }) => title));
  expect(guide.sections[0]).toMatchObject({ title: transformerObservationSection, figureTitle: transformerObservationTitle });
  expect(guide.examples[0].title).toBe(transformerObservationExampleTitle);
  expect(guide.examples.slice(1)).toEqual(raw.examples.map((example) => ({ ...example, scopeNote: transformerExtraScope })));
  expect(guide.examples.filter(({ scopeNote }) => scopeNote === transformerExtraScope).map(({ title }) => title))
    .toEqual(transformerNumericalExamples);
  const sheet = studyCheatSheet("detail-384")!;
  expect(sheet.sections.find(({ title }) => title === "İletimde yüksek gerilim kaybı neden azaltır?")?.table).toEqual(transformerUseTable);
  expect(sheet.examples[0].stepFigures).toEqual([transformerObservationTitle, undefined, undefined]);
});
