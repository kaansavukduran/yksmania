import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { lessons, subjects } from "../src/domain/content";
import { academyEpisodes } from "../src/learning/academyEpisodes";
import { buildLiteIndex, sameJson } from "../src/domain/contentSplit/liteIndex";
import { liteEpisodes, liteLessons, upgradeEpisodes, upgradeLessons } from "../src/domain/contentSplit/liteContent";
import { liteAccesses, markUpgraded } from "../src/domain/contentSplit/lite";
import { learningImports } from "../scripts/vite-content-split.mjs";

/*
 * F7b · Hafif içerik dizini. Uygulama derlemesi açılışta ders gövdesi yerine
 * bu dizini yükler; kayıt doğrulaması (validateState) ve Bugün aynı kimlik,
 * cevap dizini ve şık sayısını görmelidir. Tam içerik gelince hafif nesneler
 * yerinde, tam nesnelerle birebir aynı olur.
 */
const index = buildLiteIndex({ subjects, lessons, episodes: academyEpisodes });
const roundTrip = JSON.parse(JSON.stringify(index)) as typeof index;

describe("F7b light content index", () => {
  it("keeps every id, answer, option count and light field of the full registry", () => {
    const lite = liteLessons(roundTrip);
    expect(lite.map((l) => l.id)).toEqual(lessons.map((l) => l.id));
    lite.forEach((lesson, i) => {
      const full = lessons[i];
      expect(Object.keys(lesson)).toEqual(Object.keys(full));
      for (const key of ["subjectId", "title", "minutes", "tags", "source"] as const)
        expect(lesson[key]).toEqual(full[key]);
      expect(lesson.questions.length).toBe(full.questions.length);
      lesson.questions.forEach((question, j) => {
        const fq = full.questions[j];
        expect(Object.keys(question)).toEqual(Object.keys(fq));
        expect([question.id, question.answer, question.options.length, question.skill]).toEqual([
          fq.id,
          fq.answer,
          fq.options.length,
          fq.skill,
        ]);
      });
    });
    expect(roundTrip.subjects).toEqual(subjects);
    const episodes = liteEpisodes(roundTrip);
    expect(episodes.map((e) => [e.id, e.lessonId, e.title, e.place, e.foundation])).toEqual(
      academyEpisodes.map((e) => [e.id, e.lessonId, e.title, e.place, e.foundation]),
    );
  });

  it("reports heavy reads before the full content and upgrades in place afterwards", () => {
    const lite = liteLessons(roundTrip);
    const episodes = liteEpisodes(roundTrip);
    const first = lite[0];
    const question = first.questions[0];
    expect(question.prompt.tr).toBe("");
    expect(liteAccesses()).toContain(`soru:${question.id}.prompt`);

    upgradeLessons(lite, roundTrip.subjects, { lessons, subjects });
    upgradeEpisodes(episodes, academyEpisodes);
    markUpgraded();

    expect(lite[0]).toBe(first);
    expect(first.questions[0]).toBe(question);
    lite.forEach((lesson, i) => {
      expect(lesson).toEqual(lessons[i]);
      expect(Object.keys(lesson)).toEqual(Object.keys(lessons[i]));
      lesson.questions.forEach((q, j) => expect(Object.keys(q)).toEqual(Object.keys(lessons[i].questions[j])));
    });
    episodes.forEach((episode, i) => {
      expect(episode).toEqual(academyEpisodes[i]);
      expect(Object.keys(episode)).toEqual(Object.keys(academyEpisodes[i]));
    });
  });

  it("study plan topic maps embedded at build time survive JSON unchanged", async () => {
    const imports = learningImports("src/domain/studyPlan.ts");
    expect(imports.size).toBeGreaterThan(50);
    for (const [file, names] of imports) {
      const module = (await import(/* @vite-ignore */ file)) as Record<string, unknown>;
      for (const name of names) {
        expect(name in module, `${file} → ${name}`).toBe(true);
        expect(sameJson(JSON.parse(JSON.stringify(module[name]) ?? "null"), module[name]), `${file} → ${name}`).toBe(
          true,
        );
      }
    }
  });

  it("light modules mirror the export surface of the modules they replace", () => {
    const exportsOf = (file: string) =>
      [...readFileSync(file, "utf8").matchAll(/^export (?:const|function|let) (\w+)/gm)].map((m) => m[1]).sort();
    const without = (names: string[], extra: string[]) => names.filter((n) => !extra.includes(n));
    expect(without(exportsOf("src/domain/contentSplit/contentLite.ts"), ["upgradeContent"])).toEqual(
      exportsOf("src/domain/content.ts"),
    );
    expect(without(exportsOf("src/domain/contentSplit/academyLite.ts"), ["upgradeAcademy"])).toEqual(
      exportsOf("src/learning/academyEpisodes.ts"),
    );
    expect(without(exportsOf("src/domain/contentSplit/questionHelpLite.ts"), ["bindQuestionHelp"])).toEqual(
      exportsOf("src/learning/questionHelp.ts"),
    );
  });
});
