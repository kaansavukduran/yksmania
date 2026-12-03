import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { fibrousRootSection, rootCapSection, taprootSection } from "../src/learning/rootTypeEvidence";
import { rootTypeQuestionFigures, rootTypeQuestionId } from "../src/learning/rootTypeQuestion";
import { sectionImageFigures } from "../src/learning/sectionFigures/registry";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals, savedSourceVisuals, sourceVisualRevisions } from "../src/learning/sourceVisualRevisions";

const lesson = "bitki-kok-anatomisi";

it("shows the two observed root systems and the root tip in both readings", () => {
  for (const [title, filename, licence] of [
    [taprootSection, "carrot-taproot-cc-by-sa.webp", "CC BY-SA 4.0"],
    [fibrousRootSection, "onion-fibrous-roots-cc-by-sa.webp", "CC BY-SA 3.0"],
  ]) {
    const image = readFileSync(new URL(`../src/assets/${filename}`, import.meta.url));
    const photo = sectionImageFigures.get(lesson)?.get(title);
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(image).digest("hex"));
    expect(photo?.licence?.label).toBe(licence);
  }
  for (const reader of [studyGuide(lesson), studyCheatSheet("detail-346")]) {
    for (const title of [taprootSection, fibrousRootSection, rootCapSection]) {
      expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
  }
});

it("attaches drawings only to the accepted question and help revision", () => {
  const raw = lessonById(lesson)!.questions[1];
  expect(raw.id).toBe(rootTypeQuestionId);
  expect(raw.answer).toBe(1);
  const view = practiceQuestionView({ id: raw.id, prompt: raw.prompt.tr, options: raw.options.map(option => option.tr),
    answer: raw.answer, hint: raw.hint.tr, explanation: raw.explanation.tr, guidance: raw.guidance });
  const guidance = resolvedGuidance(view)!;
  const question = { ...view, guidance };
  const visuals = sourceQuestionPresentation(question)!;
  expect(visuals.figure).toEqual(rootTypeQuestionFigures.figure);
  expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(raw.id), visuals)).toEqual([]);
  expect(sourceQuestionPresentation({ ...question, answer: 0 })).toBeUndefined();
  expect(sourceQuestionPresentation({ ...question, guidance: { ...guidance, steps: [...guidance.steps].reverse() } })?.stepFigures).toBeUndefined();
  expect(savedSourceVisuals(question, visuals, {}).figuresUnavailable).toBe(true);
  const current = savedSourceVisuals(question, visuals, sourceVisualRevisions(question, visuals));
  expect(current.stem).toEqual(rootTypeQuestionFigures.figure);
  expect(current.steps).toEqual(rootTypeQuestionFigures.stepFigures);
});
