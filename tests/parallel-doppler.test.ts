import { expect, it } from "vitest";
import { soundDoppler023 } from "../src/learning/forge023Physics";
import { parallelDoppler, parallelDopplerFigure } from "../src/learning/parallelDoppler";

it("agrees with the sound model in both propagation directions", () => {
  const signFor = { Tizleşir: 1, Kalınlaşır: -1, Değişmez: 0 };
  for (const side of [-1, 1] as const) {
    for (const speed of [54, 60, 72, 84, 90]) {
      const { receivedFrequency } = soundDoppler023(720, 340, side * 72 / 3.6, side * speed / 3.6);
      expect(signFor[parallelDoppler(side, speed).pitch]).toBe(Math.sign(receivedFrequency - 720));
    }
  }
  expect(parallelDopplerFigure.draw(0, 0).readout).toContain("Duyulan ses tizleşir.");
  expect(parallelDopplerFigure.draw(0, 1).readout).toContain("Araçların aralığı daralır.");
  expect(parallelDopplerFigure.draw(0, 2).readout).toContain("Duyulan ses değişmez.");
});
