import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { resonanceObservation, resonanceObservationExampleTitle, resonanceObservationSection, resonanceObservationTable, resonanceObservationTitle } from "../src/learning/resonanceObservation";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("keeps finite current at resonance and reduces it with an added ohmic resistance", () => {
  const [low, balance, high] = [0, 1, 2].map((position) => resonanceObservation(position, false));
  const lossy = resonanceObservation(1, true);
  expect(low.capacitiveEffect).toBeGreaterThan(low.inductiveEffect);
  expect(high.inductiveEffect).toBeGreaterThan(high.capacitiveEffect);
  expect(balance.inductiveEffect).toBe(balance.capacitiveEffect);
  expect(balance.relativeCurrent).toBe(1);
  expect(balance.relativeCurrent).toBeGreaterThan(low.relativeCurrent);
  expect(balance.relativeCurrent).toBeGreaterThan(high.relativeCurrent);
  expect(lossy).toMatchObject({ balanced: true, relativeCurrent: 0.5 });
});

it("attaches the qualitative lesson and keeps the earlier quantitative resonance graph available", () => {
  const guide = studyGuide("alternatif-akim")!;
  expect(guide.sections.find(({ title }) => title === resonanceObservationSection))
    .toMatchObject({ figureTitle: resonanceObservationTitle, table: resonanceObservationTable });
  expect(guide.examples[2].title).toBe(resonanceObservationExampleTitle);
  const sheet = studyCheatSheet("detail-383")!;
  expect(sheet.sections.find(({ title }) => title === resonanceObservationSection))
    .toMatchObject({ figureTitle: resonanceObservationTitle, table: resonanceObservationTable });
  expect(sheet.examples[2].stepFigures).toEqual([resonanceObservationTitle, undefined, undefined]);
  expect(sectionFigures["alternatif-akim"]["Rezonans hangi devrede akımı büyütür?"].param?.unit).toBe(" Hz");
});
