import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { dryAirComposition, normalAirBoiling, pureGasPhase } from "../src/learning/mebiAirDistillation";
import { mebiAirDistillationFigure } from "../src/learning/sectionFigures/mebiAirDistillationFigure";
import { mebiNitrogenDewarPhoto } from "../src/learning/sectionFigures/mebiNitrogenDewarPhoto";

it("keeps the pure boiling boundaries and dry composition together", () => {
  expect(normalAirBoiling.map(({ temperature }) => temperature)).toEqual([-195.8, -183]);
  expect(dryAirComposition.reduce((sum, [, share]) => sum + share, 0)).toBe(100);
  expect(pureGasPhase(-195.8, -195.8)).toBe("Faz dengesi");
  expect(mebiAirDistillationFigure.draw(-205, 0).readout?.[0]).toBe("−205 °C · N₂: Sıvı · O₂: Sıvı.");
  expect(mebiAirDistillationFigure.draw(-190, 0).readout?.[0]).toBe("−190 °C · N₂: Gaz · O₂: Sıvı.");
  expect(mebiAirDistillationFigure.draw(-175, 1).readout?.[0]).toBe("−175 °C · N₂: Gaz · O₂: Gaz.");
  const frames = [0, 1].map((step) => mebiAirDistillationFigure.draw(-190, step));
  expect(frames[0].readout?.[2]).toContain("N₂ bakımından zenginleşir");
  expect(frames[1].readout?.[2]).toContain("O₂ bakımından zenginleşir");
});

it("keeps the locally licensed authentic photo bytes", () => {
  const bytes = readFileSync(new URL("../src/assets/nitrogen-dewar-cc-by-sa.webp", import.meta.url));
  expect(createHash("sha256").update(bytes).digest("hex")).toBe(mebiNitrogenDewarPhoto.assetSHA256);
});
