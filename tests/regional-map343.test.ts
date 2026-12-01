import { expect, it } from "vitest";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { regionalMapFigure, regionalMapTitle } from "../src/learning/regionalMap343";

it("retains identical geography across all periods and highlights only the related locations", () => {
  const frames = [0, 1, 2].map((index) => regionalMapFigure.draw(0, index));
  const coordinates = frames.map((frame) => frame.els.filter((element) => element.k === "ball").map(({ c }) => c));
  expect(coordinates[0]).toEqual(coordinates[1]);
  expect(coordinates[1]).toEqual(coordinates[2]);
  expect(frames.map((frame) => frame.els.filter((el) => el.k === "ball" && el.tone === "a").length)).toEqual([1, 3, 5]);
  expect(frames[0].readout?.[0]).toContain("uluslararası bir yönetim öngördü");
  expect(frames[1].readout?.[0]).toContain("Gazze Şeridi Mısır’ın denetimindeydi");
  expect(frames[2].readout?.[0]).toContain("Doğu Kudüs’e işaret eder");
  expect(frames[2].readout?.[0]).not.toContain("1949");
});

it("binds the three-period distinction to the lesson, separate copy sheet, and worked example", () => {
  const lesson = studyGuide("ikinci-dunya-savasi-sonrasi");
  const sheet = studyCheatSheet("detail-249");
  const section = lesson?.sections.find(({ title }) => title === regionalMapTitle);
  const copy = sheet?.sections.find(({ title }) => title === regionalMapTitle);
  expect(copy?.figureTitle).toBe(regionalMapTitle);
  expect(section?.table?.rows).toHaveLength(3);
  expect(copy?.table).toBe(section?.table);
  expect(sheet?.examples.some((entry) => entry.stepFigures?.includes(regionalMapTitle))).toBe(true);
});
