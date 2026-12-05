import { expect, test } from "vitest";
import { lessons } from "../src/domain/content";
import { forge012PhysicsLessons } from "../src/learning/forge012Physics";
import { doubleMirrorReturnFigures, doubleMirrorReturnQuestion } from "../src/learning/doubleMirrorReturnQuestion";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals } from "../src/learning/sourceVisualRevisions";

test("keeps the existing questions and binds only the matching new stem and help", () => {
  const original = forge012PhysicsLessons.find(({ id }) => id === "duzlem-ayna")!;
  const lesson = lessons.find(({ id }) => id === original.id)!;
  expect(lesson.questions.slice(0, -1)).toEqual(original.questions);
  const raw = lesson.questions.at(-1)!;
  expect(raw).toEqual(doubleMirrorReturnQuestion);
  const question = practiceQuestionView({
    id: raw.id, prompt: raw.prompt.tr, options: raw.options.map(option => option.tr),
    answer: raw.answer, hint: raw.hint.tr, explanation: raw.explanation.tr, guidance: raw.guidance,
  });
  const shown = sourceQuestionPresentation(question)!;
  expect(lesson.questions).toHaveLength(original.questions.length + 1);
  expect(shown.source).toMatchObject({ shortLabel: "Özgün öğretim soruları", pageLabel: "Fiziksel 37. sayfa, basılı 35, 7. soru" });
  expect(shown.source.publicUrl).toMatch(/dokuman\.osym\.gov\.tr\/.*#page=37$/);
  expect(shown.figure).toEqual(doubleMirrorReturnFigures.figure);
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(question.id), shown)).toEqual([]);
  expect(sourceQuestionPresentation({ ...question, answer: 0 })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...question, hint: "Önceki ipucu" })?.stepFigures).toBeUndefined();
});

test("draws an exactly perpendicular second mirror and reverses both arrows", () => {
  const { figure, hintFigure, stepFigures: [first, second, returning] } = doubleMirrorReturnFigures;
  const [p, q] = figure.points.map(point => point.at);
  const [normalX, normalY] = [q[0] - p[0], q[1] - p[1]];
  const mirror = second.segments[5];
  const [surfaceX, surfaceY] = [mirror.to[0] - mirror.from[0], mirror.to[1] - mirror.from[1]];
  expect(normalX * surfaceX + normalY * surfaceY).toBeCloseTo(0, 9);
  const surfaceAngle = Math.abs(Math.atan2(surfaceY, surfaceX) * 180 / Math.PI);
  expect(surfaceAngle).toBeCloseTo(58, 10);
  expect(doubleMirrorReturnQuestion.options[doubleMirrorReturnQuestion.answer].tr).toBe("58°");
  expect(figure.labels.some(({ text }) => text === "58°")).toBe(false);
  expect(hintFigure.labels.some(({ text }) => text === "58°")).toBe(false);
  expect(first.arcs[0].degrees).toBe(32);
  const firstRay = figure.segments[1];
  expect(returning.segments[1]).toMatchObject({ from: firstRay.to, to: firstRay.from });
  expect(returning.segments[5]).toMatchObject({ from: q, to: p });
});
