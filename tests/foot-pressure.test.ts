import { expect, test } from "vitest";
import { oneSoleArea, supportedBodyPressure } from "../src/learning/footPressure";

test("keeps the same normal load and derives pressure from the contact area", () => {
  expect(supportedBodyPressure(2, oneSoleArea)).toEqual({ weight: 600, contactArea: .024, pressure: 25_000 });
  expect(supportedBodyPressure(1, oneSoleArea)).toEqual({ weight: 600, contactArea: .012, pressure: 50_000 });
  expect(supportedBodyPressure(1, .006).pressure).toBe(100_000);
});
