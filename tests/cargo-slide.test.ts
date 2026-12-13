import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import CargoSlideFigure, { CargoDiagram } from "../src/learning/CargoSlideFigure";
import { cargoSlide } from "../src/learning/cargoSlide";

it("iki başlangıçta 41 itiş ve iki anda okları, hızı ve kasanın cetveldeki konumunu karşılaştırır", () => {
  for (const start of ["rest", "glide"] as const) for (let force = 0; force <= 40; force++) for (const t of [.5, 1] as const) {
    const row = cargoSlide(force, start, t);
    const moving = start === "glide" || force > 25;
    const v = start === "glide" ? 5 : 0;
    const friction = moving ? 20 : force;
    const a = (force - friction)/5;
    expect(row.sliding).toBe(moving);
    expect(row.friction).toBe(friction);
    expect(row.speed).toBeCloseTo(v + a*t, 12);
    expect(row.speed > 0).toBe(moving);
    const position = v*t + a*t*t/2;
    expect(row.position).toBeCloseTo(position, 12);
    const html = renderToStaticMarkup(createElement(CargoDiagram, { row }));
    const x = Number(html.match(/data-crate="" transform="translate\(([\d.]+) 9\)"/)![1]);
    expect((x-36)/44).toBeCloseTo(position, 10);
    const vectors = [...html.matchAll(/data-force="(\w+)"[^>]+rotate\((-?\d+)\)[^>]*>.*?<polygon points="[^ ]+ ([\d.]+),0/g)];
    const expected = [["support",-90,50],["weight",90,50],["push",0,force],["friction",180,friction]] as const;
    expect(vectors).toHaveLength(expected.filter(([, , n]) => n > 0).length);
    for (const [key, angle, size] of expected) {
      const vector = vectors.find(m => m[1] === key);
      if (size === 0) expect(vector).toBeUndefined();
      else {
        expect(Number(vector![2])).toBe(angle);
        expect(Number(vector![3])/1.9).toBeCloseTo(size, 10);
      }
    }
  }
});

it("eşikte dengeyi, kayarken yavaşlamayı ve sabit hızı birbirinden ayırır", () => {
  expect(cargoSlide(25, "rest", 1)).toMatchObject({ net: 0, position: 0, sliding: false });
  expect(cargoSlide(26, "rest", 1)).toMatchObject({ net: 6, position: .6, sliding: true });
  expect(cargoSlide(25, "glide", 1)).toMatchObject({ net: 5, position: 5.5, sliding: true });
  expect(cargoSlide(20, "glide", 1)).toMatchObject({ net: 0, speed: 5, position: 5 });
  expect(cargoSlide(0, "glide", 1)).toMatchObject({ net: -20, speed: 1, position: 3 });
  for (const force of [-1, 41, 25.5, NaN]) expect(() => cargoSlide(force, "rest", 1)).toThrow(RangeError);
});

it("kağıtta 20 N ile aynı süre boyunca itilen iki kasayı gösterir", () => {
  const paper = renderToStaticMarkup(createElement(CargoSlideFigure, { reference: true }));
  expect(paper.match(/data-crate=/g)).toHaveLength(2);
  expect(paper.match(/Net kuvvet 0 N/g)).toHaveLength(2);
  expect(paper).toContain("konum 0 m.");
  expect(paper).toContain("konum 5 m.");
  expect(paper).not.toMatch(/<button|<input/);
});
