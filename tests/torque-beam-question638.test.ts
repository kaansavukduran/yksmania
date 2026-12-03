import { describe, expect, it } from "vitest";
import { lessonById } from "../src/domain/content";
import { torqueBeamQuestionFigures, torqueBeamQuestionSnapshot, torqueBeamSourceUrl } from "../src/learning/torqueBeamQuestion";
import { beamSpan, torqueBeamAt } from "../src/learning/torqueBeamModel";
import { practiceQuestionView } from "../src/learning/practiceQuestionView";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { requiredSourceVisuals } from "../src/learning/sourceVisualRequirements";
import { missingRequiredSourceVisuals, savedSourceVisuals, sourceVisualRevisions } from "../src/learning/sourceVisualRevisions";

describe("two-support beam", () => {
  it("models both equilibria at the middle, ends and in the existing question", () => {
    expect(torqueBeamAt(0)).toMatchObject({ reactionA: 80, reactionB: 20 });
    expect(torqueBeamAt(2)).toMatchObject({ reactionA: 50, reactionB: 50 });
    expect(torqueBeamAt(4)).toMatchObject({ reactionA: 20, reactionB: 80 });
    const example = torqueBeamAt(3);
    expect(example).toMatchObject({ reactionA: 35, reactionB: 65, weightMoment: 80, loadMoment: 180, clockwiseMoment: 260 });
    expect(beamSpan * example.reactionB).toBe(example.clockwiseMoment);
    expect(example.reactionA + example.reactionB).toBe(100);
  });

  it("keeps the original card and all three help revisions compatible", () => {
    const q = lessonById("tork-denge")!.questions[5];
    const view = practiceQuestionView({ id: q.id, prompt: q.prompt.tr, options: q.options.map(o => o.tr),
      answer: q.answer, hint: q.hint.tr, explanation: q.explanation.tr, guidance: q.guidance });
    expect(q.guidance).toBeUndefined();
    expect(view).toMatchObject(torqueBeamQuestionSnapshot);
    const guidance = resolvedGuidance(view)!;
    expect(guidance.steps).toHaveLength(3);
    const shown = { ...view, guidance };
    const figures = sourceQuestionPresentation(shown)!;
    expect(figures.source.publicUrl).toBe(torqueBeamSourceUrl);
    expect(missingRequiredSourceVisuals(requiredSourceVisuals.get(q.id), figures)).toEqual([]);
    expect(sourceQuestionPresentation({ ...shown, answer: 0 })).toBeUndefined();
    expect(sourceQuestionPresentation({ ...shown, guidance: { ...guidance, steps: [...guidance.steps].reverse() } })?.stepFigures).toBeUndefined();
    expect(savedSourceVisuals(shown, figures, {}).stem).toBeUndefined();
    expect(savedSourceVisuals(shown, figures, sourceVisualRevisions(shown, figures)).steps).toHaveLength(3);
  });

  it("discloses numerical reactions only in the solution figures", () => {
    const { figure, hintFigure, stepFigures } = torqueBeamQuestionFigures;
    for (const given of [figure, hintFigure]) expect(JSON.stringify(given)).not.toMatch(/(?:35|65) N/);
    expect(JSON.stringify(stepFigures[0])).toContain("180 N·m");
    expect(JSON.stringify(stepFigures[1])).toContain("65 N");
    expect(stepFigures[2]).toMatchObject({ kind: "geometry", caption: "35 N + 65 N = 40 N + 60 N." });
  });
});
