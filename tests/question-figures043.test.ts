import { expect, it } from "vitest";
import { lineAnglesPractice042 } from "../src/learning/geometryConditions042Practice";
import { sourceQuestionPresentation } from "../src/learning/sourceExercises024";
import { lessonById } from "../src/domain/content";
import { resolvedGuidance } from "../src/learning/questionHelp";
import { geometryFiguresAyt } from "../src/learning/sectionFigures/geometryFiguresAyt";

const q = lineAnglesPractice042[2];
const question = {
  id: q.id,
  prompt: q.prompt.tr,
  options: q.options.map((option) => option.tr),
  answer: q.answer,
  hint: q.hint.tr,
  explanation: q.explanation.tr,
  guidance: q.guidance!,
};

it("draws the two right legs to scale and leaves the result to the matching last step", () => {
  const q = lessonById("tyt-geo-dik-ucgen-031")!.questions[0];
  const input = {
    id: q.id,
    prompt: q.prompt.tr,
    options: q.options.map((option) => option.tr),
    answer: q.answer,
    hint: q.hint.tr,
    explanation: q.explanation.tr,
    guidance: q.guidance,
  };
  expect(input.options[input.answer]).toBe(String(Math.hypot(7, 24)));
  const view = sourceQuestionPresentation(input);
  const figure = view?.figure;
  if (figure?.kind !== "geometry") throw new Error("Expected a right triangle");
  const [ab, ac, bc] = figure.segments!;
  expect(Math.hypot(ab.from[0] - ab.to[0], ab.from[1] - ab.to[1])).toBe(7 * 6);
  expect(Math.hypot(ac.from[0] - ac.to[0], ac.from[1] - ac.to[1])).toBe(24 * 6);
  expect(Math.hypot(bc.from[0] - bc.to[0], bc.from[1] - bc.to[1])).toBe(25 * 6);
  expect([figure.alt, view?.hintFigure?.alt].join(" ")).not.toMatch(/25|625/);
  expect(view?.stepFigures?.map((step) => step.kind)).toEqual(["math", "math", "math"]);
  expect(view?.stepFigures?.[2].alt).toContain("Sonuç 25 santimetre");
  expect(sourceQuestionPresentation({ ...input, prompt: input.prompt.replace("7 cm", "8 cm") })).toBeUndefined();
  const oldHelp = sourceQuestionPresentation({ ...input, explanation: "Eski çözüm" });
  expect(oldHelp?.figure).toBe(figure);
  expect(oldHelp?.hintFigure).toBeUndefined();
  expect(oldHelp?.stepFigures).toBeUndefined();
});

it("reflects all eleven positions in each diagonal and handles the two fixed points", () => {
  const model = geometryFiguresAyt["donusum-yansima-simetri"]["y=x ve y=−x aynalarını koordinatla denetle"];
  expect(model.steps).toEqual(["Ayna y = x", "Ayna y = −x"]);
  const format = (value: number) => String(value).replace(".", ",");
  for (const step of [0, 1]) {
    const sign = step === 0 ? 1 : -1;
    for (let x = -5; x <= 5; x++) {
      const qx = 5 * sign;
      const qy = x * sign;
      const hx = (qx + x) / 2;
      const hy = (qy + 5) / 2;
      const frame = model.draw(x, step);
      expect(frame.readout?.[0]).toBe(`P(${format(x)}; 5) → P′(${format(qx)}; ${format(qy)}) · H(${format(hx)}; ${format(hy)})`);
      expect(frame.readout?.[1]?.includes("Görüntü aynı nokta")).toBe(x === qx);
      expect(JSON.stringify(frame)).not.toMatch(/\bNaN\b|Infinity/);
    }
  }
});

it("keeps the figure on the exact stem, options and key revision", () => {
  const figure = sourceQuestionPresentation(question)?.figure;
  expect(figure?.kind).toBe("geometry");
  if (figure?.kind !== "geometry") throw new Error("Expected a source geometry drawing");
  const [horizontal, sloped] = figure.segments!;
  expect(horizontal.from[1]).toBeCloseTo(horizontal.to[1]);
  const angle = Math.atan2(sloped.to[1] - sloped.from[1], sloped.from[0] - sloped.to[0]);
  expect((angle * 180) / Math.PI).toBeCloseTo(64, 10);
  expect(figure.labels?.map((label) => label.text)).toEqual(["64°"]);
  expect(figure.alt).not.toMatch(/ters|116/);
  for (const change of [
    { prompt: question.prompt.replace("64°", "65°") },
    { options: [...question.options].reverse() },
    { answer: (question.answer + 1) % question.options.length },
    { passage: "Ek verilen" },
  ]) expect(sourceQuestionPresentation({ ...question, ...change })).toBeUndefined();
});

it("keeps measured answers off the hint and binds each drawing to the matching explanation revision", () => {
  const view = sourceQuestionPresentation(question)!;
  expect(view.hintFigure?.alt).not.toMatch(/116|ters/);
  expect(view.stepFigures?.map((figure) => figure.title)).toEqual([
    "Komşu açıyı hesapla", "Sonraki doğrusal çifti bul", "Ters açıyı hesapla",
  ]);
  expect(view.stepFigures?.[0].alt).toContain(`${180 - 64}°`);
  expect(view.stepFigures?.[2].alt).toContain(`ters bölgeler ${180 - (180 - 64)}°`);
  for (const change of [
    { explanation: question.explanation + " " },
    { hint: question.hint + " " },
    { guidance: { ...question.guidance, steps: [...question.guidance.steps].reverse() } },
  ]) {
    const old = sourceQuestionPresentation({ ...question, ...change });
    expect(old?.figure).toEqual(view.figure);
    expect(old?.hintFigure).toBeUndefined();
    expect(old?.stepFigures).toBeUndefined();
  }
});

it("draws opposite force vectors in proportion and leaves the result to the worked steps", () => {
  const n1 = lessonById("newton")!.questions[0];
  const input = {
    id: n1.id,
    prompt: n1.prompt.tr,
    options: n1.options.map((option) => option.tr),
    answer: n1.answer,
    hint: n1.hint.tr,
    explanation: n1.explanation.tr,
  };
  const raw = sourceQuestionPresentation(input)!;
  expect(raw.hintFigure).toBeUndefined();
  const figure = raw.figure;
  if (figure?.kind !== "geometry") throw new Error("Expected force vectors");
  const [, , , , left, , , right] = figure.segments!;
  expect(left.to[0] - left.from[0]).toBe(-32);
  expect(right.to[0] - right.from[0]).toBe(80);
  expect(figure.labels?.map((label) => label.text)).toEqual(["2 kg", "4 N", "10 N"]);
  const view = sourceQuestionPresentation({ ...input, guidance: resolvedGuidance(input) })!;
  expect(view.hintFigure?.alt).not.toMatch(/6 N|3 m/);
  expect(view.stepFigures?.[0].alt).toContain(`+${10 - 4} N`);
  expect(view.stepFigures?.[1].alt).toContain(`saniye karede ${(10 - 4) / 2} metre ve sağa`);
});

it("retains force–acceleration values, units and revision across question and help", () => {
  const q = lessonById("newton")!.questions.find((item) => item.id === "newton-kuvvet-ivme-grafik")!;
  const input = {
    id: q.id,
    prompt: q.prompt.tr,
    options: q.options.map((option) => option.tr),
    answer: q.answer,
    hint: q.hint.tr,
    explanation: q.explanation.tr,
    guidance: q.guidance,
  };
  const view = sourceQuestionPresentation(input)!;
  expect(view.source.pageLabel).toBe("Fiziksel 42. sayfa, basılı 40. sayfa");
  expect(view.hintFigure).toMatchObject({ kind: "table", rows: [["P", "2", "6"], ["Q", "4", "12"]] });
  expect(view.figure?.alt).toContain("düşey eksen net kuvvet (N)");
  expect(view.figure?.alt).not.toContain("kilogram");
  expect(view.hintFigure?.alt).not.toContain("kilogram");
  expect(view.stepFigures?.[0]?.alt).toContain("yatay fark 2 m/s², düşey fark 6 N");
  expect(view.stepFigures?.[1]?.alt).toContain("Sonuç 3 kilogram.");
  expect(input.options[input.answer]).toBe(`${(12 - 6) / (4 - 2)} kg`);
  expect(sourceQuestionPresentation({ ...input, answer: 2 })).toBeUndefined();
  const oldHelp = sourceQuestionPresentation({ ...input, explanation: "Eski açıklama." });
  expect(oldHelp?.figure).toBe(view.figure);
  expect(oldHelp?.hintFigure).toBeUndefined();
  expect(oldHelp?.stepFigures).toBeUndefined();
});

it("draws both signed inputs and reveals the altitude only with the matching solution", () => {
  const q = lessonById("dunya-sekli-hareket")!.questions[0];
  const input = {
    id: q.id,
    prompt: q.prompt.tr,
    options: q.options.map((option) => option.tr),
    answer: q.answer,
    hint: q.hint.tr,
    explanation: q.explanation.tr,
  };
  expect(q.id).toBe("f020-geo-dunya-sekli-hareket-1");
  expect(input.options[input.answer]).toBe("31,5°");
  const resolved = { ...input, guidance: resolvedGuidance(input) };
  const view = sourceQuestionPresentation(resolved)!;
  const { figure, hintFigure, stepFigures } = view;
  if (figure?.kind !== "geometry" || hintFigure?.kind !== "geometry") {
    throw new Error("Expected an equator and the meridian radii");
  }
  expect(figure.labels?.map(({ text }) => text)).toEqual([
    "0°", "+35°", "−23,5°",
  ]);
  const [, observer, subsolar] = figure.segments!;
  const angle = ({ from, to }: typeof observer) =>
    Math.atan2(from[1] - to[1], to[0] - from[0]) * 180 / Math.PI;
  expect(angle(observer)).toBeCloseTo(35, 10);
  expect(angle(subsolar)).toBeCloseTo(-23.5, 10);
  expect(hintFigure.arcs?.map(({ start, degrees }) => [start, degrees])).toEqual([
    [0, 35], [-23.5, 23.5],
  ]);
  expect(JSON.stringify([figure.alt, hintFigure.alt, figure.labels, hintFigure.labels])).not.toMatch(/58,5|31,5/);

  const [signedAngles, difference, horizon] = stepFigures!;
  expect(signedAngles.alt).not.toMatch(/58,5|31,5/);
  expect(difference.alt).toContain("58,5°");
  expect(difference.alt).not.toContain("31,5°");
  expect(horizon.alt).toContain("ufuktan yüksekliği 31,5°");
  if (horizon.kind !== "geometry") throw new Error("Expected the local horizon diagram");
  const [up, horizontal, sun] = horizon.segments!;
  expect(angle(up)).toBeCloseTo(90, 10);
  expect(angle(horizontal)).toBeCloseTo(0, 10);
  expect(angle(sun)).toBeCloseTo(31.5, 10);
  expect(view.source.shortLabel).toBe("Özgün öğretim soruları");
  expect(sourceQuestionPresentation({ ...resolved, prompt: resolved.prompt.replace("+35°", "+36°") })).toBeUndefined();
  const olderHelp = sourceQuestionPresentation({ ...resolved, explanation: "Arşivdeki açıklama" });
  expect(olderHelp?.figure).toBe(figure);
  expect(olderHelp?.hintFigure).toBeUndefined();
  expect(olderHelp?.stepFigures).toBeUndefined();
});
