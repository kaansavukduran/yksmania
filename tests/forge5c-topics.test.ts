import { describe, expect, it } from "vitest";
import { lessons, subjects } from "../src/domain/content";
import { initialState } from "../src/domain/model";
import { questionContentIssues } from "../src/domain/questionContent";
import { questionGuidanceSchema } from "../src/domain/questionHelpModel";
import { validateState } from "../src/domain/storage";
import { completionDates, lessonTopic, studyPlan, studyTopics, topicLessons } from "../src/domain/studyPlan";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { forge5cGuides, forge5cIds, forge5cLessons, supplementalTopicsF5c } from "../src/learning/forge5cTopics";
import { lessonGuides } from "../src/learning/guides";
import { helpPanels } from "../src/learning/questionHelp";
import { sectionFigureGuideIds } from "../src/learning/sectionFigures/figureGuideIds";
import { forge5cFigures } from "../src/learning/sectionFigures/forge5cFigures";
import { sectionFigures } from "../src/learning/sectionFigures/registry";
import type { Question } from "../src/domain/model";

/*
 * Forge F5c: AYT Geometri katı cisimler (iki konu) ve AYT Matematik türev
 * uygulamaları. Konular planın sonuna eklenir, eski kayıt geçerli kalır ve
 * yeni konular mevcut kullanıcıda başlanmamış görünür.
 */
const bank = forge5cLessons.flatMap((l) => l.questions);
const len = (s: string) => [...s].length;
const strictlyLongest = (q: Question) =>
  q.options.every((o, i) => i === q.answer || len(o.tr) < len(q.options[q.answer].tr));

describe("Forge F5c konuları", () => {
  it("üç konu planın sonunda, doğru derslerde ve tek derse bağlı", () => {
    expect(studyTopics.slice(510, 513).map((t) => t.id)).toEqual(supplementalTopicsF5c.map((t) => t.id));
    expect(studyTopics.slice(510, 513).map((t) => t.order)).toEqual([511, 512, 513]);
    expect(supplementalTopicsF5c.map((t) => t.subjectId)).toEqual(["ayt-geometri", "ayt-geometri", "ayt-matematik"]);
    for (const id of forge5cIds) {
      expect(lessonTopic[id]).toBe(`topic-${id}`);
      expect(topicLessons(`topic-${id}`).map((l) => l.id)).toEqual([id]);
    }
    const geo = subjects.find((s) => s.id === "ayt-geometri")!;
    expect(studyTopics.filter((t) => t.subjectId === geo.id)).toHaveLength(6);
    expect(studyTopics.filter((t) => t.subjectId === "ayt-matematik")).toHaveLength(18);
  });

  it("ders, rehber, Kopya Kağıdı ve bölüm figürleri eksiksiz", () => {
    for (const id of forge5cIds) {
      const lesson = lessons.find((l) => l.id === id)!;
      const guide = lessonGuides.get(id)!;
      expect(guide.sections.length).toBeGreaterThanOrEqual(10);
      expect(guide.examples.length).toBeGreaterThanOrEqual(3);
      expect(guide.recall.length).toBeGreaterThanOrEqual(4);
      expect(lesson.body.length).toBe(guide.sections.length);
      const sheet = studyCheatSheet(`topic-${id}`)!;
      expect(sheet.lessonId).toBe(id);
      expect(sheet.sections.length).toBeGreaterThanOrEqual(4);
      expect(sheet.cautions.length).toBeGreaterThanOrEqual(3);
      expect(sectionFigureGuideIds.has(id)).toBe(true);
      const titles = new Set(guide.sections.map((s) => s.title));
      const figures = Object.entries(forge5cFigures[id]);
      expect(figures.length).toBeGreaterThanOrEqual(7);
      for (const [title, figure] of figures) {
        expect(titles.has(title), title).toBe(true);
        expect(sectionFigures[id][title]).toBe(figure);
        const frame = figure.draw(figure.param?.init ?? 0, 0, -1);
        expect(frame.els.length).toBeGreaterThan(0);
        for (let step = 0; step < (figure.steps?.length ?? 1); step++) {
          const els = figure.draw(figure.param?.init ?? 0, step, -1).els;
          expect(JSON.stringify(els)).not.toMatch(/NaN|Infinity/);
        }
      }
      expect(figures.filter(([, f]) => f.param || f.steps).length).toBeGreaterThanOrEqual(4);
      const sheetFigures = sheet.sections.map((s) => s.figureTitle).filter(Boolean) as string[];
      expect(sheetFigures.length).toBeGreaterThanOrEqual(4);
      const stepFigures = guide.examples.flatMap((e) => e.steps.map((s) => s.figureTitle)).filter(Boolean) as string[];
      expect(stepFigures).toHaveLength(guide.examples.length);
      for (const title of [...sheetFigures, ...stepFigures]) expect(forge5cFigures[id][title], title).toBeDefined();
    }
  });

  it("her konuda en az 12 tam rehberli, beş seçenekli soru", () => {
    for (const lesson of forge5cLessons) {
      expect(lesson.questions.length).toBeGreaterThanOrEqual(12);
      lesson.questions.forEach((q, i) => expect(q.id).toBe(`f5c-${lesson.id}-${i + 1}`));
    }
    expect(new Set(bank.map((q) => q.id)).size).toBe(bank.length);
    for (const q of bank) {
      expect(q.options).toHaveLength(5);
      expect(new Set(q.options.map((o) => o.tr)).size).toBe(5);
      const g = questionGuidanceSchema.parse(q.guidance);
      expect(g.optionReasons).toHaveLength(5);
      expect(g.optionReasons[q.answer].startsWith("Doğru:"), q.id).toBe(true);
      expect(g.optionReasons.filter((r) => r.startsWith("Doğru:"))).toHaveLength(1);
      expect(g.steps.length).toBeGreaterThanOrEqual(1);
      expect(q.hint.tr.trim()).not.toBe("");
      const view = { id: q.id, prompt: q.prompt.tr, passage: q.passage?.tr, options: q.options.map((o) => o.tr), answer: q.answer, explanation: q.explanation.tr, hint: q.hint.tr, guidance: q.guidance };
      expect(helpPanels(view).length).toBeGreaterThanOrEqual(5);
      expect(questionContentIssues(q), q.id).toEqual([]);
    }
  });

  it("cevap harfleri her konuda dengeli, doğru seçenek en fazla %20 en uzun", () => {
    for (const lesson of forge5cLessons) {
      const counts = [0, 1, 2, 3, 4].map((i) => lesson.questions.filter((q) => q.answer === i).length);
      expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(1);
    }
    expect(bank.filter(strictlyLongest).length / bank.length).toBeLessThanOrEqual(0.2);
  });

  it("dingbat glif ve kopya ÖSYM işareti yok", () => {
    const text = JSON.stringify([forge5cLessons, forge5cGuides, Object.keys(forge5cFigures).map((id) => Object.values(forge5cFigures[id]).map((f) => [f.caption, f.alt]))]);
    expect(text).not.toMatch(/[✀-➿]/);
    for (const l of forge5cLessons) expect(l.source.tr).toMatch(/özgündür; resmî ÖSYM sorusu değildir/);
  });

  it("eski kayıt geçerli kalır ve yeni konular başlanmamış görünür", () => {
    const old = initialState();
    old.topicProgress = { "detail-404": { theory: "2026-11-20" }, "topic-tyt-geo-silindir-koni-kure-040": { theory: "2026-11-21", questions: "2026-11-22" } };
    const restored = validateState(JSON.parse(JSON.stringify(old)));
    expect(restored.topicProgress).toEqual(old.topicProgress);
    const done = completionDates(restored, "theory");
    for (const t of supplementalTopicsF5c) expect(done.has(t.id)).toBe(false);
    const plan = studyPlan(restored, "theory", "2026-12-06");
    expect(plan.total).toBe(514);
    expect(plan.done).toBe(2);
    expect(plan.scheduled.slice(-4, -1).map((s) => s.topic.id)).toEqual(supplementalTopicsF5c.map((t) => t.id));
  });
});
