import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { kayseriClimateExampleTitle, kayseriClimateFigure, kayseriClimateNormals, kayseriClimateTitle } from "../src/learning/mgmClimateNormals334";

it("binds all 125 physical booklet entries and checks the last 65 page positions against the key", () => {
  const rows = osymRows.filter(({ y, e }) => y === 2018 && e === "TYT");
  expect(rows).toHaveLength(125);
  expect(rows.every(({ physicalPage }) => physicalPage && physicalPage >= 3 && physicalPage <= 40)).toBe(true);
  const pageKeys = [
    { test: "Türkçe", first: 3, keys: ["ECEE", "BB", "EDCC", "DCBED", "CDDB", "AADA", "CAE", "EED", "AEA", "CB", "DB", "CD", "BD"] },
    { test: "Sosyal Bilimler", first: 16, keys: ["BCDC", "ACCAE", "BBDB", "EEAE", "DBDA", "AECB"] },
  ];
  for (const { test, first, keys } of pageKeys) {
    expect(rows.filter((row) => row.test === test).map(({ a, physicalPage }) => [a, physicalPage]))
      .toEqual(keys.flatMap((key, index) => [...key].map((answer) => [answer, first + index])));
  }
});

it("uses the monthly normals for the chart, table, and seasonal comparison", () => {
  const values = kayseriClimateNormals;
  const sheet = studyCheatSheet("detail-45");
  const rows = sheet?.sections.find(({ title }) => title === kayseriClimateTitle)?.table?.rows;
  expect(rows).toHaveLength(12);
  expect(rows?.[0]).toEqual(["Ocak", "−1,0", "38,0"]);
  expect(rows?.[6]).toEqual(["Temmuz", "22,7", "11,9"]);
  expect(Math.max(...values.temperature) - Math.min(...values.temperature)).toBeCloseTo(23.7);
  expect(Math.max(...values.precipitation)).toBe(57.9);
  for (const [index, temperature] of values.temperature.entries()) {
    const { els } = kayseriClimateFigure.draw(index + 1, 0);
    const marker = els.find((element) => element.k === "ball");
    const bar = els.filter((element) => element.k === "poly" && !element.open)[index];
    if (marker?.k !== "ball" || bar.k !== "poly") throw new Error("Expected the chosen month marker and bar");
    expect((marker.c[1] - 5.45) / 0.132).toBeCloseTo(temperature, 10);
    expect(bar.ps[2][1] / 0.059).toBeCloseTo(values.precipitation[index], 10);
  }
  expect(sheet?.examples.find(({ title }) => title === kayseriClimateExampleTitle)?.stepFigures?.[0]).toBe(kayseriClimateTitle);
});
