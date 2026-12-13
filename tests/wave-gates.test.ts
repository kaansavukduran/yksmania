import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import {
  GateObservation,
  SignalGatesFigure,
  WaterGatesFigure,
} from "../src/learning/WaveGatesFigure";
import { gateReading, tracks } from "../src/learning/waveGates";
import type { WaveTrack } from "../src/learning/waveGates";

const settings = [0, 1] as const;
const allTracks: WaveTrack[] = ["water", "sound", "p", "s"];

it("places the same marked front and adjacent equal-phase fronts on the measurement scale", () => {
  for (const track of allTracks)
    for (const medium of settings)
      for (const f of settings) {
        if (track === "s" && medium === 1) continue;
        for (let percent = 0; percent <= 100; percent += 5) {
          const r = gateReading(track, medium, f, percent)!;
          const { distance, frequencies } = tracks[track];
          expect(r.position).toBeCloseTo(r.elapsed * r.speed);
          expect(r.fronts.find(({ i }) => i === 0)?.at).toBeCloseTo(
            (distance * percent) / 100,
          );
          expect(r.fronts.every(({ at }) => at >= 0 && at <= distance)).toBe(
            true,
          );
          expect(r.fronts.length).toBeGreaterThanOrEqual(1);
          for (let i = 1; i < r.fronts.length; i++)
            expect(r.fronts[i].at - r.fronts[i - 1].at).toBeCloseTo(
              r.speed / frequencies[f],
            );
        }
      }
});
it("water depths stay shallow relative to every offered wavelength, with constant frequency across the comparison", () => {
  for (const f of settings) {
    const a = gateReading("water", 0, f, 100)!;
    const b = gateReading("water", 1, f, 100)!;
    expect(0.01 / a.wavelength).toBeLessThan(0.05);
    expect(0.04 / b.wavelength).toBeLessThan(0.05);
    expect(b.transit).toBeCloseTo(a.transit / 2);
    expect(b.wavelength).toBeCloseTo(a.wavelength * 2);
    expect(b.speed / b.wavelength).toBeCloseTo(a.speed / a.wavelength);
  }
});
it("separates frequency, temperature and shear transmission", () => {
  const warm = gateReading("sound", 1, 0, 100)!;
  const octave = gateReading("sound", 1, 1, 100)!;
  expect(warm.transit).toBeCloseTo(0.01);
  expect(warm.transit).toEqual(octave.transit);
  expect(octave.wavelength).toBeCloseTo(warm.wavelength / 2);
  expect(gateReading("sound", 0, 0, 100)!.transit).toBeGreaterThan(
    warm.transit,
  );
  expect(gateReading("p", 0, 0, 100)!.transit).toBe(2);
  expect(gateReading("s", 0, 0, 100)!.transit).toBeCloseTo(12 / 3.5);
  expect(gateReading("p", 1, 0, 100)!.transit).toBe(8);
  for (const f of settings) expect(gateReading("s", 1, f, 100)).toBeNull();
});
it("exposes the same observations to readers and omits controls on both solved sheets", () => {
  const dry = renderToStaticMarkup(
    createElement(GateObservation, {
      track: "sound",
      medium: 1,
      frequency: 1,
      percent: 100,
    }),
  );
  expect(dry).toContain("3,43 m uzakta. Geçen süre 10 ms");
  expect(dry).toContain("0,78 m");
  const missing = renderToStaticMarkup(
    createElement(GateObservation, {
      track: "s",
      medium: 1,
      frequency: 1,
      percent: 100,
    }),
  );
  expect(missing).toContain("B’de kayıt yok");
  expect(missing).not.toContain("Dalga boyu");
  for (const Figure of [WaterGatesFigure, SignalGatesFigure]) {
    const sheet = renderToStaticMarkup(
      createElement(Figure, { reference: true }),
    );
    expect(sheet).toContain('role="img"');
    expect(sheet).not.toMatch(/<button|<input/);
  }
});
