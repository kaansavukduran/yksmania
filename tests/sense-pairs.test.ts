import { describe, expect, it } from "vitest";
import { inspectPair, relations, sensePairs, teaAgain, type Relation } from "../src/learning/sensePairs";

describe("TYT-TUR-03 · İki cümleye dayanan anlam ilişkisi", () => {
  it("contrasts the two tea readings while keeping the first sentence fixed", () => {
    expect(sensePairs[0].left).toEqual(teaAgain.left);
    expect(inspectPair(sensePairs[0], "demledim", "Köprünün altından akan", "separate").correct).toBe(true);
    expect(inspectPair(teaAgain, "demledim", "Köprünün altından akan", "same").correct).toBe(false);
    expect(inspectPair(teaAgain, "demledim", "yudumladım", "same").correct).toBe(true);
    expect(inspectPair(sensePairs[1], "su ellerimi uyuşturdu", "bir tavırla karşıladı", "related").correct).toBe(true);
    expect(inspectPair(sensePairs[2], "Sporcunun", "masanın", "related").correct).toBe(true);
  });

  for (const pair of [...sensePairs, teaAgain]) {
    it("uses distinct original phrases in " + pair.right.scene, () => {
      for (const usage of [pair.left, pair.right]) {
        const sentence = usage.before + usage.word + usage.after;
        expect(sentence.indexOf(usage.clues[0])).toBeLessThan(sentence.indexOf(usage.clues[1]));
        const fragments = [usage.word, ...usage.clues];
        for (const fragment of fragments) expect(sentence.split(fragment)).toHaveLength(2);
        for (const a of fragments) for (const b of fragments) if (a !== b) expect(a).not.toContain(b);
      }
    });
    for (const [firstIndex, first] of pair.left.clues.entries()) {
      for (const [secondIndex, second] of pair.right.clues.entries()) {
        for (const guess of Object.keys(relations) as Relation[]) {
          it([pair.word, first, second, relations[guess]].join(" / "), () => {
            const result = inspectPair(pair, first, second, guess);
            const firstWrong = pair.left.evidence !== firstIndex;
            const secondWrong = pair.right.evidence !== secondIndex;
            expect(result.correct).toBe(!firstWrong && !secondWrong && guess === pair.relation);
            if (result.correct) expect(result.note).toBe(pair.why);
            else {
              expect(result.note).toContain(firstWrong ? pair.left.hint : secondWrong ? pair.right.hint : pair.hint);
              expect(result.note).not.toContain(pair.why);
              expect(result.note).not.toContain(relations[pair.relation]);
            }
          });
        }
      }
    }
  }
});
