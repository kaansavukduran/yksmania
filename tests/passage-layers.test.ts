import { describe, expect, it } from "vitest";
import { inspectPassage, methods, modes, passageLines, passages } from "../src/learning/passageLayers";

describe("TYT-TUR-08 · Bütünün amacı ile cümlenin görevi", () => {
  const expected = [
    { mode: "Açıklama", evidence: 2, methods: ["Örnekleme", "Karşılaştırma"] },
    { mode: "Tartışma", evidence: 1, methods: ["Karşılaştırma", "Örnekleme"] },
  ];
  for (const [i, passage] of passages.entries()) {
    const answer = expected[i];
    it(passage.title + " changes only the evidence and supports reversal", () => {
      const first = passageLines(passage, 0);
      const second = passageLines(passage, 1);
      expect(first).toHaveLength(3);
      expect(second).toHaveLength(3);
      expect(first.filter((line, j) => line !== second[j])).toEqual([first[answer.evidence]]);
      expect(first[answer.evidence]).toBe(passage.versions[0].sentence);
      expect(second[answer.evidence]).toBe(passage.versions[1].sentence);
      expect(passageLines(passage, 0)).toEqual(first);
    });
    for (const version of [0, 1] as const) {
      for (const mode of modes) for (const method of methods) for (const line of [0, 1, 2]) {
        it([passage.title, version, mode, line, method].join(" / "), () => {
          const result = inspectPassage(passage, version, mode, line, method);
          const correct = mode === answer.mode && method === answer.methods[version] && line === answer.evidence;
          expect(result.correct).toBe(correct);
          expect(result.note.includes(passage.purpose)).toBe(correct);
          expect(result.note.includes(passage.versions[version].reason)).toBe(correct);
          expect(result.note).not.toContain(passage.versions[version ? 0 : 1].reason);
          if (mode === answer.mode && line !== answer.evidence) expect(result.note).toBe(passage.evidenceHint);
        });
      }
    }
  }
});
