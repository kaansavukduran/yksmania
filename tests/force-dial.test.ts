import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { forge026PhysicsGuides } from "../src/learning/forge026Physics";
import { comparePulls, firstPull, forceDial, forceDialNote, turnPull } from "../src/learning/forceDial";
import ForceDialFigure from "../src/learning/ForceDialFigure";

it("rotates the force at fixed magnitude and preserves the correct line and direction in all 72 settings", () => {
  const signs = [[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
  for (let strength = 0; strength <= 8; strength++) for (let step = 0; step < 8; step++) {
    const state = { strength, step };
    const m = forceDial(state);
    const [x, y] = signs[step];
    const k = strength / Math.hypot(x, y);
    expect(m.dx).toBeCloseTo(k * x, 10);
    expect(m.dy).toBeCloseTo(k * y, 10);
    expect(m.along).toBe(!strength ? null : step < 4 ? strength : -strength);
    expect(turnPull(turnPull(state, 1), -1)).toEqual(state);
    expect(turnPull(turnPull(state, 4), 4)).toEqual(state);
    const opposite = forceDial(turnPull(state, 4));
    expect(opposite.line).toBe(m.line);
    if (strength) {
      expect(opposite.direction).not.toBe(m.direction);
      expect(opposite.along).toBe(-m.along!);
      expect(turnPull(state, 1).step).toBe((step + 1) % 8);
    } else {
      expect(m.direction).toBe("yönsüz");
      expect(m.line).toBe("yok");
      expect(turnPull(state, 4)).toEqual(state);
    }
  }
});

it("separates magnitude, axis, reversal and zero force", () => {
  expect(comparePulls(firstPull, turnPull(firstPull, 4))).toContain("Doğrultu aynı, yönler zıt.");
  expect(comparePulls(firstPull, turnPull(firstPull, 2))).toContain("birbirine dik");
  expect(comparePulls(firstPull, { strength: 3, step: 0 })).toContain("Yön aynı");
  expect(comparePulls(firstPull, { strength: 0, step: 0 })).toContain("yönler karşılaştırılamaz");
  expect(() => forceDial({ strength: -1, step: 0 })).toThrow(RangeError);
  expect(() => forceDial({ strength: 9, step: 0 })).toThrow(RangeError);
  expect(() => forceDial({ strength: 1, step: 8 })).toThrow(RangeError);
});

it("keeps the existing introduction and gives both signed values on the worked sheet", () => {
  const intro = forge026PhysicsGuides.find(g => g.id === "fizik-bilimine-giris")!;
  const sections = intro.sections.map(s => s.title);
  expect(sections).toContain("Tek eksende ok ve bileşen");
  expect(sections).not.toContain(forceDialNote.title);
  expect(forceDialNote.appendSection).toBe(true);
  const html = renderToStaticMarkup(createElement(ForceDialFigure, { reference: true }));
  expect(html.match(/role="img"/g)).toHaveLength(2);
  expect(html).toContain("+5 N");
  expect(html).toContain("−5 N");
  expect(html).not.toMatch(/<input|<button|NaN|Infinity/);
});
