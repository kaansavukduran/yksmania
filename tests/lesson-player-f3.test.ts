import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { lessonGuides, studyGuide } from "../src/learning/guides";
import { recallChecksFor } from "../src/learning/recallChecks";
import {
  buildScenes,
  exampleMode,
  exampleSteps,
  figurePrompt,
  laterStepReason,
  ratingCounts,
  recallCards,
  stepCandidates,
  stepText,
  weakCards,
} from "../src/learning/player/adapters";
import { DEFAULT_GUIDE_MODE, parseGuideMode, readGuideMode } from "../src/learning/player/mode";
import { RetrievalCard } from "../src/learning/player/Retrieval";
import type { LessonGuide, WorkedExample } from "../src/learning/guides/types";

const step = (explanation: string, expression?: string) => ({ label: "Adım", explanation, expression });
const example = (title: string, ...steps: ReturnType<typeof step>[]): WorkedExample => ({
  title,
  prompt: `${title} sorusu`,
  strategy: "Başla.",
  steps,
  answer: "Cevap.",
  check: "Kontrol.",
  pitfall: "Tuzak.",
});

describe("lesson player mode preference", () => {
  it("keeps an explicit choice, uses the player when nothing was chosen and falls back to the full view without storage", () => {
    expect(DEFAULT_GUIDE_MODE).toBe("page");
    expect(parseGuideMode("all")).toBe("all");
    expect(parseGuideMode("page")).toBe("page");
    expect(parseGuideMode(null)).toBe("page");
    expect(parseGuideMode("garbage")).toBe("page");
    // Node has no localStorage: server rendering keeps the earlier full view.
    expect(readGuideMode()).toBe("all");
  });
});

describe("scene adapter", () => {
  it("keeps the saved page layout for every guide: sections, then examples, then recall", () => {
    for (const id of lessonGuides.keys()) {
      const guide = studyGuide(id)!;
      const checks = recallChecksFor(id);
      const scenes = buildScenes(guide, checks);
      expect(scenes, id).toHaveLength(guide.sections.length + 2);
      scenes.forEach((scene, i) => expect(scene.index, id).toBe(i));
      expect(scenes.at(-2)?.kind).toBe("examples");
      expect(scenes.at(-1)?.kind).toBe("recall");
      const placed = scenes.reduce((n, scene) => n + (scene.kind === "section" ? scene.checks : 0), 0);
      expect(placed, id).toBe(checks.filter((check) => check.after < guide.sections.length).length);
    }
  });

  it("plays the first example in full, fades the middle ones and asks for an answer before the last", () => {
    expect([0, 1, 2, 3].map((i) => exampleMode(i, 4))).toEqual(["reveal", "choose", "choose", "commit"]);
    expect([0, 1].map((i) => exampleMode(i, 2))).toEqual(["reveal", "choose"]);
    expect(exampleMode(0, 1)).toBe("reveal");
  });
});

describe("faded practice candidates", () => {
  const examples = [
    example("Birinci", step("a=3t", "3t"), step("8t=64", "t=8"), step("A=24")),
    example("İkinci", step("x+y=10"), step("x=4"), step("y=6")),
    example("Üçüncü", step("Aynı metin"), step("Aynı metin"), step("Son")),
  ];

  it("always contains the true step exactly once and only real steps of the same lesson", () => {
    for (const id of lessonGuides.keys()) {
      const guide = studyGuide(id)!;
      const pool = new Set(guide.examples.flatMap((ex) => ex.steps.map(stepText)));
      guide.examples.forEach((ex, e) =>
        ex.steps.forEach((s, k) => {
          const choices = stepCandidates(guide.examples, e, k);
          if (!choices.length) return;
          const truth = stepText(s);
          expect(choices.filter((c) => c.correct), `${id} ${e}/${k}`).toHaveLength(1);
          expect(choices.filter((c) => c.text === truth), `${id} ${e}/${k}`).toHaveLength(1);
          expect(new Set(choices.map((c) => c.text)).size).toBe(choices.length);
          for (const c of choices) expect(pool.has(c.text), `${id}: ${c.text}`).toBe(true);
          for (const c of choices.filter((c) => !c.correct)) expect(c.reason).toBeTruthy();
        }),
      );
    }
  });

  it("is deterministic and prefers the later step of the same solution, then the nearest example", () => {
    const first = stepCandidates(examples, 0, 1);
    expect(stepCandidates(examples, 0, 1)).toEqual(first);
    expect(first.map((c) => c.text)).toEqual(["8t=64 · t=8", "A=24", "x=4"]);
    expect(first[1].reason).toBe(laterStepReason);
    expect(first[2].reason).toContain("İkinci");
  });

  it("never offers a candidate with the same text as the true step", () => {
    const choices = stepCandidates(examples, 2, 1);
    expect(choices.filter((c) => c.text === "Aynı metin")).toHaveLength(1);
    expect(choices[0].correct).toBe(true);
  });

  it("leaves the first step open and turns later steps into choices", () => {
    const steps = exampleSteps(examples, 1, "choose");
    expect(steps[0].choices).toBeUndefined();
    expect(steps[1].choices?.some((c) => c.correct && c.text === "x=4")).toBe(true);
    expect(exampleSteps(examples, 0, "reveal").every((s) => !s.choices)).toBe(true);
  });

  it("falls back to a plain reveal when no honest distractor exists", () => {
    const lonely = [example("Tek", step("Aynı"), step("Aynı"))];
    expect(stepCandidates(lonely, 0, 1)).toEqual([]);
    expect(exampleSteps(lonely, 0, "choose")[1].choices).toBeUndefined();
  });
});

describe("recall round", () => {
  const guide = {
    id: "deneme",
    minutes: 10,
    objectives: [],
    sections: [{ title: "Bir", paragraphs: ["p"] }, { title: "İki", paragraphs: ["p"] }],
    examples: [],
    recall: [
      { prompt: "Soru 1", answer: "Cevap 1" },
      { prompt: "Soru 2", answer: "Cevap 2", group: "Grup" },
    ],
    source: "",
  } satisfies LessonGuide;
  const checks = [{ after: 0, prompt: "Ara", answer: "Ara cevap" }];
  const { mid, end } = recallCards(guide, checks);
  const all = [...mid, ...end];

  it("re-asks only cards rated unsure or forgot, once each, in reading order", () => {
    expect(weakCards(all, {})).toEqual([]);
    const ratings = { [end[1].key]: "forgot", [mid[0].key]: "unsure", [end[0].key]: "knew" } as const;
    expect(weakCards(all, ratings).map((c) => c.key)).toEqual([mid[0].key, end[1].key]);
    expect(weakCards([...all, ...all], ratings)).toHaveLength(2);
    expect(ratingCounts(ratings, all.map((c) => c.key))).toEqual({ knew: 1, unsure: 1, forgot: 1 });
  });

  it("keeps card keys stable and distinct between mid-lesson checks and end recall", () => {
    expect(new Set(all.map((c) => c.key)).size).toBe(all.length);
    expect(recallCards(guide, checks).mid[0].key).toBe(mid[0].key);
    expect(end[1].group).toBe("Grup");
  });

  it("asks for a commitment before the answer can be read", () => {
    const html = renderToStaticMarkup(createElement(RetrievalCard, { card: mid[0] }));
    expect(html).toContain("Hazırım, kartı çevir");
    expect(html).toContain("Kısa cevabın");
    // The back face is in the card but hidden from the accessibility tree.
    expect(html).toMatch(/ix-flip-back" aria-hidden="true"/);
  });
});

describe("figure prediction line", () => {
  it("only speaks for sliders and step builds and never states the outcome", () => {
    expect(figurePrompt(undefined)).toBeNull();
    expect(figurePrompt({})).toBeNull();
    expect(figurePrompt({ steps: ["Tek"] })).toBeNull();
    const slider = figurePrompt({ param: { label: "Yarıçap", min: 1, max: 5, step: 1, init: 1 } });
    expect(slider).toContain("Yarıçap");
    expect(slider).toContain("tahmin et");
    expect(figurePrompt({ steps: ["a", "b", "c"] })).toContain("3 adımda");
  });
});
