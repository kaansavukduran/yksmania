import { expect, it } from "vitest";
import { dailyPhTable } from "../src/learning/mebiIndicatorReadings";
import { paperKey, paperSamples, readPaper } from "../src/learning/phPaper";

it("maps every integer to one band without rounding a measurement", () => {
  const colors = ["kırmızı", "turuncu", "sarı", "yeşil", "mavi", "mor"];
  const indices = [0,0,0,1,1,2,2,3,4,4,4,5,5,5,5];
  indices.forEach((index, ph) => {
    const { band } = readPaper(ph);
    expect(band.color).toBe(colors[index]);
    expect(paperKey.filter(b => ph >= b.first && ph <= b.last)).toEqual([band]);
  });
  for (const value of [-1,1.5,6.99,15,Number.NaN]) expect(() => readPaper(value)).toThrow(RangeError);
});

it("keeps three daily readings in the lesson's ranges and separates a color from the label", () => {
  for (const name of ["Sirke", "Limon suyu", "Sabunlu su"]) {
    const { ph } = paperSamples.find(s => s.name === name)!;
    const [, range] = dailyPhTable.rows.find(row => row[0] === name)!;
    const [min, max = min] = range.replaceAll(",", ".").split("–").map(Number);
    expect(ph).toBeGreaterThanOrEqual(min);
    expect(ph).toBeLessThanOrEqual(max);
  }
  const blue = paperSamples.filter(s => readPaper(s.ph).band.color === "mavi");
  expect(blue.map(s => s.ph).sort((a,b) => a-b)).toEqual([9,10]);
  for (const [name, kind] of [["NH₄Cl","asidik"],["NaCl","nötr"],["CH₃COONa","bazik"]]) {
    expect(readPaper(paperSamples.find(s => s.name.includes(name))!.ph).kind).toBe(kind);
  }
});
