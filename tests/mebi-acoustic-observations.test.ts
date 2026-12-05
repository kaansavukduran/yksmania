import { expect, it } from "vitest";
import { roomReflection } from "../src/learning/mebiAcousticObservations";

it("computes the first reflection from two equal wall paths at the same sound speed", () => {
  const reading = roomReflection(3);
  expect(reading.directPathM).toBe(4);
  expect(reading.reflectedPathM).toBeCloseTo(7.2111, 4);
  expect(reading.directMs).toBeCloseTo(11.6618, 4);
  expect(reading.delayMs).toBeCloseTo(9.3618, 3);
  expect(roomReflection(8).delayMs).toBeCloseTo(36.421, 3);
});
