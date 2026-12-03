import { expect, it } from "vitest";
import { phaseApplications, phaseApplicationsSupplement } from "../src/learning/mebiPhaseApplications";
import { mebiPhaseApplicationsFigure } from "../src/learning/sectionFigures/mebiPhaseApplicationsFigure";

it("keeps four source purposes and changes the correct particle layouts", () => {
  expect(phaseApplications.map(({ initialState, finalState }) => [initialState, finalState])).toEqual([
    ["gas", "liquid"], ["gas", "liquid"], ["mixed", "gas"], ["liquid", "gas"],
  ]);
  expect(phaseApplicationsSupplement.table.rows[1][2]).toContain("−162 °C");
  const frames = phaseApplications.map((_, index) => mebiPhaseApplicationsFigure.draw(0, index));
  frames.forEach((frame) => expect(frame.els.filter(({ k }) => k === "circle")).toHaveLength(16));
  expect(frames[2].readout?.[0]).toContain("Kapta sıvı ve buhar → Çıkışta genişleyen gaz");
  expect(frames[3].readout?.[1]).toContain("İç ortamdan enerji alan soğutucu");
});
