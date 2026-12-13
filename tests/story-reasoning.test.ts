import { expect, it } from "vitest";
import { academyEpisodes } from "../src/learning/academyEpisodes";
import { reasoningFor } from "../src/pages/academy/storyReasoning";

it("Her görevde şık sırası değişse bile gerekçe aynı seçeneğe bağlı kalır", () => {
  expect(academyEpisodes).toHaveLength(535);
  for (const ep of academyEpisodes) {
    const answers = ep.challenge.answers;
    expect(
      answers.filter((x) => x.correct),
      ep.id,
    ).toHaveLength(1);
    for (const options of [answers, [...answers].reverse()]) {
      const { hint, choices, branches, rule } = reasoningFor(ep, options);
      expect(choices).toEqual(options.map((x) => x.label));
      expect(rule).toBe(ep.method);
      expect(branches.map((b) => b.label).sort()).toEqual([...choices].sort());
      expect(branches.at(-1)?.label).toBe(
        answers.find((x) => x.correct)!.label,
      );
      for (const branch of branches) {
        const answer = answers.find((x) => x.label === branch.label)!;
        expect(branch.feedback).toBe(answer.feedback);
        expect(branch.verdict).toBe(
          answer.correct ? "Koşula uyuyor" : "Bu seçenek elenir",
        );
        expect(hint).not.toContain(answer.feedback);
      }
    }
  }
});
