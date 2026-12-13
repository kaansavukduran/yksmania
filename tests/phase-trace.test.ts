import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import PhaseTraceFigure from "../src/learning/PhaseTraceFigure";
import { argonTrace, boilingQuestion, lastHeat, waterTrace } from "../src/learning/phaseTrace";

it("separates temperatures from phase changes during heating and cooling", () => {
  const all = Array.from({ length: lastHeat + 1 }, (_, i) => waterTrace(i, 0));
  expect(all.map(r => r.temperature)).toEqual([0, 0, 0, 0, 0, 50, 100, 100, 100, 100, 100, 150]);
  expect(all.slice(0, 5).map(r => r.ice)).toEqual([12, 9, 6, 3, 0]);
  expect(all.slice(6, 11).reverse().map(r => r.gas)).toEqual([12, 9, 6, 3, 0]);
  for (const i of [NaN, -1, 12, .5]) expect(() => waterTrace(i, 0)).toThrow(RangeError);
});

it("keeps all twelve molecules separate and moves the tracer without changing temperature or phase counts", () => {
  for (let i = 0; i <= lastHeat; i++) {
    const initial = waterTrace(i, 0);
    for (let frame = 1; frame <= 12; frame++) {
      const r = waterTrace(i, frame);
      expect([r.count, r.temperature]).toEqual([initial.count, initial.temperature]);
      expect(r.particles[0]).not.toEqual(initial.particles[0]);
      expect(r.particles.filter(p => p.kind === "buz")).toHaveLength(r.ice);
      expect(r.particles.filter(p => p.kind === "sıvı")).toHaveLength(r.liquid);
      expect(r.particles.filter(p => p.kind === "gaz")).toHaveLength(r.gas);
      expect(r.ice + r.liquid + r.gas).toBe(12);
      const separation = r.particles.flatMap((p, k) => r.particles.slice(k + 1).map(q => Math.hypot(p.x - q.x, p.y - q.y)));
      expect(Math.min(...separation)).toBeGreaterThan(21);
    }
  }
});

it("reverses only charged particles' force directions, conserving nuclei and charge", () => {
  const right = argonTrace(1);
  const left = argonTrace(-1);
  expect(right.filter(p => p.charge >= 0)).toHaveLength(12);
  expect(right.filter(p => p.charge === -1)).toHaveLength(4);
  expect(right.reduce((sum, p) => sum + p.charge, 0)).toBe(0);
  right.forEach((p, i) => {
    expect(p.push).toBe(p.charge);
    expect(left[i].charge).toBe(p.charge);
    expect(left[i].push + p.push).toBe(0);
  });
});

it("prints the two melting snapshots and the charge comparison without disclosing transfer feedback", () => {
  const page = renderToStaticMarkup(createElement(PhaseTraceFigure));
  const sheet = renderToStaticMarkup(createElement(PhaseTraceFigure, { reference: true }));
  expect(sheet.match(/data-temperature="0"/g)).toHaveLength(2);
  expect(sheet.match(/data-charge=/g)).toHaveLength(16);
  expect(sheet).toContain("9 buz · 3 sıvı");
  expect(sheet).toContain("3 buz · 9 sıvı");
  expect(sheet).not.toMatch(/<button|<input/);
  for (const { why } of boilingQuestion.options) expect(page + sheet).not.toContain(why);
});
