import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { tileWall, tileChoices } from "../src/learning/factorTiles";
import FactorTilesFigure from "../src/learning/FactorTilesFigure";

it("reconstructs all rectangles and counts each divisor once, including at the square boundary", () => {
  for (let n = 1; n <= 50; n++) {
    const expected: number[] = [];
    for (let d = 1; d <= n; d++) if (n % d === 0) expected.push(d);
    let wall = tileWall(n, 1, []);
    for (let h = 1; h * h <= n; h++) {
      wall = tileWall(n, h, wall.seen);
      expect(wall.columns).toBeGreaterThanOrEqual(h);
      expect(wall.columns * h + wall.remainder).toBe(n);
      expect(wall.remainder).toBe(n % h);
      expect(wall.missing).toBe((h - n % h) % h);
      expect(wall.found).toEqual(expected.filter(d => d <= h).map(d => [d, n / d]));
      if ((h + 1) ** 2 <= n) expect(wall.divisors).toBeNull();
    }
    expect(wall.divisors).toEqual(expected);
    expect(wall.verdict).toContain(n === 1 ? "ne asal ne bileşik" : expected.length === 2 ? "asaldır" : "bileşiktir");
  }
  expect(() => tileWall(16, 5, [])).toThrow(RangeError);
});

it("keeps an incomplete trial open, accepts an early counterexample and handles repeats", () => {
  expect(tileWall(13, 2, [1, 2, 2]).verdict).toContain("Henüz");
  expect(tileWall(13, 3, [1, 2]).verdict).toContain("13 asaldır");
  expect(tileWall(12, 3, [1]).verdict).toContain("12 bileşiktir");
  expect(tileWall(12, 3, [1]).divisors).toBeNull();
  expect(tileWall(16, 4, [3, 1, 2, 3]).divisors).toEqual([1, 2, 4, 8, 16]);
  expect(tileChoices.filter(({ height }) => tileWall(25, height, [1]).missing === 0)
    .map(({ height }) => height)).toEqual([5]);
});

it("marks the spare tile and empty slot separately, with a printable square comparison", () => {
  const render = (reference: boolean) => renderToStaticMarkup(createElement(FactorTilesFigure, { reference }));
  const live = render(false);
  expect(live.match(/data-tile="full"/g)).toHaveLength(12);
  expect(live.match(/data-tile="extra"/g)).toHaveLength(1);
  expect(live.match(/data-tile="empty"/g)).toHaveLength(1);
  const paper = render(true);
  expect(paper).toContain("16 = 3 × 5 + 1");
  expect(paper).toContain("16 = 4 × 4");
  expect(paper.match(/data-tile="full"/g)).toHaveLength(31);
  expect(paper).not.toMatch(/<button|<input|NaN|Infinity/);
});
