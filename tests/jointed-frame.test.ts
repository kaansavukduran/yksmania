import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { geometryExpansion032Guides, geometryExpansion032Sheets } from "../src/learning/geometryExpansion032";
import { frameModes, frameNote, frameNumber, jointedFrame } from "../src/learning/jointedFrame";
import { FrameFamilyFigure, FrameKiteFigure, FrameSquareFigure } from "../src/learning/JointedFrameFigure";

it("checks convexity, locks, both diagonals and area for all 208 selectable frame settings", () => {
  for (let mask = 0; mask < 16; mask++) for (let setting = 60; setting <= 120; setting += 5) {
    const locks = { bases: !!(mask & 1), sides: !!(mask & 2), right: !!(mask & 4), equal: !!(mask & 8) };
    const m = jointedFrame(locks, setting);
    const [A, B, C, D] = m.points;
    expect(m.bases).toBe(locks.bases);
    expect(m.sides).toBe(locks.sides);
    expect(m.angle).toBe(locks.right ? 90 : setting);
    expect(Math.hypot(D.x, D.y)).toBeCloseTo(locks.equal ? 6 : 4, 10);
    expect(Math.atan2(D.y, D.x) * 180 / Math.PI).toBeCloseTo(m.angle, 10);
    for (const [p, q, r] of [[A, B, C], [B, C, D], [C, D, A], [D, A, B]]) {
      expect((q.x - p.x) * (r.y - q.y) - (q.y - p.y) * (r.x - q.x)).toBeGreaterThan(0);
    }
    const expected = 6 * (locks.equal ? 6 : 4) * Math.sin(m.angle * Math.PI / 180) *
      (locks.bases && locks.sides ? 1 : locks.bases || locks.sides ? .875 : .75);
    expect(m.area).toBeCloseTo(expected, 10);
    expect(m.perpendicular).toBe(Math.abs(m.ac * m.bd - 2 * m.area) < 1e-8);
    expect(m.families.includes("yamuk")).toBe(locks.bases || locks.sides);
    expect(m.families.includes("deltoid")).toBe(locks.equal && locks.bases === locks.sides);
    expect(m.families.includes("kare")).toBe(locks.bases && locks.sides && locks.equal && m.angle === 90);
  }
});

it("separates a perpendicular pair of diagonals from a right angle, and conserved perimeter from area", () => {
  expect(jointedFrame(frameModes.family.start, 60)).toMatchObject({ angle: 90, families: [], perpendicular: false });
  expect(jointedFrame(frameModes.kite.start, 60)).toMatchObject({ angle: 60, families: ["deltoid"], perpendicular: true });
  const [tilted, square] = frameModes.square.paper.map(locks => jointedFrame(locks, 60));
  expect(tilted.area).toBeCloseTo(18 * Math.sqrt(3));
  expect(square.area).toBe(36);
  expect(tilted.perimeter).toBeCloseTo(square.perimeter);
  expect(frameNumber(square.perimeter)).toBe("= 24");
  expect(frameNumber(tilted.area)).toBe("≈ 31,18");
  expect(() => jointedFrame(frameModes.family.start, 45)).toThrow(RangeError);
});

it("adds paired worked diagrams to the three existing guides and their paper topics", () => {
  for (const [id, mode, View] of [
    ["tyt-geo-dortgen-hiyerarsi-032", "family", FrameFamilyFigure],
    ["tyt-geo-yamuk-deltoid-032", "kite", FrameKiteFigure],
    ["tyt-geo-paralelkenar-ozel-dortgenler-032", "square", FrameSquareFigure],
  ] as const) {
    const guide = geometryExpansion032Guides.find(g => g.id === id)!;
    const paper = geometryExpansion032Sheets.find(s => s.topicId === "topic-" + id)!;
    const note = frameNote(mode);
    expect(note.appendSection).toBe(true);
    expect([...guide.sections, ...paper.sections].some(s => s.title === note.title)).toBe(false);
    const html = renderToStaticMarkup(createElement(View, { reference: true }));
    expect(html.match(/role="img"/g)).toHaveLength(2);
    expect(html.match(/data-hinge=/g)).toHaveLength(8);
    expect(html).not.toMatch(/<input|<button|NaN|Infinity/);
  }
});
