import { expect, it } from "vitest";
import { philosopherMapTitle, philosopherPlaceExample, philosopherPlaces } from "../src/learning/philosopherPlaces";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("keeps the places, work dates and teacher's map aligned across both geographic views", () => {
  const map = sectionFigures["cagdas-felsefe"][philosopherMapTitle];
  const sheet = studyCheatSheet("detail-113")!;
  const section = sheet.sections.find(({ title }) => title === philosopherMapTitle)!;
  expect(map.steps).toHaveLength(5);
  expect(philosopherPlaces.map(({ city, when, map: view }) => [city, when, view])).toEqual([
    ["İstanbul", "1933", "Türkiye"],
    ["Ankara", "1949", "Türkiye"],
    ["Paris", "1934", "Dünya"],
    ["Paris", "1904–1921", "Dünya"],
    ["New Haven", "2002–2008", "Dünya"],
  ]);
  expect(section.table?.rows).toEqual(philosopherPlaces.map(({ person, city, when, work }) => [person, city, when, work]));
  for (const [i, place] of philosopherPlaces.entries()) {
    const result = map.draw(0, i, -1);
    expect(result.readout).toContain(place.work);
    expect(result.els.some((el) => el.k === "circle")).toBe(true);
    expect(result.els.some((el) => el.k === "text" && el.s === place.city)).toBe(true);
  }
  expect(sheet.examples.find(({ title }) => title === philosopherPlaceExample.title)?.stepFigures?.[0]).toBe(philosopherMapTitle);
});
