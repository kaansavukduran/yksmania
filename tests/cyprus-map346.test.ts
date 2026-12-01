import { expect, it } from "vitest";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { cyprusMapFigure, cyprusMapTitle } from "../src/learning/cyprusMap346";

it("keeps the four places fixed and shows both sides of the buffer zone after its first step", () => {
  const frames = [0, 1, 2].map((step) => cyprusMapFigure.draw(0, step));
  const positions = frames.map(({ els }) => els.filter((element) => element.k === "ball").map(({ c }) => c));
  expect(positions[0]).toHaveLength(4);
  expect(positions[0]).toEqual(positions[1]);
  expect(positions[1]).toEqual(positions[2]);
  expect(frames[0].els.filter((el) => el.k === "seg")).toHaveLength(0);
  const lines = frames[1].els.filter((el) => el.k === "seg");
  expect(lines).toHaveLength(22);
  expect(lines[0].a[0]).toBe(lines[11].a[0]);
  expect(lines[0].a[1]).toBeGreaterThan(lines[11].a[1]);
  expect(frames[1].readout?.[0]).toContain("16 Ağustos 1974");
  expect(frames[2].readout?.[0]).toContain("Lefkoşa’da tampon bölge kentin içinden geçer");
  expect(frames[2].els.filter((el) => el.k === "ball" && el.tone === "a")).toHaveLength(1);
});

it("shows the same place and line key in the separate Kopya Kağıdı", () => {
  const guide = studyGuide("ikinci-dunya-savasi-sonrasi")?.sections.find(({ title }) => title === cyprusMapTitle);
  const sheet = studyCheatSheet("detail-249");
  const copy = sheet?.sections.find(({ title }) => title === cyprusMapTitle);
  expect(copy?.figureTitle).toBe(cyprusMapTitle);
  expect(copy?.table).toBe(guide?.table);
  expect(copy?.table?.rows).toHaveLength(3);
  expect(sheet?.examples.some((entry) => entry.stepFigures?.includes(cyprusMapTitle))).toBe(true);
});
