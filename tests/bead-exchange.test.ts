import { describe, expect, it } from "vitest";
import { boardFor, changeBoard, readBoard, rods, transfer } from "../src/learning/beadExchange";
import { carry026 } from "../src/learning/forge026Math";

describe("TYT-MAT-03", () => {
  it("moves exactly one bead and preserves its identity, including when the target is empty", () => {
    const start = boardFor(189);
    const from = start.beads.at(-1)!;
    const moved = changeBoard(start, { kind: "move", from: 0, to: 1 });
    expect(moved.beads.at(-1)).toEqual({ id: from.id, place: 1 });
    expect(moved.beads).toHaveLength(start.beads.length);
    expect(readBoard(moved)).toMatchObject({ total: 198, counts: [8, 9, 1] });
    expect(readBoard(start).total).toBe(189);
    expect(readBoard(changeBoard(boardFor(1), { kind: "move", from: 0, to: 2 })).total).toBe(100);
  });

  it("regroups the two carries of 199 + 1 by hand, with no change to the total", () => {
    const ones = changeBoard(boardFor(199), { kind: "add" });
    expect(readBoard(ones)).toMatchObject({ counts: [10, 9, 1], pending: 0, total: 200 });
    expect(changeBoard(ones, { kind: "add" })).toBe(ones);
    expect(changeBoard(ones, { kind: "move", from: 1, to: 0 })).toBe(ones);
    const tens = changeBoard(ones, { kind: "group" });
    expect(readBoard(tens)).toMatchObject({ counts: [0, 10, 1], pending: 1, total: 200 });
    const hundreds = changeBoard(tens, { kind: "group" });
    expect(readBoard(hundreds)).toMatchObject({ counts: [0, 0, 2], pending: null, total: 200 });
    expect([ones, tens, hundreds].map(b => b.beads.length)).toEqual([20, 11, 2]);
  });

  it("matches the existing column addition model on every supported increment", () => {
    for (let n = 0; n < 999; n++) {
      const expected = carry026(n, 1);
      let board = changeBoard(boardFor(n), { kind: "add" });
      for (const column of expected.columns.filter(c => c.carryOut > 0)) {
        expect(readBoard(board).pending).toBe(column.position);
        board = changeBoard(board, { kind: "group" });
      }
      expect(readBoard(board).counts).toEqual(expected.columns.map(c => c.digit));
      expect(readBoard(board).total).toBe(expected.rebuilt);
    }
  });

  it("keeps the full three-rod range safe for each source and destination", () => {
    const max = boardFor(999);
    expect(changeBoard(max, { kind: "add" })).toBe(max);
    expect(changeBoard(max, { kind: "group" })).toBe(max);
    expect(() => boardFor(1000)).toThrow();
    const failures = [];
    for (let n = 0; n <= 999; n++) {
      const board = boardFor(n);
      for (const from of rods) for (const to of rods) {
        const moved = changeBoard(board, { kind: "move", from, to });
        const expected = n - 10 ** from + 10 ** to;
        const allowed = from !== to && board.beads.some(b => b.place === from) && expected <= 999;
        if (allowed ? readBoard(moved).total !== expected || moved.beads.length !== board.beads.length : moved !== board)
          failures.push([n, from, to]);
      }
    }
    expect(failures).toEqual([]);
  });

  it("uses an independent exercise combining movement with regrouping", () => {
    const moved = changeBoard(boardFor(296), { kind: "move", from: 2, to: 1 });
    const result = changeBoard(moved, { kind: "group" });
    const label = readBoard(result).total + " ve " + result.beads.length + " boncuk";
    expect(label).toBe("206 ve 8 boncuk");
    expect(transfer.choices[transfer.correct].label).toBe(label);
    expect(transfer.choices.filter(c => c.label === label)).toHaveLength(1);
  });
});
