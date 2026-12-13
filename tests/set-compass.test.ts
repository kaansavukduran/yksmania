import { expect, it } from "vitest";
import { numberExamples } from "../src/learning/mathModels";
import { axisX, compassTip, divisors, fractionPoint, rootPoint, roots, type Location } from "../src/learning/setCompass";

const ids = (sample: Location) => sample.sets.map(s => s.id).join("");

it("agrees with the earlier membership model and explicitly identifies the irrational subset", () => {
  const corresponding = [fractionPoint(-8, 2), fractionPoint(0, 3), fractionPoint(7, 2),
    rootPoint(9), rootPoint(5), fractionPoint(1, 4)];
  expect(corresponding.map(p => p.sets.filter(s => s.id !== "I").map(s => s.id))).toEqual(numberExamples.map(e => e.sets));
  expect(ids(rootPoint(5))).toBe("IR");
});

it("keeps all 68 fraction states on the correct tick or off the line for zero denominators", () => {
  for (const d of divisors) for (let n = -8; n <= 8; n++) {
    const p = fractionPoint(n, d);
    if (!d) {
      expect(p.value).toBeNull();
      expect(p.sets).toEqual([]);
      continue;
    }
    expect(p.value).toBe(n / d);
    expect(axisX(p.value!)).toBeCloseTo(180 + n*40/d);
    expect(ids(p)).toBe(n % d ? "QR" : n < 0 ? "ZQR" : "NZQR");
  }
  expect(fractionPoint(1, 3).steps[1]).toContain("0,(3)");
  expect(fractionPoint(0, 0).steps[0]).toContain("tek bir sonuç");
  expect(fractionPoint(-3, 0).steps[0]).toContain("−3");
  expect(() => fractionPoint(9, 2)).toThrow(RangeError);
  expect(() => fractionPoint(1.5, 2)).toThrow(RangeError);
});

it("keeps square roots exact and separates a negative radicand from the negative of a root", () => {
  expect(roots.map(n => [n, ids(rootPoint(n))])).toEqual([
    [2, "IR"], [3, "IR"], [5, "IR"], [9, "NZQR"], [0, "NZQR"], [4, "NZQR"], [-4, ""],
  ]);
  expect(rootPoint(-4).value).toBeNull();
  expect(fractionPoint(-4, 2).value).toBe(-2);
  for (const k of [0, 4, 9] as const) {
    const p = rootPoint(k);
    expect(p.value! ** 2).toBe(k);
    expect(p.triangle).toBeUndefined();
  }
});

it.each([2, 3, 5] as const)("retains the hypotenuse throughout the arc for √%i", n => {
  const p = rootPoint(n);
  const t = p.triangle!;
  expect(1 + t.height**2).toBeCloseTo(n, 10);
  expect(compassTip(t, 0).x).toBeCloseTo(1, 10);
  expect(compassTip(t, 0).y).toBeCloseTo(t.height, 10);
  let previousY = Infinity;
  for (let i = 0; i <= 100; i++) {
    const {x, y} = compassTip(t, i);
    expect(x*x + y*y).toBeCloseTo(n, 10);
    expect(y).toBeLessThan(previousY);
    previousY = y;
  }
  expect(compassTip(t, 100)).toEqual({ x: Math.sqrt(n), y: 0 });
  expect(p.value).toBe(Math.sqrt(n));
  expect(() => compassTip(t, 101)).toThrow(RangeError);
});
