import { expect, test } from "vitest";
import { waterInstrumentReading } from "../src/learning/pressureInstruments";

test("a depth gauge model removes the fixed surface contribution before reading the depth", () => {
  expect(waterInstrumentReading(0)).toEqual({ gauge: 0, surface: 100, absolute: 100 });
  expect(waterInstrumentReading(12)).toEqual({ gauge: 120, surface: 100, absolute: 220 });
  expect(waterInstrumentReading(24)).toEqual({ gauge: 240, surface: 100, absolute: 340 });
});
