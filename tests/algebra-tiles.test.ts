import { expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import AlgebraTilesFigure from "../src/learning/AlgebraTilesFigure";
import { newPuzzle, tileLayout } from "../src/learning/algebraTiles";

it("packs all 28 layouts into a non-overlapping grid with the correct number of gaps and unused tiles", () => {
  for (const x of [4, 5]) for (const stock of [15, 16]) for (let p = 1; p <= 7; p++) {
    const layout = tileLayout(p, stock, x);
    const occupied = new Set<number>();
    function cover(col: number, row: number, width: number, height: number) {
      for (let i = col; i < col + width; i++) for (let j = row; j < row + height; j++) {
        if (i < 0 || j < 0 || i >= layout.width || j >= layout.height) throw new Error("outside frame");
        const cell = j * layout.width + i;
        if (occupied.has(cell)) throw new Error("overlap");
        occupied.add(cell);
      }
    }
    cover(0, 0, x, x);
    expect(layout.bars).toHaveLength(8);
    for (const bar of layout.bars) {
      expect(bar.w * bar.h).toBe(x);
      cover(bar.col, bar.row, bar.w, bar.h);
    }
    for (const cell of layout.squares) if (cell.kind === "unit") cover(cell.col, cell.row, 1, 1);
    const unused = layout.squares.filter(c => c.kind === "spare").length;
    const gaps = layout.squares.filter(c => c.kind === "empty").length;
    expect(layout.squares.filter(c => c.kind !== "empty")).toHaveLength(stock);
    expect(occupied.size + unused).toBe(x * x + 8 * x + stock);
    expect(occupied.size + gaps).toBe((x + p) * (x + 8 - p));
    expect(layout.frameArea - layout.area).toBe(gaps - unused);
    expect(layout.fits).toBe(!gaps && !unused);
    expect(Boolean(layout.identity)).toBe(layout.fits);
  }
});

it("turns one bar per move and recognises both orders of a factor pair", () => {
  const square = tileLayout(4, 15, 4);
  const rectangle = tileLayout(3, 15, 4);
  expect(square.missing).toBe(1);
  expect(rectangle.bars.filter(b => b.angle !== square.bars[b.id].angle).map(b => b.id)).toEqual([3]);
  expect(rectangle.identity).toBe("x²+8x+15 = (x+3)(x+5)");
  expect(tileLayout(5, 15, 5).identity).toBe("x²+8x+15 = (x+5)(x+3)");
  expect(tileLayout(2, 15, 4).spare).toBe(3);
  expect(tileLayout(4, 16, 4).identity).toBe("x²+8x+16 = (x+4)(x+4) = (x+4)²");
});

it("requires sum and product together for a different inventory", () => {
  const fits = newPuzzle.choices.map(option => {
    const [a, b] = option.label.match(/\d+/g)!.map(Number);
    return a + b === 7 && a * b === 12;
  });
  expect(fits).toEqual(newPuzzle.choices.map((_, i) => i === newPuzzle.correct));
  expect(fits.filter(Boolean)).toHaveLength(1);
  for (const side of [-1, 0, 1.5, 8]) expect(() => tileLayout(side, 16, 4)).toThrow();
});

it("keeps answers hidden in the exercise and supplies three worked boards on the sheet", () => {
  const exercise = renderToStaticMarkup(createElement(AlgebraTilesFigure));
  const sheet = renderToStaticMarkup(createElement(AlgebraTilesFigure, { reference: true }));
  expect(exercise.match(/data-bar=/g)).toHaveLength(8);
  expect(exercise).not.toContain(newPuzzle.choices[newPuzzle.correct].why);
  expect(sheet.match(/role="img"/g)).toHaveLength(3);
  expect(sheet.match(/data-bar=/g)).toHaveLength(24);
  expect(sheet).toContain("x²+8x+15 = (x+3)(x+5)");
  expect(sheet).not.toContain("<button");
});
