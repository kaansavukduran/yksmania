import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { dopplerExampleTitle, dopplerExtraScope, dopplerMotions, dopplerNumericalExamples, dopplerObservation, dopplerObservationTitle } from "../src/learning/dopplerObservation";
import { lessonGuides, studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";
import { parallelDopplerExampleTitle, parallelDopplerSupplement, parallelDopplerTitle } from "../src/learning/parallelDoppler";

it("shows why approaching source and observer both raise frequency while only one changes spacing", () => {
  const [sourceApproaches, sourceLeaves, observerApproaches, observerLeaves] =
    dopplerMotions.map((motion) => dopplerObservation(motion, 1));
  expect(sourceApproaches.forwardWavelength).toBeLessThan(0.5);
  expect(sourceLeaves.forwardWavelength).toBeGreaterThan(0.5);
  expect(observerApproaches.forwardWavelength).toBe(0.5);
  expect(observerLeaves.forwardWavelength).toBe(0.5);
  expect(sourceApproaches.receivedFrequency).toBeGreaterThan(680);
  expect(observerApproaches.receivedFrequency).toBeGreaterThan(680);
  expect(sourceLeaves.receivedFrequency).toBeLessThan(680);
  expect(observerLeaves.receivedFrequency).toBeLessThan(680);
  const figures = sectionFigures["doppler-etkisi"];
  expect(figures[dopplerObservationTitle].draw(0, 0).readout).toContain("Duyulan sesin perdesi aynı.");
  const rest = figures["Hareket eden kaynağın izini çiz"].draw(0, 0);
  expect(rest.els.some((el) => el.k === "vec")).toBe(false);
  expect(rest.els.some((el) => el.k === "text" && el.s === "ön: eşit")).toBe(true);
});

it("keeps the five numerical examples available as extra practice and the reading positions stable", () => {
  const raw = lessonGuides.get("doppler-etkisi")!;
  const guide = studyGuide("doppler-etkisi")!;
  expect(guide.sections.map(({ title }) => title)).toEqual([...raw.sections.map(({ title }) => title), parallelDopplerTitle]);
  expect(guide.examples.slice(1)).toEqual([
    ...raw.examples.map((example) =>
      dopplerNumericalExamples.includes(example.title) ? { ...example, scopeNote: dopplerExtraScope } : example),
    ...parallelDopplerSupplement.examples,
  ]);
  expect(guide.examples.filter(({ scopeNote }) => scopeNote === dopplerExtraScope).map(({ title }) => title))
    .toEqual(dopplerNumericalExamples);
  expect(guide.examples[0].title).toBe(dopplerExampleTitle);
  const sheet = studyCheatSheet("detail-394")!;
  expect(sheet.examples[0].stepFigures).toEqual([dopplerObservationTitle, undefined, undefined]);
  expect(sheet.examples.find(({ title }) => title === parallelDopplerExampleTitle)?.stepFigures)
    .toEqual([parallelDopplerTitle, parallelDopplerTitle, parallelDopplerTitle]);
  expect(sheet.sections.find(({ title }) => title === "Bir spektrum çizgisini karşılaştır")?.figureTitle)
    .toBe("Bir spektrum çizgisini karşılaştır");
});
