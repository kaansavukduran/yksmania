import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import {
  aliquotMl,
  cylinderReading,
  ethanolMl,
  meniscusY,
} from "../src/learning/dilutionCylinder";
import {
  CylinderPair,
  DilutionCylinderFigure,
  SampleGauge,
} from "../src/learning/DilutionCylinderFigure";

it("conserves all ethanol and compares equal aliquots for ten final volumes", () => {
  let previous = Infinity;
  for (let v = 75; v <= 300; v += 25) {
    const r = cylinderReading(v);
    expect((r.percent * v) / 100).toBeCloseTo(ethanolMl);
    expect(r.equivalentMl * (v / aliquotMl)).toBeCloseTo(ethanolMl);
    expect(r.percent).toBeLessThan(previous);
    previous = r.percent;
    expect(r.equivalentMl).toBeLessThanOrEqual(10);
  }
  expect(cylinderReading(150).percent).toBe(20);
  expect(cylinderReading(250).percent).toBe(12);
  expect(cylinderReading(200).equivalentMl).toBe(
    cylinderReading(100).equivalentMl / 2,
  );
  for (const bad of [0, 50, 81, 400, NaN])
    expect(() => cylinderReading(bad)).toThrow();
});
it("reads both cylinders from the same ascending mL scale and puts the bottom of the meniscus on its mark", () => {
  for (let v = 75; v <= 300; v += 25) {
    const y = meniscusY(v);
    expect(173 - y).toBeCloseTo((132 * v) / 300);
    const picture = renderToStaticMarkup(
      createElement(CylinderPair, { finalMl: v }),
    );
    expect(picture).toContain(
      'data-volume="' +
        v +
        '" data-meniscus="' +
        y +
        '" d="M-26 ' +
        (y - 2) +
        "Q0 " +
        (y + 2) +
        " 26 " +
        (y - 2),
    );
    expect(picture).toContain('data-volume="100" data-meniscus="129"');
  }
});
it("places both aliquot pointers on the same scale using equivalent pure ethanol volume", () => {
  for (let v = 75; v <= 300; v += 25) {
    const svg = renderToStaticMarkup(
      createElement(SampleGauge, { finalMl: v }),
    );
    const values = [
      ...svg.matchAll(
        /data-sample-ml="([^"]+)" transform="translate\(([^ ]+) /g,
      ),
    ].map((m) => [Number(m[1]), Number(m[2])]);
    expect(values).toHaveLength(2);
    for (const [sample, pos] of values)
      expect((pos - 66) / 24).toBeCloseTo(sample);
    expect(values[0][0]).toBe(7.5);
    expect(values[1][0]).toBeCloseTo(750 / v);
  }
});
it("separates the fixed worked pair from the interactive target", () => {
  const solved = renderToStaticMarkup(
    createElement(DilutionCylinderFigure, { reference: true }),
  );
  const demo = renderToStaticMarkup(createElement(DilutionCylinderFigure, {}));
  expect(solved).toContain("B’de 5 mL");
  expect(solved).not.toMatch(/<input|<button|Etiketi kontrol et/);
  expect(demo).not.toContain("250 mL son çözeltide");
  expect(demo).not.toContain("data-sample-ml");
});
