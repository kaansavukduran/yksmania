import { describe, expect, test } from "vitest";
import { mirrorUseAt } from "../src/learning/mebiMirrorUses";

describe("MEBİ'deki günlük küresel ayna örnekleri", () => {
  test("near a concave mirror the image grows from the close position toward the inner edge of focus", () => {
    expect(mirrorUseAt(2, 10)).toEqual({ position: -2.5, scale: 1.25 });
    expect(mirrorUseAt(5, 10)).toEqual({ position: -10, scale: 2 });
    expect(mirrorUseAt(8, 10)).toEqual({ position: -40, scale: 5 });
    expect(mirrorUseAt(10, 10)).toBeUndefined();
  });

  test("a convex mirror gives an upright smaller image behind the mirror", () => {
    expect(mirrorUseAt(2, -10)).toEqual({ position: -5 / 3, scale: 5 / 6 });
    expect(mirrorUseAt(5, -10)).toEqual({ position: -10 / 3, scale: 2 / 3 });
    expect(mirrorUseAt(8, -10)).toEqual({ position: -40 / 9, scale: 5 / 9 });
  });
});
