import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { lessonGuides, studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";
import { slitExampleTitle, slitExtraScope, slitNumericalExampleTitle, slitObservationSectionTitle, slitObservationTitle, slitScreenProfile, slitWidths } from "../src/learning/slitObservation";

it("uses the same optical model for the two observably different patterns", () => {
  const [narrow, , wide] = slitWidths;
  expect(slitScreenProfile(narrow, false).spacingMm).toBeGreaterThan(slitScreenProfile(wide, false).spacingMm);
  expect(slitScreenProfile(narrow, true).centralWidthMm).toBeGreaterThan(slitScreenProfile(wide, true).centralWidthMm);
  const figure = sectionFigures["isik-teorileri"][slitObservationTitle];
  expect(figure.draw(1, 0).readout?.[1]).toBe("Komşu aydınlık saçakların aralığı orta ayara göre daha geniş.");
  expect(figure.draw(1, 1).readout?.[1]).toBe("Merkezdeki aydınlık bölüm orta ayara göre daha geniş.");
});

it("opens the observation first and preserves the accepted reading order and numerical example", () => {
  const id = "isik-teorileri";
  const raw = lessonGuides.get(id)!;
  const guide = studyGuide(id)!;
  expect(guide.sections.map(({ title }) => title)).toEqual(raw.sections.map(({ title }) => title));
  expect(raw.examples[0].title).toBe(slitNumericalExampleTitle);
  expect(guide.examples[0].title).toBe(slitExampleTitle);
  expect(guide.examples[1]).toEqual({ ...raw.examples[0], scopeNote: slitExtraScope });
  const sheet = studyCheatSheet("detail-393")!;
  expect(sheet.sections.find(({ title }) => title === slitObservationSectionTitle)?.figureTitle).toBe(slitObservationTitle);
  expect(sheet.examples[0].stepFigures).toEqual([slitObservationTitle, undefined, undefined]);
  expect(sheet.examples[1].scopeNote).toBe(slitExtraScope);
});
