import { expect, it } from "vitest";
import { localizedQuestionView } from "../src/domain/questionPresentation";
import { forge026HistoryLessons } from "../src/learning/forge026History";
import {
  ottomanCavalryQuestionFigures, ottomanCavalryQuestionId,
  ottomanSharedCluesQuestionFigures, ottomanSharedCluesQuestionId,
} from "../src/learning/ottomanCavalryQuestionFigures";
import { ottomanHierarchyQuestionFigures, ottomanHierarchyQuestionId } from "../src/learning/ottomanHierarchyQuestionFigures";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";

it("pins a cavalry comparison's question, hint and solution to their respective revisions", () => {
  const raw = forge026HistoryLessons.flatMap(({ questions }) => questions).find(({ id }) => id === ottomanCavalryQuestionId)!;
  const question = localizedQuestionView(raw);
  const snapshot = {
    id: question.id,
    passage: question.passage?.tr,
    prompt: question.prompt.tr,
    options: question.options.map(({ tr }) => tr),
    answer: question.answer,
    hint: question.hint.tr,
    explanation: question.explanation.tr,
    guidance: question.guidance,
  };
  const accepted = sourceQuestionPresentation(snapshot);
  expect(accepted).toMatchObject(ottomanCavalryQuestionFigures);
  expect(accepted?.source.shortLabel).toBe("Özgün öğretim soruları");
  expect(accepted?.source.publicUrl).toMatch(/#page=2$/);
  for (const older of [
    { ...snapshot, passage: undefined },
    { ...snapshot, options: [...snapshot.options].reverse() },
    { ...snapshot, answer: (snapshot.answer + 1) % snapshot.options.length },
  ]) expect(sourceQuestionPresentation(older)).toBeUndefined();

  const differentHint = sourceQuestionPresentation({ ...snapshot, hint: "Önce iki kaydı karşılaştır." });
  expect(differentHint?.figure).toBe(ottomanCavalryQuestionFigures.figure);
  expect(differentHint?.hintFigure).toBeUndefined();
  expect(differentHint?.stepFigures).toBeUndefined();
  expect(ottomanCavalryQuestionFigures.hintFigure.rows.flat().join(" ")).not.toMatch(/ulufe|dirlik|gelir/i);
});

it("allows the hierarchy only on the exact accepted question and keeps its answer key", () => {
  const raw = forge026HistoryLessons.flatMap(({ questions }) => questions).find(({ id }) => id === ottomanHierarchyQuestionId)!;
  const question = localizedQuestionView(raw);
  const snapshot = {
    id: question.id,
    passage: question.passage?.tr,
    prompt: question.prompt.tr,
    options: question.options.map(({ tr }) => tr),
    answer: question.answer,
    hint: question.hint.tr,
    explanation: question.explanation.tr,
    guidance: question.guidance,
  };
  expect(snapshot.options[snapshot.answer]).toBe("Yeniçeri kapıkulu içindeki bir birimdir; kapıkulunun bütününü tek başına karşılamaz.");
  expect(sourceQuestionPresentation(snapshot)).toMatchObject(ottomanHierarchyQuestionFigures);
  expect(sourceQuestionPresentation({ ...snapshot, prompt: "Yalnız piyade ocağını seç." })).toBeUndefined();
  const previousHelp = sourceQuestionPresentation({ ...snapshot, explanation: "Önce üst başlığı oku." });
  expect(previousHelp?.figure).toBe(ottomanHierarchyQuestionFigures.figure);
  expect(previousHelp?.hintFigure).toBeUndefined();
  expect(previousHelp?.stepFigures).toBeUndefined();
});

it("does not attach the missing-evidence solution to a different option revision", () => {
  const raw = forge026HistoryLessons.flatMap(({ questions }) => questions).find(({ id }) => id === ottomanSharedCluesQuestionId)!;
  const question = localizedQuestionView(raw);
  const snapshot = {
    id: question.id,
    passage: question.passage?.tr,
    prompt: question.prompt.tr,
    options: question.options.map(({ tr }) => tr),
    answer: question.answer,
    hint: question.hint.tr,
    explanation: question.explanation.tr,
    guidance: question.guidance,
  };
  expect(sourceQuestionPresentation(snapshot)).toMatchObject(ottomanSharedCluesQuestionFigures);
  expect(sourceQuestionPresentation({ ...snapshot, options: snapshot.options.map((text, i) => i === 0 ? "Yeni bir bilgi." : text) })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...snapshot, guidance: undefined })?.stepFigures).toBeUndefined();
});
