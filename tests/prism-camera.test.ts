import { expect, test } from "vitest";
import { traceCameraFinder } from "../src/learning/sectionFigures/physicsFiguresPrism";

test("the camera mirror turns the central ray upward and the coated pair sends it sideways", () => {
  const { prism, contact } = traceCameraFinder();
  expect(contact.q[0]).toBeCloseTo(0, 10);
  expect(contact.q[1]).toBeCloseTo(0, 10);
  expect(prism.events.map(event => event.kind)).toEqual(["giriş", "kaplı yüzeyden yansıma", "kaplı yüzeyden yansıma", "çıkış"]);
  for (const event of prism.events.slice(1, 3)) {
    expect(event.angle).toBeCloseTo(22.5, 10);
    expect(event.angle).toBeLessThan(Math.asin(1 / 1.5) * 180 / Math.PI);
  }
  expect(prism.events[0].angle).toBeCloseTo(0, 10);
  expect(prism.events[0].at[0]).toBeCloseTo(0, 10);
  expect(prism.events[1].at[1]).toBeCloseTo(6, 10);
  expect(prism.events[2].at[1]).toBeCloseTo(4.4, 10);
  expect(prism.events[3].angle).toBeCloseTo(0, 10);
  expect(prism.events[3].at[1]).toBeCloseTo(4.4, 10);
  expect(prism.out[0]).toBeCloseTo(1, 10);
  expect(prism.out[1]).toBeCloseTo(0, 10);
});
