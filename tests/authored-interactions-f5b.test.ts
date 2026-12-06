import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { lessonGuides, studyGuide } from "../src/learning/guides";
import { lessons } from "../src/domain/content";
import { authoredLessons, authoredSources } from "../src/learning/authored/all";
import type { AuthoredLesson } from "../src/learning/authored/types";
import { authoredExample, authoredPrediction, buildScenes, exampleSteps, stepCandidates, stepText } from "../src/learning/player/adapters";
import { AuthoredSectionPrediction, SectionPrediction } from "../src/learning/player/Prediction";
import { FlipCard, Predict } from "../src/ui/interactive";
import { recallChecksFor } from "../src/learning/recallChecks";

/*
 * F5b yazılmış etkileşimler: anahtarlar rehberdeki bölüm ve örnek
 * başlıklarına birebir bağlıdır. Bir başlık değişirse ya da örnek kısalırsa
 * bu test bayat anahtarı adıyla düşürür.
 */
const norm = (text: string) => text.replace(/\s+/g, " ").trim().toLocaleLowerCase("tr");
const dingbat = /[✀-➿]/;
const subjectOf = new Map(lessons.map((lesson) => [lesson.id, lesson.subjectId]));

function texts(lesson: AuthoredLesson): string[] {
  return [
    ...(lesson.predictions ?? []).flatMap((p) => [p.question, ...p.options, ...p.why]),
    ...(lesson.examples ?? []).flatMap((e) => [...(e.labels ?? []), ...(e.steps ?? []).flatMap((s) => s.distractors.flatMap((d) => [d.text, d.why]))]),
  ];
}

describe("authored interaction keys", () => {
  it("each guide appears in one subject file and belongs to that subject", () => {
    const seen = new Map<string, string>();
    for (const [subject, set] of Object.entries(authoredSources)) {
      for (const id of Object.keys(set)) {
        expect(seen.get(id), `${id} iki dosyada`).toBeUndefined();
        seen.set(id, subject);
        expect(lessonGuides.has(id), `${id}: rehber yok`).toBe(true);
        expect(subjectOf.get(id), `${id}: ders ${subject} değil`).toBe(subject);
      }
    }
    expect(Object.keys(authoredLessons).length).toBe(seen.size);
  });

  for (const [id, lesson] of Object.entries(authoredLessons)) {
    it(`${id}: section and example keys are current and well formed`, () => {
      const guide = studyGuide(id)!;
      const sections = new Set(guide.sections.map((s) => s.title));
      const predicted = new Set<string>();
      for (const p of lesson.predictions ?? []) {
        expect(sections.has(p.section), `${id}: bayat bölüm “${p.section}”`).toBe(true);
        expect(predicted.has(p.section), `${id}: aynı bölüme iki tahmin`).toBe(false);
        predicted.add(p.section);
        expect(p.options.length, `${id}/${p.section}`).toBeGreaterThanOrEqual(2);
        expect(p.options.length, `${id}/${p.section}`).toBeLessThanOrEqual(4);
        expect(p.why, `${id}/${p.section}: her şıkka gerekçe`).toHaveLength(p.options.length);
        expect(Number.isInteger(p.answer) && p.answer >= 0 && p.answer < p.options.length, `${id}/${p.section}`).toBe(true);
        expect(new Set(p.options.map(norm)).size, `${id}/${p.section}: tekrar eden şık`).toBe(p.options.length);
      }
      const titled = new Set<string>();
      for (const e of lesson.examples ?? []) {
        const example = guide.examples.find((x) => x.title === e.example);
        expect(example, `${id}: bayat örnek “${e.example}”`).toBeTruthy();
        if (!example) continue;
        expect(titled.has(e.example), `${id}: örnek iki kez`).toBe(false);
        titled.add(e.example);
        if (e.labels) expect(e.labels, `${id}/${e.example}: ad sayısı`).toHaveLength(example.steps.length);
        const real = new Set(example.steps.map((s) => norm(stepText(s))));
        const steps = new Set<number>();
        for (const s of e.steps ?? []) {
          expect(steps.has(s.step), `${id}/${e.example}: aynı adım iki kez`).toBe(false);
          steps.add(s.step);
          expect(s.step >= 1 && s.step < example.steps.length, `${id}/${e.example}: adım ${s.step} yok`).toBe(true);
          expect(s.distractors.length, `${id}/${e.example}`).toBeGreaterThanOrEqual(1);
          expect(s.distractors.length, `${id}/${e.example}`).toBeLessThanOrEqual(2);
          for (const d of s.distractors) {
            expect(real.has(norm(d.text)), `${id}/${e.example}: çeldirici gerçek adımla aynı`).toBe(false);
            expect(d.why.trim().length, `${id}/${e.example}: gerekçe`).toBeGreaterThan(10);
          }
        }
      }
      for (const text of texts(lesson)) {
        expect(text.trim(), `${id}: boş metin`).not.toBe("");
        expect(dingbat.test(text), `${id}: süs simgesi “${text}”`).toBe(false);
      }
    });
  }
});

describe("player uses authored data and falls back without it", () => {
  const [id, lesson] = Object.entries(authoredLessons).find(([, l]) => l.examples?.some((e) => e.steps?.length)) ?? [];

  it("puts authored distractors first with their reasons, keeps the true step once", () => {
    if (!id || !lesson) return;
    const guide = studyGuide(id)!;
    const written = lesson.examples!.find((e) => e.steps?.length)!;
    const e = guide.examples.findIndex((x) => x.title === written.example);
    const target = written.steps![0];
    const choices = stepCandidates(guide.examples, e, target.step, 3, written);
    expect(choices[0]).toEqual({ text: stepText(guide.examples[e].steps[target.step]), correct: true });
    expect(choices.filter((c) => c.correct)).toHaveLength(1);
    expect(choices[1].reason).toBeTruthy();
    expect(choices.length).toBeGreaterThanOrEqual(2);
    expect(choices.length).toBeLessThanOrEqual(3);
    const steps = exampleSteps(guide.examples, e, "choose", written);
    expect(steps[target.step].choices?.map((c) => c.text)).toEqual(choices.map((c) => c.text));
    if (written.labels) expect(steps.map((s) => s.title)).toEqual(written.labels);
    // Without authored data the derived candidates stay exactly as before.
    expect(stepCandidates(guide.examples, e, target.step)).toEqual(stepCandidates(guide.examples, e, target.step, 3, undefined));
    expect(authoredExample(lesson, written.example)).toBe(written);
  });

  it("marks sections with an authored prediction in the scene list", () => {
    if (!id || !lesson?.predictions?.length) return;
    const guide = studyGuide(id)!;
    const scenes = buildScenes(guide, recallChecksFor(id), lesson);
    const p = lesson.predictions[0];
    const index = guide.sections.findIndex((s) => s.title === p.section);
    expect(scenes[index]).toMatchObject({ kind: "section", prediction: true });
    expect(authoredPrediction(lesson, p.section)).toBe(p);
    expect(buildScenes(guide, recallChecksFor(id))[index]).toMatchObject({ prediction: !!guide.sections[index].prediction });
  });

  it("ignores an authored record whose example title does not match", () => {
    const guide = studyGuide([...lessonGuides.keys()][0])!;
    const e = guide.examples.findIndex((x) => x.steps.length >= 2);
    if (e < 0) return;
    const stray = { example: "Başka örnek", labels: guide.examples[e].steps.map(() => "Ad"), steps: [{ step: 1, distractors: [{ text: "Yanlış", why: "Yanlış çünkü uymaz." }] }] };
    expect(exampleSteps(guide.examples, e, "choose", stray)).toEqual(exampleSteps(guide.examples, e, "choose"));
  });

  it("keeps the full view free of authored data: only the paged player reads it", () => {
    const source = readFileSync("src/learning/GuidedReading.tsx", "utf8");
    const paged = source.indexOf("if (paged) {");
    const fullView = source.indexOf("“Tümünü gör” shows every page at once");
    expect(paged).toBeGreaterThan(0);
    expect(fullView).toBeGreaterThan(paged);
    const uses = [...source.matchAll(/<AuthoredSectionPrediction|authored=\{authored\}|authoredPrediction\(authored/g)].map((m) => m.index!);
    expect(uses.length).toBeGreaterThanOrEqual(3);
    for (const at of uses) {
      expect(at).toBeGreaterThan(paged);
      expect(at).toBeLessThan(fullView);
    }
    // The paged branch returns before the full view starts.
    expect(source.slice(paged, fullView)).toMatch(/return \(/);
  });
});

describe("a checked prediction is not learning evidence", () => {
  it("prediction and authored modules do not reach the store, storage or XP", () => {
    for (const file of [
      "src/learning/player/Prediction.tsx",
      "src/learning/authored/index.ts",
      "src/learning/authored/all.ts",
      "src/ui/interactive/Predict.tsx",
    ]) {
      const source = readFileSync(file, "utf8");
      expect(source, file).not.toMatch(/from "[./]*(store|domain\/storage|domain\/db|domain\/xp|domain\/mastery)/);
      expect(source, file).not.toMatch(/indexedDB|localStorage/);
    }
  });

  it("renders the authored prediction as options with no answer before checking", () => {
    const html = renderToStaticMarkup(
      createElement(AuthoredSectionPrediction, {
        prediction: { section: "S", question: "Hangisi?", options: ["Bir", "İki"], answer: 1, why: ["Çünkü bir.", "Çünkü iki."] },
      }),
    );
    expect(html).toContain("Okumadan önce tahmin et");
    expect(html).toContain("Hangisi?");
    expect(html).toContain("Bir");
    expect(html).not.toContain("Çünkü iki.");
    expect(html).not.toContain("<textarea");
  });
});

describe("kit gaps", () => {
  it("FlipCard opens on the answer with defaultFlipped and follows a controlled flipped prop", () => {
    const open = renderToStaticMarkup(createElement(FlipCard, { front: "Ön", back: "Arka", defaultFlipped: true }));
    expect(open).toMatch(/ix-flip-card is-flipped/);
    expect(open).toMatch(/ix-flip-back" aria-hidden="false"/);
    expect(open).toContain("Ne kadar hatırladın?");
    const closed = renderToStaticMarkup(createElement(FlipCard, { front: "Ön", back: "Arka" }));
    expect(closed).not.toMatch(/is-flipped/);
    const controlled = renderToStaticMarkup(createElement(FlipCard, { front: "Ön", back: "Arka", defaultFlipped: true, flipped: false }));
    expect(controlled).not.toMatch(/is-flipped/);
  });

  it("Predict has an option-less free-text mode that is never scored", () => {
    const html = renderToStaticMarkup(createElement(Predict, { text: true, prompt: "Ne olur?", explanation: "Şu olur.", reason: false }));
    expect(html).toContain("<textarea");
    expect(html).toContain("(isteğe bağlı, puanlanmaz)");
    expect(html).toContain("Tahminimi karşılaştır");
    expect(html).not.toContain("Şu olur.");
    expect(html).not.toContain("ix-predict-options");
    expect(html).not.toContain('inputMode="decimal"');
    const section = renderToStaticMarkup(createElement(SectionPrediction, { prediction: { prompt: "Soru?", answer: "Cevap." } }));
    expect(section).toContain("Soru?");
    expect(section).not.toContain("Cevap.");
  });

  it("StepPlayer steps accept formatted content and keep a stable key", () => {
    const guide = studyGuide([...lessonGuides.keys()].find((id) => studyGuide(id)!.examples.some((e) => e.steps.some((s) => s.expression)))!)!;
    const e = guide.examples.findIndex((x) => x.steps.some((s) => s.expression));
    const k = guide.examples[e].steps.findIndex((s) => s.expression);
    const step = exampleSteps(guide.examples, e, "reveal")[k];
    expect(typeof step.text).not.toBe("string");
    expect(step.key).toBe(stepText(guide.examples[e].steps[k]));
  });
});

describe("authored coverage", () => {
  // Bitmiş sayılan dersler: her konu en az iki tahmin, üç ve daha çok adımlı her örnek en az bir yazılmış adım.
  const complete: string[] = ["ayt-kimya", "ayt-matematik", "tyt-felsefe", "tyt-din"];
  it("reports coverage per subject and enforces it for completed subjects", () => {
    const rows: string[] = [];
    for (const subject of Object.keys(authoredSources)) {
      const ids = [...lessonGuides.keys()].filter((id) => subjectOf.get(id) === subject);
      let predictions = 0, lessonsOk = 0, examples3 = 0, covered = 0;
      for (const id of ids) {
        const guide = studyGuide(id)!;
        const lesson = authoredLessons[id];
        const count = lesson?.predictions?.length ?? 0;
        predictions += count;
        if (count >= 2) lessonsOk++;
        for (const example of guide.examples.filter((x) => x.steps.length >= 3)) {
          examples3++;
          if (authoredExample(lesson, example.title)?.steps?.length) covered++;
        }
      }
      rows.push(`${subject}: ${lessonsOk}/${ids.length} konu ≥2 tahmin, ${predictions} tahmin, ${covered}/${examples3} örnek`);
      if (complete.includes(subject)) {
        expect(lessonsOk, subject).toBe(ids.length);
        expect(covered, subject).toBe(examples3);
      }
    }
    console.log(rows.join("\n"));
  });
});
