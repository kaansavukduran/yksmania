import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { floodMapQuery, floodMapTitle } from "../src/learning/floodMapLayers";

it("includes a boundary point and detects a road crossing with both endpoints outside", () => {
  expect(floodMapQuery(1)).toEqual({ places: ["Ev"], routes: ["Alt yol"] });
  expect(floodMapQuery(2)).toEqual({ places: ["Ev"], routes: ["Alt yol"] });
  expect(floodMapQuery(3)).toEqual({ places: ["Ev", "Okul"], routes: ["Alt yol"] });
  for (const topic of ["detail-76", "detail-73"]) {
    expect(studyCheatSheet(topic)?.examples.some(example => example.stepFigures?.includes(floodMapTitle))).toBe(true);
  }
});
