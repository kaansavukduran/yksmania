import { describe, expect, it } from "vitest";
import { inspectWord, readings, wordContexts, type WordReading } from "../src/learning/wordContext";

describe("reading the same word in three contexts", () => {
  for (const context of wordContexts) {
    for (const [clueIndex, clue] of context.clues.entries()) {
      for (const reading of Object.keys(readings) as WordReading[]) {
        it(context.setting + " / " + clue.text + " / " + reading, () => {
          const feedback = inspectWord(context, clueIndex, reading);
          expect(feedback.correct).toBe(clue.supports && reading === context.reading);
          expect(feedback.note).toContain(clue.reason);
          expect(feedback.note.includes(context.why)).toBe(feedback.correct);
        });
      }
    }
  }
});
