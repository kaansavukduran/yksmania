import { expect, it } from "vitest";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { cyprusTimelineFigure, cyprusTimelineTitle } from "../src/learning/cyprusTimeline345";

it("gives the two 1974 operations and the ceasefire distinct dates", () => {
  const picks = cyprusTimelineFigure.picks!;
  expect(picks).toHaveLength(7);
  expect(picks[2].detail[0]).toContain("Türkiye, Yunanistan ve Birleşik Krallık");
  expect(picks[3].detail[0]).toContain("186 sayılı");
  expect(picks[4].detail[0]).toMatch(/15 Temmuz.*20 Temmuz.*14 Ağustos.*16 Ağustos/);
  expect(picks[6].detail[0]).toMatch(/15 Kasım.*18 Kasım.*541 sayılı/);
  const years = [1955, 1959, 1960, 1964, 1974, 1975, 1983];
  for (const [i, year] of years.entries()) {
    const figure = cyprusTimelineFigure.draw(0, 0, i);
    const active = figure.els.filter((el) => el.k === "ball" && el.tone === "a");
    expect(active).toHaveLength(1);
    const [dot] = active;
    if (dot.k !== "ball") throw new Error("Expected the selected year marker");
    expect(dot.c[0]).toBeCloseTo((year - 1955) * (9.6 / 28), 12);
    expect(dot.c[1]).toBeCloseTo((6 - i) * 1.6, 12);
  }
});

it("shares the date and document table with the separate Kopya Kağıdı", () => {
  const lesson = studyGuide("ikinci-dunya-savasi-sonrasi")?.sections.find(({ title }) => title === cyprusTimelineTitle);
  const sheet = studyCheatSheet("detail-249");
  const copy = sheet?.sections.find(({ title }) => title === cyprusTimelineTitle);
  expect(copy?.figureTitle).toBe(cyprusTimelineTitle);
  expect(copy?.table).toBe(lesson?.table);
  expect(copy?.table?.rows).toHaveLength(7);
  expect(sheet?.examples.some((entry) => entry.stepFigures?.includes(cyprusTimelineTitle))).toBe(true);
});
