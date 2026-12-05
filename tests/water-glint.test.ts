import { expect, it } from "vitest";
import { sunlightDirection, waterGlintSamples, waterReflection, type LightVector } from "../src/learning/mebiWaterGlint";

const dot = ([x, y]: LightVector, [u, v]: LightVector) => x * u + y * v;

it.each([0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3])("conserves equal normal angles for ripple amplitude %s", amplitude => {
  for (const { x, normal, reflected } of waterGlintSamples(amplitude)) {
    const h = 0.00001;
    const slope = amplitude * (Math.sin(x + h) - Math.sin(x - h)) / (2 * h);
    expect(dot(normal, [1, slope])).toBeCloseTo(0, 9);
    expect(dot(normal, reflected)).toBeCloseTo(-dot(normal, sunlightDirection), 12);
    expect(Math.hypot(...reflected)).toBeCloseTo(1, 12);
    expect(reflected[1]).toBeGreaterThan(0);
  }
});

it("separates parallel rays as a ripple grows and turns a reflection by twice the normal angle", () => {
  const flat = waterGlintSamples(0).map(sample => sample.angle);
  expect(Math.max(...flat) - Math.min(...flat)).toBe(0);
  const wavy = waterGlintSamples(0.3).map(sample => sample.angle);
  expect(Math.max(...wavy) - Math.min(...wavy)).toBeCloseTo(66.48109, 5);
  expect(waterReflection(Math.tan(Math.PI / 18)).angle).toBeCloseTo(8, 12);
});
