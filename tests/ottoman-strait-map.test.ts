import { expect, test } from "vitest";
import { lessons } from "../src/domain/content";
import { ottomanMapSites, ottomanStraitMapFigures, ottomanStraitMapQuestion } from "../src/learning/ottomanStraitMap";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals } from "../src/learning/sourceVisualRevisions";

test("derives the two map stages from the verified city dates and strait sides", () => {
  const { figure, hintFigure, stepFigures: [cities, fort] } = ottomanStraitMapFigures;
  expect(ottomanMapSites.map(({ name, year, side }) => [name, year, side])).toEqual([
    ["Bursa", 1326, "Anadolu"], ["İznik", 1331, "Anadolu"], ["İzmit", 1337, "Anadolu"], ["Çimpe", 1353, "Rumeli"],
  ]);
  expect(figure.points).toHaveLength(4);
  expect(figure.points?.some(({ emphasis }) => emphasis)).toBe(false);
  expect(hintFigure.points).toEqual(figure.points);
  expect(hintFigure.segments?.filter(({ emphasis }) => emphasis)).toHaveLength(5);
  expect(cities.points).toHaveLength(3);
  expect(cities.labels?.some(({ text }) => text.includes("Çimpe"))).toBe(false);
  expect(fort.points?.filter(({ emphasis }) => emphasis).map(({ at }) => at)).toEqual([figure.points?.at(-1)?.at]);
  const [bursa, iznik, izmit, cimpe] = figure.points!.map(({ at }) => at);
  expect(cimpe[0]).toBeLessThan(bursa[0]);
  expect(bursa[0]).toBeLessThan(iznik[0]);
  expect(iznik[1]).toBeGreaterThan(izmit[1]);
});

test("binds the history card to its exact revision without changing existing question IDs", () => {
  const lesson = lessons.find(({ id }) => id === "osmanli-kurulus-siyaseti")!;
  expect(lesson.questions.map(({ id }) => id)).toEqual([
    "otp-1", "otp-2", "otp-3", "otp-4", "otp-5", "osmanli-kurulus-iskan-yerlesme-kaniti", ottomanStraitMapQuestion.id,
    "osmanli-kurulus-uc-aktoru-kanitlari", "osmanli-kurulus-rumeli-kalicilik-kaniti",
  ]);
  const raw = lesson.questions.find(({ id }) => id === ottomanStraitMapQuestion.id)!;
  const question = practiceQuestionView({
    id: raw.id, prompt: raw.prompt.tr, options: raw.options.map(({ tr }) => tr),
    answer: raw.answer, hint: raw.hint.tr, explanation: raw.explanation.tr, guidance: raw.guidance,
  });
  const shown = sourceQuestionPresentation(question)!;
  expect(shown.source).toMatchObject({
    shortLabel: "Özgün öğretim soruları",
    pageLabel: "Fiziksel 16. sayfa, basılı 14, 3. soru",
    publicUrl: "https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=16",
  });
  expect(shown.figure).toEqual(ottomanStraitMapFigures.figure);
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(question.id), shown)).toEqual([]);
  expect(sourceQuestionPresentation({ ...question, prompt: "Eski soru" })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...question, hint: "Eski ipucu" })?.stepFigures).toBeUndefined();
});
