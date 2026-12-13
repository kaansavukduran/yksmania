import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import SampleCylinderFigure, {
  CylinderBench,
} from "../src/learning/SampleCylinderFigure";
import {
  cylinderY,
  readSample,
  sampleStart,
} from "../src/learning/sampleCylinder";

it("98 düzende terazi ve menisküsün en alt noktası, hesaplanan numune hacmi ve özkütleyle uyuşur", () => {
  let count = 0;
  for (let mass = 60; mass <= 180; mass += 20)
    for (let volume = 10; volume <= 40; volume += 5)
      for (const immersed of [false, true]) {
        const sample = { mass, volume, immersed },
          m = readSample(sample);
        expect(m.level).toBe(40 + (immersed ? volume : 0));
        expect((cylinderY(40) - m.surfaceY) / 1.55).toBeCloseTo(
          immersed ? volume : 0,
          10,
        );
        expect(m.density).toBe(immersed ? mass / volume : null);
        expect(m.comparison).toBe(
          immersed ? Math.sign(mass / volume - 4) : null,
        );
        expect(m.size ** 3 * 20).toBeCloseTo(volume, 10);
        if (immersed) {
          const delta = volume * 1.55;
          expect(cylinderY(40) - delta).toBe(m.surfaceY);
          const exact = Number.isInteger((100 * mass) / volume);
          expect(m.equation.includes(" = ")).toBe(exact);
          expect(m.equation.includes(" ≈ ")).toBe(!exact);
          expect(mass / volume).toBeGreaterThan(1);
          expect(cylinderY(0) - 1 - 42 * m.size).toBeGreaterThan(m.surfaceY);
        } else expect(m.equation).toBe("");
        const svg = renderToStaticMarkup(
          createElement(CylinderBench, { sample }),
        );
        expect(svg).toContain('data-level="' + m.level + '"');
        const coordinates = svg.match(
          /d="M204 ([\d.]+) Q244 ([\d.]+) 284 ([\d.]+) V/,
        );
        expect(coordinates).not.toBeNull();
        if (!coordinates) throw new Error("Su yüzeyi eksik");
        const [, left, control, right] = coordinates.map(Number);
        expect((left + 2 * control + right) / 4).toBeCloseTo(m.surfaceY, 8);
        expect(svg).toContain("Havadaki tartım " + mass + " g.");
        count++;
      }
  expect(count).toBe(98);
});
it("oranı koruyan ve bozan bağımsız değişimleri ayırt eder, yuvarlamayı açık eder", () => {
  const record = (mass: number, volume: number) =>
    readSample({ mass, volume, immersed: true });
  expect(record(80, 20).comparison).toBe(0);
  expect(record(120, 30).comparison).toBe(0);
  expect(record(120, 20).comparison).toBe(1);
  expect(record(80, 30).comparison).toBe(-1);
  expect(record(80, 30).equation).toBe("80 ÷ 30 ≈ 2,67 g/cm³");
  for (const sample of [
    { ...sampleStart, mass: 59 },
    { ...sampleStart, volume: 41 },
    { ...sampleStart, volume: NaN },
  ])
    expect(() => readSample(sample)).toThrow(RangeError);
});
it("çözümlü kağıt aynı nesnenin iki ölçümüyle 30 cm³ ve 4 g/cm³ bulur", () => {
  const sheet = renderToStaticMarkup(
    createElement(SampleCylinderFigure, { reference: true }),
  );
  expect(sheet).toContain('data-level="70"');
  expect(sheet).toContain("70 − 40 = 30 mL.");
  expect(sheet).toContain("120 ÷ 30 = 4 g/cm³");
  expect(sheet).not.toMatch(/<button|<input/);
});
