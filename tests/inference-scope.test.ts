import { describe, expect, it } from "vitest";
import { inferenceRange, inspectInference, reports, verdicts, type Verdict } from "../src/learning/inferenceScope";

describe("TYT-TUR-04 · Metinden çıkarılabilecek yargılar", () => {
  const expected = [
    { allowed: [4, 5, 6], matches: [[4], [4, 5, 6], []], verdicts: ["possible", "required", "impossible"] },
    { allowed: [0, 1, 2], matches: [[0, 1, 2], [], [0]], verdicts: ["required", "impossible", "possible"] },
  ];
  for (const [i, report] of reports.entries()) {
    for (const [j, claim] of report.claims.entries()) {
      const answer = expected[i].verdicts[j];
      it(report.title + " / " + claim.text, () => {
        const { allowed, matches, verdict } = inferenceRange(report, claim);
        expect(allowed).toEqual(expected[i].allowed);
        expect(matches).toEqual(expected[i].matches[j]);
        expect(verdict).toBe(answer);
      });
      for (const line of [report.evidence, report.detail]) {
        for (const guess of Object.keys(verdicts) as Verdict[]) {
          it([claim.text, line, verdicts[guess]].join(" / "), () => {
            const result = inspectInference(report, claim, line, guess);
            const correct = line === report.evidence && guess === answer;
            expect(result.correct).toBe(correct);
            expect(result.note === claim.reason).toBe(correct);
            if (line === report.detail) expect(result.note).toBe(report.detailHint);
          });
        }
      }
    }
  }
});
