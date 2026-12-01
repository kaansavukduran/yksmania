import { expect, it } from "vitest";
import { rowsForTopic } from "../src/domain/osymPatterns";
import {
  gridSightBand,
  gridSightBlocked,
  gridSightLinesFigure,
  gridSightLinesLesson,
} from "../src/learning/gridSightLines";
import { osymRows } from "../src/learning/osym";

it("derives the two sight boundaries from the limiting corners and includes tangent contact", () => {
  expect(gridSightBand("P")).toEqual([2, 4.5]);
  expect(gridSightBand("Q")).toEqual([-4, 1]);
  expect([1.5, 2, 4.5, 5].map((height) => gridSightBlocked("P", height))).toEqual([false, true, true, false]);
  expect([0, 1, 1.5, 4].map((height) => gridSightBlocked("Q", height))).toEqual([true, true, false, false]);
});

it("shows the linked model results for the same target in both observers' views", () => {
  expect(gridSightLinesFigure.draw(4, 0).readout).toEqual([
    "Hedef yüksekliği 4 birim. P, H’yi göremiyor.",
  ]);
  expect(gridSightLinesFigure.draw(4, 1).readout).toContain("P için sağ kenardaki kör aralık 2–4,5 birim.");
  expect(gridSightLinesFigure.draw(4, 2).readout).toEqual([
    "Hedef yüksekliği 4 birim. Q, H’yi görüyor.",
    "Q için sağ kenardaki kör aralık 0–1 birim.",
    "P, bu hedefi göremiyor.",
  ]);
});

it("shades the area behind the obstacle and leaves the foreground clear", () => {
  const shadowForStep = (step: number) => gridSightLinesFigure.draw(4, step).els.find((element) =>
    element.k === "poly" && element.bare);
  expect(shadowForStep(1)).toMatchObject({
    ps: [[3, 2], [5, 2], [5, 4.5], [2, 3], [3, 3]],
  });
  expect(shadowForStep(2)).toMatchObject({
    ps: [[2, 2], [3, 0], [5, 0], [5, 1], [3, 3], [3, 2]],
  });
});

it("links the 2022 official geometry question to the exact page after teaching the skill", () => {
  expect(rowsForTopic(osymRows, `topic-${gridSightLinesLesson}`)).toContainEqual(expect.objectContaining({
    y: 2022, e: "TYT", test: "Temel Matematik", q: 40, physicalPage: 37, a: "C", form: "şekil",
  }));
});
