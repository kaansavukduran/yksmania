import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { mgmClimateTitle } from "../src/learning/mgmClimateNormals334";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("uses the same verified monthly values in both charts, the comparison table and the worked solution", () => {
  const figure = sectionFigures["turkiye-iklimi"][mgmClimateTitle];
  expect(figure.steps).toEqual(["Ankara", "Rize"]);
  expect(figure.param).toMatchObject({ min: 1, max: 12, step: 1, init: 10 });
  const guide = studyGuide("turkiye-iklimi");
  const sheet = studyCheatSheet("detail-45");
  const table = guide?.sections.find(({ title }) => title === mgmClimateTitle)?.table;
  expect(table?.rows).toHaveLength(12);
  expect(table?.rows[9]).toEqual(["Ekim", "13,9", "33,4", "17,2", "307,3"]);
  expect(sheet?.sections.find(({ title }) => title === mgmClimateTitle)?.table).toEqual(table);
  const example = sheet?.examples.find(({ title }) => title === "Aynı ayın yağış değerlerini karşılaştır");
  expect(example?.answer).toContain("273,9 mm");
  expect(example?.stepFigures?.[0]).toBe(mgmClimateTitle);
  for (let city = 0; city < 2; city++) {
    for (let month = 0; month < 12; month++) {
      const row = table!.rows[month];
      const temperature = row[1 + city * 2];
      const precipitation = row[2 + city * 2];
      const frame = figure.draw(month + 1, city);
      expect(frame.readout?.[0]).toContain(`${row[0]}: ${temperature} °C, ${precipitation} mm`);
      const bars = frame.els.filter((element) => element.k === "poly" && !element.open);
      expect(bars).toHaveLength(12);
      expect(bars.filter((element) => element.tone === "c")).toEqual([bars[month]]);
      const marker = frame.els.find((element) => element.k === "ball");
      const bar = bars[month];
      if (marker?.k !== "ball" || bar.k !== "poly") throw new Error("Expected a temperature marker and a precipitation bar");
      expect(marker.c[0]).toBeCloseTo((bar.ps[0][0] + bar.ps[1][0]) / 2, 12);
      expect((marker.c[1] - 5.45) / 0.132).toBeCloseTo(Number(temperature.replace(",", ".")), 10);
      expect(bar.ps[2][1] / 0.0131).toBeCloseTo(Number(precipitation.replace(",", ".")), 10);
    }
  }
});
