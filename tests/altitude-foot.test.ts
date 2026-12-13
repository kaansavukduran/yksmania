import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { altitudeReading, firstFoot, hypotenuse, lastFoot } from "../src/learning/altitudeFoot";
import AltitudeFootFigure from "../src/learning/AltitudeFootFigure";

describe("25 cm’lik hipotenüs üzerinde yükseklik ayağı", () => {
  it("recovers both integer triples and their exact projections", () => {
    expect(altitudeReading(firstFoot)).toMatchObject({
      bh: 1.96, hc: 23.04, ab: 7, ac: 24, ah: 6.72,
      abSquared: 49, acSquared: 576, ahSquared: 45.1584,
      abText: "= 7 cm", ahText: "= 6,72 cm",
    });
    expect(altitudeReading(900)).toMatchObject({bh: 9, hc: 16, ab: 15, ac: 20, ah: 12});
    expect(altitudeReading(1250)).toMatchObject({ah: 12.5, abText: "≈ 17,68 cm", acText: "≈ 17,68 cm"});
    expect(altitudeReading(197).abText).toBe("≈ 7,02 cm");
  });
  it("keeps a right angle, all three Euclidean identities and the mirror for every stop", () => {
    for (let n=firstFoot; n<=lastFoot; n++) {
      const {bh,hc,ah,ab,ac,ahSquared,abSquared,acSquared} = altitudeReading(n);
      const mirror = altitudeReading(100*hypotenuse-n);
      expect(bh+hc).toBeCloseTo(hypotenuse,10);
      expect(-bh*hc+ah*ah).toBeCloseTo(0,10);
      expect(Math.hypot(bh,ah)).toBeCloseTo(ab,10);
      expect(Math.hypot(hc,ah)).toBeCloseTo(ac,10);
      expect(abSquared).toBeCloseTo(hypotenuse*bh,10);
      expect(acSquared).toBeCloseTo(hypotenuse*hc,10);
      expect(ahSquared).toBeCloseTo(bh*hc,10);
      expect(abSquared+acSquared).toBe(hypotenuse**2);
      expect([mirror.ab,mirror.ac,mirror.ah]).toEqual([ac,ab,ah]);
      expect(ah).toBeLessThanOrEqual(12.5);
    }
  });
  it("requires an available ruler stop", () => {
    for (const outside of [firstFoot-1, lastFoot+1, 400.1, NaN]) {
      expect(()=>altitudeReading(outside)).toThrow(RangeError);
    }
  });
  it("pairs the scaled figure with the same worked measurements and a read-only sheet", () => {
    const lesson = renderToStaticMarkup(createElement(AltitudeFootFigure));
    const sheet = renderToStaticMarkup(createElement(AltitudeFootFigure,{reference:true}));
    for (const markup of [lesson,sheet]) {
      expect(markup).toContain("H, B’den 1,96 cm uzakta. AH = 6,72 cm.");
      expect(markup).toContain('viewBox="0 0 360 221"');
    }
    expect(lesson).toContain('type="range"');
    expect(lesson).toContain("49 + 576 = 625");
    expect(sheet).not.toMatch(/<(input|button)/);
    expect(sheet).toContain("AH = 6,72 cm");
    expect(sheet).toContain("225 + 400 = 625");
  });
});
