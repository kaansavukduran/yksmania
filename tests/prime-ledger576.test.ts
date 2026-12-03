import { expect, it } from "vitest";
import { factorialMultiple, quotientValue } from "../src/learning/primeLedger";
import { osymRows } from "../src/learning/osym";
import { topicPatternSummary } from "../src/domain/osymPatterns";

it("matches exact quotients and detects the largest exponent giving an integer", () => {
  for (let power = 1; power <= 5; power++) {
    const { numerator, denominator } = quotientValue(power);
    expect(numerator * 12 ** power * 5).toBe(denominator * 30 ** 2 * 8);
  }
  expect(quotientValue(2)).toMatchObject({ numerator: 10, denominator: 1 });
  expect(quotientValue(3)).toMatchObject({ numerator: 5, denominator: 6 });
  expect([1,2,3,4,5].filter(power => quotientValue(power).denominator === 1)).toEqual([1,2]);
});

it("derives each lcm from both larger factorials", () => {
  const f = [1,1,2,6,24,120,720,5040,40320,362880];
  const gcd = (a: number,b: number): number => b === 0 ? a : gcd(b,a % b);
  for (let n = 5; n <= 8; n++) {
    const first = f[n] + f[n-1];
    const second = f[n+1] - f[n];
    const lcm = first / gcd(first,second) * second;
    expect(factorialMultiple(n)).toMatchObject({ first, second, lcm, common: gcd(first,second) });
  }
  expect(factorialMultiple(6).lcm).toBe(30240);
});

const powers = "topic-tyt-mat-uslu-sayilar-kaynak-039";
const primes = "topic-tyt-mat-asal-kaynak-032";
const multiples = "topic-tyt-mat-ebob-ekok-kaynak-034";
const placements = [
  [2021,1,"E",[powers]],
  [2021,2,"D",[primes]],
  [2021,3,"A",["topic-tyt-mat-dogrusal-denklemler-kaynak-036"]],
  [2021,4,"A",[multiples]],
  [2022,1,"C",[powers]],
  [2022,2,"B",["detail-196"]],
  [2022,3,"C",["topic-tyt-mat-faktoriyel-kaynak-033",multiples]],
  [2022,4,"A",[primes]],
] as const;

it.each(placements)("places %s AYT question %s at physical page 26 in the verified shared lesson", (y,q,a,topics) => {
  const row = osymRows.find(row => row.y === y && row.e === "AYT" && row.test === "Matematik" && row.q === q);
  expect(row).toMatchObject({ a, physicalPage: 26, subject:"ayt-matematik", topic:null, sharedTytTopics:topics });
  for (const topic of topics) {
    expect(topicPatternSummary(osymRows,topic,"AYT")?.matches).toContain(row);
    expect(topicPatternSummary(osymRows,topic,"TYT")?.matches ?? []).not.toContain(row);
  }
});
