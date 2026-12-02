import { expect, it } from "vitest";
import { powersMethodRoutes } from "../src/learning/sectionFigures/powersMethodRoutes";
import { fadedPowerExample } from "../src/learning/sectionFigures/powersFadedExample";
import { powersDecayFigure } from "../src/learning/sectionFigures/powersDecayFigure";
import { powerAnatomyFigure, sourceLogAxis } from "../src/learning/sectionFigures/powersSourceDiagrams";
import { powersScaleFromSource } from "../src/learning/sectionFigures/powersScaleFromSource";
import {
  power039Fraction as F, power039IntegerPower, power039Anatomy,
  power039Laws, power039SameExponent, power039PrimeSubstitution,
  power039Scientific, power039ScientificOperation, power039LogPoint,
  power039RationalPower, power039NestedRational, power039Growth,
} from "../src/learning/powersSource039Model";
import { restoredPower039Value } from "../src/learning/usePower039State";

it("separates grouping, outside minus, reciprocal and undefined zero powers", () => {
  expect(power039Anatomy(-2, 4).result).toMatchObject({ok:true,value:F(16)});
  expect(power039Anatomy(-2, 4, true).result).toMatchObject({ok:true,value:F(-16)});
  expect(power039IntegerPower(F(-2), -3)).toEqual({ok:true,value:F(-1,8)});
  expect(power039IntegerPower(F(0), 0).ok).toBe(false);
  expect(power039IntegerPower(F(0), -1).ok).toBe(false);
  expect(power039IntegerPower(F(0), 3)).toEqual({ok:true,value:F(0)});
});

it("does not turn a sum into an exponent law or hide a zero denominator", () => {
  const laws=power039Laws(F(2), 3, 4);
  expect(laws.product).toMatchObject({ok:true,value:F(128)});
  expect(laws.quotient).toMatchObject({ok:true,value:F(1,2)});
  expect(power039SameExponent(F(2),F(0),-1).product.ok).toBe(false);
  expect(power039PrimeSubstitution(2,-1,2,-2)).toMatchObject({ok:true,direct:F(81,2500),substituted:F(81,2500)});
});

it("keeps scientific sums and normalization exact beyond binary floating precision", () => {
  expect(power039Scientific(F(810000000))).toMatchObject({kind:"normalized",coefficient:F(81,10),exponent:8});
  expect(power039Scientific(F(0))).toMatchObject({kind:"zero"});
  expect(power039ScientificOperation(F(99,10),9,F(99,10),9,"multiply")).toMatchObject({ok:true,value:F(98010000000000000000n)});
  expect(power039ScientificOperation(F(99,10),9,F(-99,10),9,"add")).toMatchObject({ok:true,value:F(0)});
});

it("classifies inclusive integer log boundaries exactly even when their coordinates round", () => {
  const d=10n**20n;
  expect(power039LogPoint(F(d+1n,d),-1,0)).toMatchObject({ok:true,clipped:true});
  expect(power039LogPoint(F(d-1n,d),0,1)).toMatchObject({ok:true,clipped:true});
  expect(power039LogPoint(F(1),0,1)).toMatchObject({ok:true,clipped:false,x:32});
  expect(power039LogPoint(F(10),0,1)).toMatchObject({ok:true,clipped:false,x:608});
  expect(power039LogPoint(F(d+1n,d),0,1)).toMatchObject({ok:true,clipped:false});
});

it("states the integer log-axis contract and fails closed on invalid geometry", () => {
  for(const [low,high,width,padding] of [
    [0,0,640,32],[1,0,640,32],[0.5,2,640,32],
    [0,Number.MAX_SAFE_INTEGER+1,640,32],
    [NaN,1,640,32],[0,Infinity,640,32],[0,1,Infinity,32],
    [0,1,640,NaN],[0,1,640,-1],[0,1,64,32],
  ]) expect(power039LogPoint(F(1),low,high,width,padding).ok).toBe(false);
  expect(power039LogPoint(F(0),0,1).ok).toBe(false);
  expect(power039LogPoint(F(-1),0,1).ok).toBe(false);
});

it("reduces rational exponents and retains the negative-base nesting counterexample", () => {
  expect(power039RationalPower(F(-8),2,6)).toMatchObject({kind:"exact",value:F(-2)});
  expect(power039RationalPower(F(-8),1,2)).toMatchObject({kind:"not-real"});
  const result=power039NestedRational(F(-1),2,1,2);
  expect(result).toMatchObject({ok:true,nested:{kind:"exact",value:F(1)},shortcut:{kind:"exact",value:F(-1)}});
  expect(power039Growth(F(200),F(0),0)).toMatchObject({ok:true,final:F(200),values:[{step:0,value:F(200)}]});
  expect(power039Growth(F(200),F(0),1)).toMatchObject({ok:true,final:F(0),values:[{step:0,value:F(200)},{step:1,value:F(0)}]});
});

it("ignores corrupt restored controls without writing or accepting impossible modes", () => {
  expect(restoredPower039Value("Anatomy.base",5,-2)).toBe(5);
  for(const value of [6,-6,0.1,Infinity,NaN,"3",null])
    expect(restoredPower039Value("Anatomy.base",value,-2)).toBe(-2);
  expect(restoredPower039Value("PowersSource039Lab.mode","growth","anatomy")).toBe("growth");
  expect(restoredPower039Value("PowersSource039Lab.mode","unknown","anatomy")).toBe("anatomy");
  expect(restoredPower039Value("Anatomy.outside",true,false)).toBe(true);
  expect(restoredPower039Value("Anatomy.outside","true",false)).toBe(false);
});

it("rebuilds the two official givens and scales only after finding the amount per school", () => {
  const stem = powersScaleFromSource.draw(81, 0, -1);
  expect(stem.els.filter((el) => el.k === "text").map((el) => el.s)).toEqual([
    "Kamu spotunun verileri", "6 milyon ekmek / gün", "3 günlük miktar → 2 okul",
  ]);
  expect(stem.readout?.join(" ")).not.toMatch(/729|30⁶/);
  const split = powersScaleFromSource.draw(81, 1, -1);
  expect(split.els.filter((el) => el.k === "text" && el.s === "9 milyon")).toHaveLength(2);
  for (const [schools, millions, scientific] of [[1, 9, "9 × 10⁶"], [2, 18, "1,8 × 10⁷"], [81, 729, "7,29 × 10⁸"]] as const) {
    expect(millions).toBe(6 * 3 / 2 * schools);
    const scaled = powersScaleFromSource.draw(schools, 2, -1);
    expect(scaled.els.filter((el) => el.k === "text").map((el) => el.s)).toContain(`${millions} milyon ekmek`);
    expect(scaled.readout?.[0]).toContain(scientific);
  }
  expect(729 * 10 ** 6).toBe(30 ** 6);
});

it("matches exponent to factor count and puts source values at actual logarithmic coordinates", () => {
  for (const exponent of [1, 2, 3, 4, 5]) {
    const anatomy = powerAnatomyFigure.draw(exponent, 0, -1);
    expect(anatomy.els.filter((el) => el.k === "poly")).toHaveLength(exponent);
    expect(anatomy.readout?.[1]).toContain(String(2 ** exponent));
  }
  const expectedTicks = ["10⁻⁶", "10⁻³", "10⁰", "10³", "10⁶", "10⁹"];
  for (const [step, value] of [810_000_000, 0.00042].entries()) {
    const axis = sourceLogAxis.draw(0, step, -1);
    const x = axis.els.find((el) => el.k === "pt")?.p[0];
    expect(x).toBeCloseTo(12 * (Math.log10(value) + 6) / 15, 12);
    const ticks = axis.els.filter((el) => el.k === "text").filter((el) => expectedTicks.includes(el.s));
    expect(ticks.map((el) => el.s)).toEqual(expectedTicks);
    expect(ticks.map((el) => el.p[0])).toEqual([0, 2.4, 4.8, 7.2, 9.6, 12]);
  }
});

it("compares remaining stock by completed rounds and keeps round zero at 800", () => {
  for (const [percent, final] of [[0, 800], [25, 337.5], [50, 100], [75, 12.5], [100, 0]]) {
    expect(powersDecayFigure.draw(percent, 0).readout?.[1]).toBe("Henüz tur tamamlanmadı. Başlangıç 800 birim.");
    const end = powersDecayFigure.draw(percent, 3);
    expect(end.readout?.[1]).toContain(` = ${String(final).replace(".", ",")} birim.`);
    const bars = end.els.filter((el) => el.k === "poly");
    expect(bars).toHaveLength(percent === 100 ? 1 : 4);
    expect(bars[0].ps[2][1]).toBeCloseTo(4.8, 12);
    if (percent !== 100) expect(bars[3].ps[2][1]).toBeCloseTo(4.8 * final / 800, 12);
  }
});

it("keeps the reduced-support result behind the three common-base transformations", () => {
  const frames = [0, 1, 2, 3].map((step) => fadedPowerExample.draw(0, step, -1));
  expect(frames[0].readout?.[0]).toContain("boşluğu doldur");
  expect(frames[1].readout?.[0]).toContain("9 = 3² ve 27 = 3³");
  expect(frames[2].readout?.[0]).toContain("4 + 3 = 7");
  expect(frames[3].readout?.[0]).toContain(`3³ = ${9 ** 2 * 27 / 3 ** 4}.`);
  const hasResult = (step: number) => frames[step].els.some((el) => el.k === "text" && el.s === "3³ = 27");
  expect([0, 1, 2, 3].map(hasResult)).toEqual([false, false, false, true]);
});

it("shows the four direct and shorter results with the actual equality at their source", () => {
  expect(2 ** 18).toBe(8 ** 6);
  expect(2 ** 5 * 5 ** 5).toBe(10 ** 5);
  expect(5 ** 3 - 5 ** 2).toBe(4 * 5 ** 2);
  expect(42 / 100_000).toBeCloseTo(4.2 * 10 ** -4, 15);
  const pairs = [
    ["262.144 = 262.144", "8⁶ = (2³)⁶ = 2¹⁸"],
    ["100.000", "10⁵"],
    ["100", "4 · 5ⁿ"],
    ["4,2 × 10⁻⁴", "4,2 × 10⁻⁴"],
  ];
  for (const [pick, stages] of pairs.entries()) {
    for (const [stage, result] of stages.entries()) {
      expect(powersMethodRoutes.draw(0, stage, pick).els.filter((el) => el.k === "text").map((el) => el.s)).toContain(result);
    }
  }
});
