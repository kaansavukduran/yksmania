import type { AuthoredExample, AuthoredPrediction } from "./types";

/*
 * Yazım yardımcıları: her şık gerekçesiyle, her yanlış aday nedeniyle yan
 * yana yazılır ki sıraları kaymasın.
 */
type Pair = readonly [text: string, why: string];

/** Bölüm tahmini: `answer` doğru şıkkın dizini, ardından [şık, gerekçe] çiftleri. */
export function pred(section: string, question: string, answer: number, ...options: Pair[]): AuthoredPrediction {
  return { section, question, answer, options: options.map(([text]) => text), why: options.map(([, why]) => why) };
}

/** Örnek: adım adları ve `step` adımı için [yanlış adım, neden yanlış] çiftleri. */
export function ex(example: string, labels: string[] | undefined, step: number, ...distractors: Pair[]): AuthoredExample {
  return {
    example,
    ...(labels ? { labels } : {}),
    steps: [{ step, distractors: distractors.map(([text, why]) => ({ text, why })) }],
  };
}
