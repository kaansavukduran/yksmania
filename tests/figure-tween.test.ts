import { describe, expect, it } from "vitest";
import {
  cubicBezier,
  diffNodes,
  easingFn,
  matchElements,
  mixNumbers,
  numericPair,
  splitNumbers,
  sweepPosition,
  type NodeLike,
} from "../src/learning/sectionFigures/tween";
import { pt, seg, txt, v, type El } from "../src/learning/sectionFigures/figureKit";
import { easing } from "../src/motion/motion";

/** A tiny element tree with the parts diffNodes reads. */
const el = (
  name: string,
  attrs: Record<string, string>,
  children: NodeLike[] = [],
): NodeLike => ({
  nodeType: 1,
  nodeName: name,
  textContent: null,
  childNodes: children,
  getAttributeNames: () => Object.keys(attrs),
  getAttribute: (n: string) => attrs[n] ?? null,
});
const text = (s: string): NodeLike => ({
  nodeType: 3,
  nodeName: "#text",
  textContent: s,
  childNodes: [],
});

describe("matchElements", () => {
  it("keeps every element of an unchanged frame in place", () => {
    const els: El[] = [seg(v(0, 0), v(1, 0)), pt(v(1, 0), "B"), txt(v(0, 1), "x")];
    expect(matchElements(els, els.map((e) => ({ ...e })))).toEqual([0, 1, 2]);
  });

  it("follows a moved element of the same kind and label at the same index", () => {
    const a: El[] = [pt(v(0, 0), "A"), seg(v(0, 0), v(2, 0))];
    const b: El[] = [pt(v(1, 1), "A"), seg(v(0, 0), v(3, 1))];
    expect(matchElements(a, b)).toEqual([0, 1]);
  });

  it("does not morph between a different kind or a changed label: cross-fade", () => {
    const a: El[] = [pt(v(0, 0), "A"), seg(v(0, 0), v(2, 0)), txt(v(0, 0), "x = 3")];
    const b: El[] = [pt(v(0, 0), "B"), pt(v(2, 0), "C"), txt(v(0, 0), "x = 4")];
    expect(matchElements(a, b)).toEqual([-1, -1, -1]);
  });

  it("an inserted element does not shift later elements onto their neighbours", () => {
    const s1 = seg(v(0, 0), v(1, 0));
    const s2 = seg(v(1, 0), v(1, 1));
    const s3 = seg(v(1, 1), v(0, 1));
    const added = seg(v(5, 5), v(6, 6));
    expect(matchElements([s1, s2, s3], [s1, added, s2, s3])).toEqual([0, -1, 1, 2]);
  });

  it("uses a stable id across reordering, and never matches an id by position", () => {
    const a: El[] = [
      { ...pt(v(0, 0), "P"), id: "p" },
      { ...seg(v(0, 0), v(1, 0)), id: "s" },
    ];
    const b: El[] = [
      { ...seg(v(0, 0), v(2, 0)), id: "s" },
      { ...pt(v(3, 0), "P"), id: "p" },
      { ...pt(v(9, 9), "Q"), id: "q" },
    ];
    expect(matchElements(a, b)).toEqual([1, 0, -1]);
    // Same id but a different kind is not the same object.
    expect(
      matchElements([{ ...seg(v(0, 0), v(1, 0)), id: "x" }], [{ ...pt(v(0, 0)), id: "x" }]),
    ).toEqual([-1]);
    // An id element never pairs with a plain element at its index.
    expect(matchElements([seg(v(0, 0), v(1, 0))], [{ ...seg(v(0, 0), v(2, 0)), id: "n" }])).toEqual([-1]);
  });

  it("removed elements are simply left unmatched", () => {
    const a: El[] = [pt(v(0, 0), "A"), pt(v(1, 0), "B")];
    expect(matchElements(a, [a[0]])).toEqual([0]);
  });
});

describe("numeric attributes", () => {
  it("splits numbers and the text between them", () => {
    expect(splitNumbers("M1.5 -2L.5 3e1")).toEqual({
      gaps: ["M", " ", "L", " ", ""],
      nums: [1.5, -2, 0.5, 30],
    });
  });

  it("interpolates path data with the same command structure", () => {
    const pair = numericPair("d", "M0 0C10 0 20 10 30 10Z", "M10 0C20 0 40 20 50 20Z");
    expect(pair).toBeDefined();
    expect(mixNumbers(pair!.from, pair!.to, 0.5)).toBe("M5 0C15 0 30 15 40 15Z");
    expect(mixNumbers(pair!.from, pair!.to, 1)).toBe("M10 0C20 0 40 20 50 20Z");
  });

  it("refuses paths with a different structure, a flipped arc flag or a name attribute", () => {
    expect(numericPair("d", "M0 0L1 1", "M0 0C1 1 2 2 3 3")).toBeUndefined();
    expect(numericPair("points", "0,0 1,1", "0,0 1,1 2,2")).toBeUndefined();
    expect(
      numericPair("d", "M 10 10 A 28 28 0 0 0 20 20", "M 10 10 A 28 28 0 1 0 20 20"),
    ).toBeUndefined();
    expect(
      numericPair("d", "M 10 10 A 28 28 0 0 1 20 20", "M 12 10 A 28 28 0 0 1 25 20"),
    ).toBeDefined();
    expect(numericPair("class", "sf-a1", "sf-a2")).toBeUndefined();
    expect(numericPair("text-anchor", "start", "end")).toBeUndefined();
  });

  it("interpolates em offsets and point lists", () => {
    const dy = numericPair("dy", "0.35em", "0.75em")!;
    expect(mixNumbers(dy.from, dy.to, 0.5)).toBe("0.55em");
    const p = numericPair("points", "0,0 10,10", "10,0 20,30")!;
    expect(mixNumbers(p.from, p.to, 0.5)).toBe("5,0 15,20");
  });
});

describe("diffNodes", () => {
  it("returns attribute tweens for a pure geometry change", () => {
    const a = el("g", { class: "sf-a" }, [el("line", { x1: "0", y1: "0", class: "sf-stroke" })]);
    const b = el("g", { class: "sf-a" }, [el("line", { x1: "10", y1: "0", class: "sf-stroke" })]);
    const out = diffNodes(a, b);
    expect(out).toHaveLength(1);
    expect(out![0].attr).toBe("x1");
    expect(out![0].final).toBe("10");
  });

  it("returns no tweens for identical nodes", () => {
    const a = el("circle", { cx: "1", r: "4.5" });
    expect(diffNodes(a, el("circle", { cx: "1", r: "4.5" }))).toEqual([]);
  });

  it("cross-fades (undefined) on any non-numeric difference", () => {
    const base = { x: "1", y: "2", class: "sf-label" };
    expect(diffNodes(el("text", base, [text("A")]), el("text", base, [text("B")]))).toBeUndefined();
    expect(diffNodes(el("text", base), el("rect", base))).toBeUndefined();
    expect(diffNodes(el("line", { class: "sf-stroke" }), el("line", { class: "sf-stroke sf-dash" }))).toBeUndefined();
    expect(diffNodes(el("g", {}, [el("line", {})]), el("g", {}, []))).toBeUndefined();
    expect(diffNodes(el("line", { x1: "0" }), el("line", { x1: "0", x2: "1" }))).toBeUndefined();
  });
});

describe("easing", () => {
  it("follows the motion token curves and ends exactly", () => {
    const out = easingFn(easing.out);
    expect(out(0)).toBe(0);
    expect(out(1)).toBe(1);
    expect(out(0.5)).toBeGreaterThan(0.85);
    const linear = cubicBezier(0, 0, 1, 1);
    expect(linear(0.3)).toBeCloseTo(0.3, 3);
  });

  it("sweeps back and forth with soft turns, from and back to the start", () => {
    expect(sweepPosition(0, 0)).toBeCloseTo(0);
    expect(sweepPosition(0, 0.5)).toBeCloseTo(1);
    expect(sweepPosition(0, 1)).toBeCloseTo(0);
    expect(sweepPosition(0.3, 0)).toBeCloseTo(0.3);
    expect(sweepPosition(0.3, 1)).toBeCloseTo(0.3);
    // Slow near the turn, fast in the middle.
    const nearEnd = sweepPosition(0, 0.5) - sweepPosition(0, 0.49);
    const middle = sweepPosition(0, 0.26) - sweepPosition(0, 0.25);
    expect(nearEnd).toBeLessThan(middle / 10);
  });
});
