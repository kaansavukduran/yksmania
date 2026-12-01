import { expect, it } from "vitest";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { iranIraqMapFigure, iranIraqMapTitle } from "../src/learning/iranIraqMap344";

it("keeps the waterway and towns in place while marking opposite directions in 1980 and 1985", () => {
  const frames = [0, 1, 2, 3].map((step) => iranIraqMapFigure.draw(0, step));
  const coordinates = frames.map(({ els }) => els.filter((el) => el.k === "ball").map(({ c }) => c));
  for (const positions of coordinates) expect(positions).toEqual(coordinates[0]);
  const arrows = frames.map(({ els }) => els.filter((el) => el.k === "vec"));
  expect(arrows.map(({ length }) => length)).toEqual([0, 1, 1, 0]);
  expect(arrows[1][0].b[0]).toBeGreaterThan(arrows[1][0].a[0]);
  expect(arrows[2][0].b[0]).toBeLessThan(arrows[2][0].a[0]);
  expect(frames[0].readout?.[0]).toContain("Basra su yolunun Irak tarafında");
  expect(frames[3].readout?.[0]).toContain("16 Mart 1988");
  expect(frames[3].readout?.[0]).toContain("20 Ağustos 1988");
  expect(frames[3].els.filter((el) => el.k === "ball" && el.tone === "a")).toHaveLength(1);
});

it("brings the four stages and worked example to the separate copy sheet", () => {
  const section = studyGuide("ikinci-dunya-savasi-sonrasi")?.sections.find(({ title }) => title === iranIraqMapTitle);
  const sheet = studyCheatSheet("detail-249");
  const copy = sheet?.sections.find(({ title }) => title === iranIraqMapTitle);
  expect(copy?.figureTitle).toBe(iranIraqMapTitle);
  expect(copy?.table).toBe(section?.table);
  expect(copy?.table?.rows).toHaveLength(4);
  expect(sheet?.examples.some((example) => example.stepFigures?.includes(iranIraqMapTitle))).toBe(true);
});
