import type { ReactNode } from "react";
import type { StepDef } from "../../ui/interactive/core";
import type { AuthoredExample, AuthoredLesson, AuthoredPrediction } from "../authored/types";
import type { RecallRating } from "../../ui/interactive/FlipCard";
import type { FigureDef } from "../sectionFigures/figureKit";
import type { LessonGuide, WorkedExample } from "../guides/types";
import type { RecallCheck } from "../recallChecks";
import { createElement } from "react";
import { typeset } from "../../domain/typeset";

/*
 * Ders oynatıcısı mevcut rehber verisini sahnelere çevirir. Hiçbir ders
 * yeniden yazılmaz: adaylar, kartlar ve tahmin satırları aynı dersin kendi
 * verisinden kurulur. Ders için yazılmış etkileşim (src/learning/authored)
 * varsa o kullanılır; yoksa türetilmiş davranış aynen kalır.
 */

/** Metin adayı: adapter adayları her zaman düz metindir. */
export type TextChoice = { text: string; correct?: boolean; reason?: string };

export type Scene =
  | { kind: "section"; index: number; title: string; checks: number; prediction: boolean }
  | { kind: "examples"; index: number; title: string; count: number }
  | { kind: "recall"; index: number; title: string; count: number };

/**
 * Sahne listesi kayıtlı sayfa düzeniyle birebir aynıdır: her bölüm bir sahne,
 * ardından çözümlü örnekler ve hatırlama. Böylece kayıtlı konum (adım) aynı
 * sahneyi açar.
 */
export function buildScenes(guide: LessonGuide, checks: readonly RecallCheck[], authored?: AuthoredLesson): Scene[] {
  const sections: Scene[] = guide.sections.map((section, index) => ({
    kind: "section",
    index,
    title: typeset(section.title),
    checks: checks.filter((check) => check.after === index).length,
    prediction: !!section.prediction || !!authoredPrediction(authored, section.title),
  }));
  return [
    ...sections,
    { kind: "examples", index: guide.sections.length, title: "Birlikte çöz", count: guide.examples.length },
    { kind: "recall", index: guide.sections.length + 1, title: "Bakmadan hatırla", count: guide.recall.length },
  ];
}

/** Örneğin dersteki yerine göre oynatma biçimi. */
export type ExampleMode = "reveal" | "choose" | "commit";

/**
 * İlk örnek tümüyle gösterilir (adım adım açılır), ortadakiler “sıradaki adım
 * hangisi?” diye sorar, sonuncusu (en az üç örnek varsa) öğrenci önce kendi
 * cevabını verene kadar adımları gizler.
 */
export function exampleMode(index: number, count: number): ExampleMode {
  if (index <= 0 || count < 2) return "reveal";
  if (index === count - 1 && count >= 3) return "commit";
  return "choose";
}

type Step = WorkedExample["steps"][number];

/** Bir adımın görünen metni: açıklama, varsa işlem satırıyla. */
export function stepText(step: Step): string {
  const explanation = typeset(step.explanation);
  return step.expression ? `${explanation} · ${typeset(step.expression)}` : explanation;
}

const norm = (text: string) => text.replace(/\s+/g, " ").trim().toLocaleLowerCase("tr");

export const laterStepReason = "Bu adım bu çözümde daha sonra gelir; önce sıradaki adım kurulmalı.";
export const doneStepReason = "Bu adım bu çözümde zaten yapıldı.";
export const otherExampleReason = (title: string) => `Bu adım başka bir örneğe ait: ${typeset(title)}.`;

/**
 * `exampleIndex` örneğinin `stepIndex` adımı için adaylar. Doğru adım her
 * zaman tam bir kez bulunur. Çeldiriciler yalnız gerçek adımlardır: aynı
 * çözümün sonraki adımı, aynı dersteki en yakın başka örneğin aynı sıradaki
 * adımı, gerekirse aynı çözümün önceki adımı. Metni doğru adımla aynı olan
 * aday alınmaz. Sonuç belirlenimcidir (rastgelelik yok).
 */
export function stepCandidates(
  examples: readonly WorkedExample[],
  exampleIndex: number,
  stepIndex: number,
  max = 3,
  authored?: AuthoredExample,
): TextChoice[] {
  const example = examples[exampleIndex];
  const step = example?.steps[stepIndex];
  if (!step) return [];
  const truth = stepText(step);
  const seen = new Set([norm(truth)]);
  const out: TextChoice[] = [{ text: truth, correct: true }];
  // 0. Yazılmış yanlış adaylar, gerekçeleriyle, önce gelir.
  for (const wrong of authoredDistractors(authored, example.title, stepIndex)) {
    const text = typeset(wrong.text);
    const key = norm(text);
    if (!key || seen.has(key) || out.length >= max) continue;
    seen.add(key);
    out.push({ text, reason: typeset(wrong.why) });
  }
  const add = (candidate: Step | undefined, reason: string) => {
    if (!candidate || out.length >= max) return;
    const text = stepText(candidate);
    const key = norm(text);
    if (!key || seen.has(key)) return;
    seen.add(key);
    out.push({ text, reason });
  };
  // 1. Aynı çözümde sonra gelen adım: sırayı karıştırmak en sık hatadır.
  for (let k = stepIndex + 1; k < example.steps.length && out.length < 2; k++)
    add(example.steps[k], laterStepReason);
  // 2. Aynı dersin en yakın başka örneği, aynı sıradaki (ya da son) adım.
  for (let d = 1; d < examples.length && out.length < max; d++) {
    for (const other of [exampleIndex + d, exampleIndex - d]) {
      const neighbour = examples[other];
      if (!neighbour || other === exampleIndex || out.length >= max) continue;
      add(neighbour.steps[Math.min(stepIndex, neighbour.steps.length - 1)], otherExampleReason(neighbour.title));
    }
  }
  // 3. Yedek: aynı çözümde zaten yapılmış adım.
  for (let k = stepIndex - 1; k >= 0 && out.length < max; k--) add(example.steps[k], doneStepReason);
  return out.length > 1 ? out : [];
}

/**
 * StepPlayer adımları. "choose" ve "commit" kiplerinde ilk adım açık örnek
 * olarak kalır; sonraki her adım gerçek adaylarla sorulur. Aday kurulamayan
 * adım düz açılır.
 */
export function exampleSteps(
  examples: readonly WorkedExample[],
  exampleIndex: number,
  mode: ExampleMode | "choose-all",
  authored?: AuthoredExample,
): StepDef[] {
  const example = examples[exampleIndex];
  if (!example) return [];
  const own = authored?.example === example.title ? authored : undefined;
  const labels = own?.labels?.length === example.steps.length ? own.labels : undefined;
  return example.steps.map((step, k) => {
    const def: StepDef = { title: typeset(labels?.[k] ?? step.label), text: stepContent(step), key: stepText(step) };
    if (mode === "reveal" || k === 0) return def;
    const choices = stepCandidates(examples, exampleIndex, k, 3, own);
    return choices.length ? { ...def, choices } : def;
  });
}

/**
 * Açılmış adımın görünümü: açıklama, varsa işlem satırı ayrı bir satırda.
 * Adaylar düz metin kalır ki doğru aday biçiminden belli olmasın.
 */
export function stepContent(step: Step): ReactNode {
  if (!step.expression) return typeset(step.explanation);
  return [
    typeset(step.explanation),
    " ",
    createElement("span", { key: "x", className: "player-step-expr" }, typeset(step.expression)),
  ];
}

function authoredDistractors(authored: AuthoredExample | undefined, title: string, stepIndex: number) {
  if (!authored || authored.example !== title) return [];
  return authored.steps?.find((s) => s.step === stepIndex)?.distractors ?? [];
}

/** Ders için yazılmış örnek kaydı (örnek başlığıyla). */
export function authoredExample(lesson: AuthoredLesson | undefined, title: string): AuthoredExample | undefined {
  return lesson?.examples?.find((example) => example.example === title);
}

/** Bölüm için yazılmış tahmin (bölüm başlığıyla). */
export function authoredPrediction(lesson: AuthoredLesson | undefined, section: string): AuthoredPrediction | undefined {
  return lesson?.predictions?.find((prediction) => prediction.section === section);
}

export type RecallCard = { key: string; prompt: string; answer: string; group?: string };

export const checkCardKey = (check: RecallCheck, order: number) => `ara:${check.after}:${order}`;

/** Ara kontrollerin ve ders sonu hatırlamanın kartları, okuma sırasıyla. */
export function recallCards(guide: LessonGuide, checks: readonly RecallCheck[]) {
  const mid: RecallCard[] = checks.map((check, order) => ({
    key: checkCardKey(check, order),
    prompt: typeset(check.prompt),
    answer: typeset(check.answer),
  }));
  const end: RecallCard[] = guide.recall.map((item, i) => ({
    key: `son:${i}`,
    prompt: typeset(item.prompt),
    answer: typeset(item.answer),
    group: item.group,
  }));
  return { mid, end };
}

/**
 * “Bakmadan hatırla” turu: son değerlendirmesi “emin değilim” ya da
 * “bilemedim” olan kartlar, ilk görüldükleri sırayla ve her biri bir kez.
 * Değerlendirilmemiş ve “bildim” kartları girmez.
 */
export function weakCards(cards: readonly RecallCard[], ratings: Readonly<Record<string, RecallRating>>): RecallCard[] {
  const seen = new Set<string>();
  return cards.filter((card) => {
    const rating = ratings[card.key];
    if (seen.has(card.key) || (rating !== "unsure" && rating !== "forgot")) return false;
    seen.add(card.key);
    return true;
  });
}

export function ratingCounts(ratings: Readonly<Record<string, RecallRating>>, keys: readonly string[]) {
  const counts = { knew: 0, unsure: 0, forgot: 0 };
  for (const key of keys) {
    const rating = ratings[key];
    if (rating) counts[rating]++;
  }
  return counts;
}

/**
 * Figürlü sahnenin açılış satırı. Yalnız figürün kendi verisi kullanılır:
 * sürgülüyse sürgünün adı, adımlıysa adım sayısı. Ne değişeceği söylenmez;
 * öğrenci dokunmadan önce tahmin eder. Başka figürde satır yoktur.
 */
export function figurePrompt(def: Pick<FigureDef, "param" | "steps"> | undefined): string | null {
  if (!def) return null;
  if (def.param && !def.param.once)
    return `Modele dokunmadan önce tahmin et: ${typeset(def.param.label)} değişince şekilde ne değişecek?`;
  if (def.steps && def.steps.length > 1)
    return `Modeli ilerletmeden önce tahmin et: ${def.steps.length} adımda şekle sırayla ne eklenecek?`;
  if (def.param)
    return `Oynatmadan önce tahmin et: ${typeset(def.param.label)} ilerledikçe şekilde ne değişecek?`;
  return null;
}
