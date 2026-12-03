import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { ellipseFromFocusHeight, focusChoices } from "../src/learning/historicalEllipse";

it("derives both axes of the ellipse from the point over a focus", () => {
  for (const focus of focusChoices) {
    for (const height of [2, 2.5, 3, 3.5, 4, 4.5, 5]) {
      const { a, b, near, far } = ellipseFromFocusHeight(focus, height);
      expect(focus ** 2 / a ** 2 + height ** 2 / b ** 2).toBeCloseTo(1, 12);
      expect(near + far).toBeCloseTo(2 * a, 12);
      expect(a ** 2 - b ** 2).toBeCloseTo(focus ** 2, 12);
      if (focus === 0) expect(a).toBe(b);
    }
  }
});

it("keeps the 2018 ellipse question attributed to its page and historical scope", () => {
  const question = osymRows.find(({ y, test, q, e }) => y === 2018 && e === "AYT" && test === "Matematik" && q === 36);
  expect(question).toMatchObject({ a: "A", physicalPage: 35, topic: "detail-407", scopeNote: expect.stringContaining("Tarihsel konu") });
});
