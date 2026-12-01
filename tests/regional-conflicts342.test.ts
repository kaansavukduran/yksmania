import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import {
  arabIsraeliTimelineTitle, arabIsraeliTimelineFigure, iranIraqTimelineTitle, iranIraqTimelineFigure,
} from "../src/learning/regionalConflicts342";

it("places the event years on a linear scale and leaves distinct actions in their own step", () => {
  const cases = [
    { figure: arabIsraeliTimelineFigure, years: [1948, 1956, 1967, 1973, 1978, 1979],
      phrases: ["yerinden edilmesi", "Acil Durum Gücü", "242 sayılı", "338 sayılı", "17 Eylül 1978", "26 Mart 1979"] },
    { figure: iranIraqTimelineFigure, years: [1980, 1987, 1988],
      phrases: ["22 Eylül 1980", "20 Temmuz 1987", "20 Ağustos’ta yürürlüğe girdi"] },
  ];
  for (const { figure, years, phrases } of cases) for (const [i, year] of years.entries()) {
    const frame = figure.draw(0, i);
    const points = frame.els.filter((element) => element.k === "ball" && element.tone === "a");
    expect(points).toHaveLength(1);
    expect(points[0]).toMatchObject({ c: [0.9 + 9.4 * (year - years[0]) / (years.at(-1)! - years[0]), 1.8] });
    expect(frame.readout?.[0]).toContain(phrases[i]);
  }
  expect(iranIraqTimelineFigure.draw(0, 1).readout?.[0]).not.toContain("20 Ağustos");
  expect(iranIraqTimelineFigure.draw(0, 2).readout?.[0]).toContain("619 sayılı");
});

it("shares the two comparison tables and model references with the separate Kopya Kağıdı", () => {
  const guide = studyGuide("ikinci-dunya-savasi-sonrasi");
  const sheet = studyCheatSheet("detail-249");
  for (const [title, rows] of [[arabIsraeliTimelineTitle, 6], [iranIraqTimelineTitle, 3]] as const) {
    const inGuide = guide?.sections.find((section) => section.title === title);
    const inSheet = sheet?.sections.find((section) => section.title === title);
    expect(inGuide?.table?.rows).toHaveLength(rows);
    expect(inSheet?.table).toBe(inGuide?.table);
    expect(inSheet?.figureTitle).toBe(title);
    expect(sheet?.examples.some((example) => example.stepFigures?.includes(title))).toBe(true);
  }
});
