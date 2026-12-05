import { expect, it } from "vitest";
import { opposedPoleField } from "../src/learning/opposedMagnetFields";

it("symmetry cancels opposite contributions only at the midpoint of identical facing poles", () => {
  for (const kind of [1, -1]) {
    const midpoint = opposedPoleField(kind, kind, 0);
    expect(Math.hypot(...midpoint)).toBeCloseTo(0);
    for (const y of [.5, 1, 2]) {
      const [x, vertical] = opposedPoleField(kind, kind, y);
      expect(x).toBeCloseTo(0);
      expect(vertical * kind).toBeGreaterThan(0);
      expect(opposedPoleField(kind, kind, -y)[1]).toBeCloseTo(-vertical);
    }
  }
});

it("the horizontal field between facing opposite poles follows N toward S", () => {
  for (const y of [-2, -1, 0, 1, 2]) {
    const [x, vertical] = opposedPoleField(1, -1, y);
    expect(x).toBeGreaterThan(0);
    expect(vertical).toBeCloseTo(0);
    expect(opposedPoleField(-1, 1, y)[0]).toBeCloseTo(-x);
  }
});
