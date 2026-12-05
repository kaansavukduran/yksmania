import { expect, test } from "vitest";
import { bithyniaSites, bithyniaStudyExample, bithyniaStudyMap, bithyniaStudyMapTitle } from "../src/learning/bithyniaStudyMap";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

test("uses current geography to anchor the three source map groups", () => {
  expect(bithyniaSites.flat()).toHaveLength(12);
  expect(bithyniaStudyMap.steps).toEqual(["Marmara çevresi", "Karadeniz ve iç kesim", "Kuruluş çevresi"]);
  for (const [index, sites] of bithyniaSites.entries()) {
    const frame = JSON.stringify(bithyniaStudyMap.draw(0, index));
    for (const site of sites) expect(frame).toContain(site.name);
    expect(frame).toContain("≈ 50 km");
  }
  const [_, sogut, domanic] = bithyniaSites[2];
  expect(sogut.location[0]).toBeGreaterThan(domanic.location[0]);
  expect(sogut.location[1]).toBeGreaterThan(domanic.location[1]);
  expect(sectionFigures["osmanli-kurulus-siyaseti"]?.[bithyniaStudyMapTitle]).toBe(bithyniaStudyMap);
  for (const reader of [studyGuide("osmanli-kurulus-siyaseti")!, studyCheatSheet("detail-233")!]) {
    expect(reader.sections.find(({ title }) => title === bithyniaStudyMapTitle)?.figureTitle).toBe(bithyniaStudyMapTitle);
    expect(reader.examples.some(({ title }) => title === bithyniaStudyExample.title)).toBe(true);
  }
});
