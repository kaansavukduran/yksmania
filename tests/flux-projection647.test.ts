import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { fluxProjectionAt, fluxProjectionTitle } from "../src/learning/fluxProjectionEvidence";

it("compares the projected square with the two fixed faces through both changes of order", () => {
  expect(fluxProjectionAt(0)).toMatchObject({ square: 0, disk: 243, rectangle: 128 });
  expect(fluxProjectionAt(30).square).toBeCloseTo(128);
  expect(fluxProjectionAt(60).square).toBeLessThan(243);
  expect(fluxProjectionAt(75).square).toBeGreaterThan(243);
  expect(fluxProjectionAt(90).square).toBe(256);
});

it("includes the same diagram in the section and example on both surfaces", () => {
  const guide = studyGuide("elektromanyetik-induksiyon")!;
  const sheet = studyCheatSheet("detail-382")!;
  for (const content of [guide, sheet]) {
    expect(content.sections.find(({ title }) => title === fluxProjectionTitle)?.figureTitle).toBe(fluxProjectionTitle);
  }
  const example = "Kareyi eğ, akıları tekrar sırala";
  expect(guide.examples.find(({ title }) => title === example)?.steps[1].figureTitle).toBe(fluxProjectionTitle);
  expect(sheet.examples.find(({ title }) => title === example)?.stepFigures?.[1]).toBe(fluxProjectionTitle);
});
