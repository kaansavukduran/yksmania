import { describe, expect, it } from "vitest";
import { dropVolume, sphericalDrop, wettingAngles } from "../src/learning/mebiWetting";

describe("small water droplets on ideal surfaces", () => {
  it.each(wettingAngles)("keeps the calculated cap volume constant at %s°", (angle) => {
    const { radius, baseRadius, height, centerHeight } = sphericalDrop(angle);
    expect(Math.PI * height ** 2 * (radius - height / 3)).toBeCloseTo(dropVolume, 12);
    expect(Math.hypot(baseRadius, centerHeight)).toBeCloseTo(radius, 12);
  });
  it("brings the contact points together as the contact angle increases", () => {
    const [wider, middle, narrower] = wettingAngles.map(sphericalDrop);
    expect(wider.baseRadius).toBeGreaterThan(middle.baseRadius);
    expect(middle.baseRadius).toBeGreaterThan(narrower.baseRadius);
    expect(wider.height).toBeLessThan(middle.height);
    expect(middle.height).toBeLessThan(narrower.height);
  });
});
