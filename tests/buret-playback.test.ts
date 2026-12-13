import { describe, expect, it } from "vitest";
import { BuretPlayback, demonstrationEnd, doseAtTime, timeAtDose } from "../src/learning/buretPlayback";
import { buretReading } from "../src/learning/buretWorkshop";

describe("one presentation clock for the burette and pH curve", () => {
  it("keeps the same dose and pH through refresh-rate changes and dropped frames", () => {
    for (const deltas of [[1000/30], [1000/60], [1000/120], [8,12,33,120,17]]) {
      const clock = new BuretPlayback();
      clock.play(0);
      let now = 0;
      let frame = 0;
      for (const [at, dose] of [[4979,248],[4980,249],[6499,249],[6500,250],[8999,250],[9000,251],[10519,251],[10520,252],[demonstrationEnd,500]]) {
        while (now < at) {
          now = Math.min(at, now + deltas[frame++ % deltas.length]);
          clock.time(now);
        }
        const measurement = buretReading(doseAtTime(clock.time(at)), "strong");
        expect(measurement).toEqual(buretReading(dose, "strong"));
      }
      expect(clock.time(demonstrationEnd + 100000)).toBe(demonstrationEnd);
    }
  });

  it("preserves the current frame at every speed, pause, background gap and seek", () => {
    for (const rate of [0.5,1,2]) {
      const clock = new BuretPlayback();
      clock.play(10);
      clock.setRate(rate, 1010);
      expect(clock.time(1010)).toBe(1000);
      const atPause = 1000 + 220*rate;
      clock.pause(1230);
      expect(clock.time(90000)).toBe(atPause);
      clock.play(90000);
      expect(clock.time(90030)).toBe(atPause + 30*rate);
      for (const dose of [249,250,251,125,500,250,0]) {
        clock.seek(dose);
        expect(clock.time(200000)).toBe(timeAtDose(dose));
        expect(doseAtTime(clock.time(200001))).toBe(dose);
      }
    }
    for (let dose=0; dose<=500; dose++) expect(doseAtTime(timeAtDose(dose))).toBe(dose);
  });
});
