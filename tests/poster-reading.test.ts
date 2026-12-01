import { expect, it } from "vitest";
import { posterReadingExample, posterReadingTitle, workshopPoster } from "../src/learning/posterReading";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("uses the same poster facts in the drawing, transcript and worked example", () => {
  const sheet = studyCheatSheet("detail-282")!;
  const section = sheet.sections.find(({ figureTitle }) => figureTitle === posterReadingTitle)!;
  const figure = sectionFigures["metin-tablo-gorsel-yorumlama"][posterReadingTitle];
  const values = ["12 Şubat · 14.00", "16 yaş ve üzeri", "Ön kayıt zorunlu", "Giriş ücretsiz", "20 kişi"];
  expect(workshopPoster.details.map(({ value }) => value)).toEqual(values);
  expect(section.table?.rows.map((row) => row[1])).toEqual(values);
  for (const value of values) expect(figure.alt).toContain(value);
  for (const step of [0, 1, 2]) {
    const drawn = figure.draw(0, step).els.flatMap((el) => el.k === "text" ? [el.s] : []);
    for (const value of values) expect(drawn).toContain(value);
  }
  expect(sheet.examples.find(({ title }) => title === posterReadingExample.title)?.stepFigures?.[0]).toBe(posterReadingTitle);
});
