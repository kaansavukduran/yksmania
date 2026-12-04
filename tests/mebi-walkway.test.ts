import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { walkwayPhoto } from "../src/learning/sectionFigures/mebiWalkwayPhoto";
import { describe, expect, it } from "vitest";
import { walkwayPositions } from "../src/learning/mebiWalkway";

describe("relative motion on a walkway", () => {
  it("pins the displayed photograph to the exact bundled image", () => {
    const image = readFileSync(new URL("../src/assets/brussels-airport-moving-walkway.jpg", import.meta.url));
    expect(walkwayPhoto.figure.assetSHA256).toBe(createHash("sha256").update(image).digest("hex"));
  });
  it("moves both riders together relative to the floor", () => {
    expect(walkwayPositions(0, false)).toEqual({ floor: 0, firstRider: 0, secondRider: 2 });
    expect(walkwayPositions(5, false)).toEqual({ floor: 0, firstRider: 4, secondRider: 6 });
  });

  it("moves the ground reference in the opposite direction when viewed from A", () => {
    expect(walkwayPositions(5, true)).toEqual({ floor: -4, firstRider: 0, secondRider: 2 });
  });
});
