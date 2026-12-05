import { expect, test } from "vitest";
import { lessons } from "../src/domain/content";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { banyaBashiPhoto, banyaBashiTitle, rumeliContinuityFigures, rumeliContinuityQuestion, rumeliContinuityTitle } from "../src/learning/rumeliSettlementContinuity";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals, savedSourceVisuals, sourceVisualRevisions } from "../src/learning/sourceVisualRevisions";

test("attaches the same dated photo to both readers and the current source question", () => {
  const lesson = lessons.find(({ id }) => id === "osmanli-kurulus-siyaseti")!;
  const raw = lesson.questions.find(({ id }) => id === rumeliContinuityQuestion.id)!;
  const card = practiceQuestionView({
    id: raw.id, prompt: raw.prompt.tr, options: raw.options.map(({ tr }) => tr),
    answer: raw.answer, hint: raw.hint.tr, explanation: raw.explanation.tr, guidance: raw.guidance,
  });
  expect(card.options[card.answer]).toContain("katkı sağlamış olabilir");
  const source = sourceQuestionPresentation(card)!;
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(raw.id), source)).toEqual([]);
  expect(source.figure).toEqual(rumeliContinuityFigures.figure);
  expect(rumeliContinuityFigures.figure.figures[0].assetSHA256).toBe(banyaBashiPhoto.assetSHA256);
  const [archivalImage, records] = rumeliContinuityFigures.figure.figures;
  const withImage = (image: typeof archivalImage) => ({
    ...source,
    figure: { ...rumeliContinuityFigures.figure, figures: [image, records] as const },
  });
  const saved = sourceVisualRevisions(card, source);
  expect(saved.visibleFigureRevision).toMatch(/^[a-f0-9]{14}$/);
  expect(sourceVisualRevisions(card, withImage({ ...archivalImage, src: "/different/base/archive.jpg" }))).toEqual(saved);
  const changed = withImage({ ...archivalImage, assetSHA256: "a".repeat(64) });
  expect(savedSourceVisuals(card, changed, saved).figuresUnavailable).toBe(true);
  const unchecked = withImage({ ...archivalImage, assetSHA256: "" });
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(raw.id), unchecked)).toEqual(["soru kökü"]);
  expect(sourceVisualRevisions(card, unchecked)).toEqual({});
  expect(rumeliContinuityFigures.stepFigures[2].rows).toEqual([
    ["Fetret", "1402–1413"], ["Caminin yapımı", "1566–1567"], ["Arşiv fotoğrafı", "19. yüzyılın sonları"],
  ]);
  expect(sourceQuestionPresentation({ ...card, answer: 0 })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...card, hint: "Değişmiş ipucu" })?.stepFigures).toBeUndefined();
  const guide = studyGuide(lesson.id)!;
  const sheet = studyCheatSheet("detail-233")!;
  for (const reader of [guide, sheet]) {
    expect(reader.sections.find(({ title }) => title === banyaBashiTitle)?.figureTitle).toBe(banyaBashiTitle);
    expect(reader.sections.find(({ title }) => title === rumeliContinuityTitle)?.table?.rowHeaders).toBe(true);
  }
});
