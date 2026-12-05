import { expect, it } from "vitest";
import { pitchWindowState } from "../src/learning/soundPitchObservation";
import { soundPitchFigure } from "../src/learning/sectionFigures/soundPitchFigure";

it("shows frequency and period for complete cycles in the same 20 ms window", () => {
  expect(pitchWindowState(200)).toMatchObject({ cycles: 4, periodMs: 5 });
  expect(pitchWindowState(400)).toMatchObject({ cycles: 8, periodMs: 2.5 });
  expect(pitchWindowState(500)).toMatchObject({ cycles: 10, periodMs: 2 });
  expect(soundPitchFigure.draw(500).readout).toEqual([
    "Birinci ses 4 tam titreşim. İkinci ses 10 tam titreşim.",
    "İkinci sesin periyodu 2 ms.",
  ]);
});
