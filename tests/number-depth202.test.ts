import { describe, expect, it } from "vitest";
import { lessonGuides, studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { lessonTopic } from "../src/domain/studyPlan";
import {
  factorialBig202, factorialExamples202, factorialZeroRows202, numberDepth202Supplements, parityExamples202, parityRows202,
  primeDecades202, primeExamples202, primesUpTo202,
} from "../src/learning/numberDepth202";
import { signedSupplement } from "../src/learning/signedBlocks";
import { factorTilesTitle } from "../src/learning/factorTiles";
import { primePairExample, primePairTitle } from "../src/learning/numberConditionCases";

const isPrime = (n: number) => n > 1 && Array.from({ length: Math.floor(Math.sqrt(n)) - 1 }, (_, i) => i + 2).every((d) => n % d !== 0);

describe("number depth 0.202.0", () => {
  it("appends a table section and two examples without touching the accepted guide", () => {
    for (const [id, added] of [
      ["tek-cift-isaret", parityExamples202],
      ["asal-sayilar", primeExamples202],
      ["faktoriyel", factorialExamples202],
    ] as const) {
      const raw = lessonGuides.get(id)!;
      const shown = studyGuide(id)!;
      expect(shown.sections.slice(0, raw.sections.length).map(({ title }) => title)).toEqual(raw.sections.map(({ title }) => title));
      const chapter = numberDepth202Supplements[id][0];
      const followingTitles = id === "asal-sayilar" ? [primePairTitle, factorTilesTitle] : id === "tek-cift-isaret" ? [signedSupplement.title] : [];
      const expectedExamples = id === "asal-sayilar" ? [...added, primePairExample] : id === "tek-cift-isaret" ? [...added, ...signedSupplement.examples] : added;
      expect(shown.sections.slice(raw.sections.length).map(({ title }) => title))
        .toEqual([chapter.title, ...followingTitles]);
      expect(shown.sections[raw.sections.length].table).toBe(chapter.table);
      expect(chapter.table.layout).toBe("table");
      expect(shown.examples.slice(raw.examples.length)).toEqual(expectedExamples);
      expect(shown.examples.slice(0, raw.examples.length)).toEqual(raw.examples);
      const sheet = studyCheatSheet(lessonTopic[id])!;
      const sheetTitles = [chapter.title, ...followingTitles];
      if (id === "faktoriyel") sheetTitles.push("Üç kuklayı dizince neden 0! kalır?");
      expect(sheet.sections.slice(-sheetTitles.length).map(({ title }) => title)).toEqual(sheetTitles);
      expect(sheet.sections.at(-sheetTitles.length)!.table).toBe(chapter.table);
      expect(sheet.examples.slice(-expectedExamples.length).map(({ title }) => title))
        .toEqual(expectedExamples.map(({ title }) => title));
      expect(sheet.cautions.slice(-expectedExamples.length)).toEqual(expectedExamples.map(({ pitfall }) => pitfall));
    }
  });

  it("derives every table row by direct computation", () => {
    for (const { n, parity, unitPower, square, consecutive } of parityRows202()) {
      expect(parity).toBe(Math.abs(n) % 2 ? "tek" : "çift");
      expect(unitPower).toBe((-1) ** n);
      expect(square).toBe(n * n);
      expect(consecutive % 2).toBe(0);
    }
    expect(primesUpTo202(50)).toEqual(Array.from({ length: 50 }, (_, i) => i + 1).filter(isPrime));
    expect(primeDecades202().map(({ primes }) => primes.length)).toEqual([4, 4, 2, 2, 3]);
    for (const { n, zeros, twos } of factorialZeroRows202()) {
      const digits = factorialBig202(n).toString();
      expect(digits.length - digits.replace(/0+$/, "").length).toBe(zeros);
      let value = factorialBig202(n);
      let count = 0;
      while (value % 2n === 0n) { value /= 2n; count += 1; }
      expect(count).toBe(twos);
      expect(twos).toBeGreaterThan(zeros);
    }
  });

  it("checks every new example answer", () => {
    for (let a = -9; a <= 9; a += 2) for (let b = -8; b <= 8; b += 2) expect(Math.abs(a * a + a * b + b * b) % 2).toBe(1);
    for (const x of [-5, -1, -0.25]) for (const y of [0.5, 1, 7]) {
      expect(x ** 3 * y).toBeLessThan(0);
      expect(x - y).toBeLessThan(0);
      expect(y * y - x).toBeGreaterThan(0);
    }
    const digitSumTen = Array.from({ length: 90 }, (_, i) => i + 10).filter((n) => Math.floor(n / 10) + (n % 10) === 10);
    expect(digitSumTen.filter(isPrime)).toEqual([19, 37, 73]);
    expect(Array.from({ length: 1000 }, (_, p) => p).filter((p) => isPrime(p) && isPrime(p + 2) && isPrime(p + 4))).toEqual([3]);
    expect(Array.from({ length: 20 }, (_, n) => n + 2).filter((n) => factorialBig202(n) / factorialBig202(n - 2) === 56n)).toEqual([8]);
    const sum = Array.from({ length: 10 }, (_, i) => factorialBig202(i + 1)).reduce((a, b) => a + b, 0n);
    expect(sum).toBe(4037913n);
    expect(factorialBig202(8) / factorialBig202(6)).toBe(56n);
  });
});
