import type { ReactNode } from "react";
/*
 * Ortak etkileşimlerin saf mantığı. React, DOM ve depolama bilmez; her
 * bileşen kararını buradan alır ve birim testleri yalnız bu dosyayı sınar.
 * Hiçbir fonksiyon kayıt yazmaz: sonucun öğrenme kanıtı olup olmadığına
 * çağıran karar verir.
 */

/* ---------- Sıra ve karıştırma ---------- */

/** Küçük, belirlenimci üreteç (mulberry32). Aynı tohum aynı karışımı verir. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0 || 0x9e3779b9;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Metinden kararlı tohum: aynı soru her açılışta aynı karışımla gelir. */
export function seedFrom(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Fisher–Yates, tohumlu. Girdi değişmez. */
export function shuffle<T>(items: readonly T[], seed: number): T[] {
  const out = items.slice();
  const rnd = seededRandom(seed);
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Sıralama görevleri için karışım: iki ya da daha çok öğede sonuç hiçbir
 * zaman zaten doğru sıra olmaz (öğrenci hiçbir şey yapmadan doğru almasın).
 */
export function shuffleNotIdentity<T>(items: readonly T[], seed: number): T[] {
  if (items.length < 2) return items.slice();
  for (let k = 0; k < 8; k++) {
    const out = shuffle(items, seed + k * 7919);
    if (out.some((x, i) => x !== items[i])) return out;
  }
  // Son çare: bir adım döndür.
  return [...items.slice(1), items[0]];
}

/** Bir öğeyi `from` konumundan `to` konumuna taşır. Girdi değişmez. */
export function moveItem<T>(items: readonly T[], from: number, to: number): T[] {
  const out = items.slice();
  if (from < 0 || from >= out.length) return out;
  const target = Math.max(0, Math.min(out.length - 1, to));
  const [item] = out.splice(from, 1);
  out.splice(target, 0, item);
  return out;
}

export type OrderCheck = {
  correct: boolean;
  /** Her konum için: bu konumdaki öğe doğru yerde mi. */
  perItem: boolean[];
  correctCount: number;
  /** Her öğenin doğru konumu (0 tabanlı), öğe kimliğine göre. */
  expectedIndex: Record<string, number>;
};

/** Sıralamayı doğru sırayla karşılaştırır. Fazla ya da eksik öğe yanlış sayılır. */
export function checkOrder(order: readonly string[], correctOrder: readonly string[]): OrderCheck {
  const expectedIndex: Record<string, number> = {};
  correctOrder.forEach((id, i) => (expectedIndex[id] = i));
  const perItem = order.map((id, i) => correctOrder[i] === id);
  const correctCount = perItem.filter(Boolean).length;
  return {
    correct: order.length === correctOrder.length && correctCount === correctOrder.length,
    perItem,
    correctCount,
    expectedIndex,
  };
}

/* ---------- Eşleştirme ---------- */

export type MatchPair = { id: string; left: string; right: string };
/** Sol öğe kimliği → yerleştirildiği sağ hedef kimliği (ya da null). */
export type MatchState = Record<string, string | null>;

/** Sağ hedef kimliği, eşinin kimliğiyle aynıdır: `pair.id`. Çeldiriciler kendi kimliğini taşır. */
export function placeMatch(state: MatchState, leftId: string, targetId: string | null): MatchState {
  const next: MatchState = { ...state };
  if (targetId !== null) {
    // Hedefte başka kart varsa, o kart taşınan kartın eski yerine geçer (takas).
    const previousTarget = state[leftId] ?? null;
    for (const [other, target] of Object.entries(next))
      if (other !== leftId && target === targetId) next[other] = previousTarget;
  }
  next[leftId] = targetId;
  return next;
}

export type MatchCheck = {
  correct: boolean;
  /** Sol öğe kimliği → doğru mu. Boş bırakılan yanlış sayılır. */
  perItem: Record<string, boolean>;
  correctCount: number;
  total: number;
  complete: boolean;
};

export function checkMatch(state: MatchState, pairs: readonly MatchPair[]): MatchCheck {
  const perItem: Record<string, boolean> = {};
  let correctCount = 0;
  let complete = true;
  for (const p of pairs) {
    const target = state[p.id] ?? null;
    if (target === null) complete = false;
    perItem[p.id] = target === p.id;
    if (perItem[p.id]) correctCount++;
  }
  return { correct: correctCount === pairs.length, perItem, correctCount, total: pairs.length, complete };
}

/* ---------- Sayı okuma ---------- */

export type NumberParse =
  | { ok: true; value: number }
  | { ok: false; reason: "empty" | "invalid" };

/**
 * Türkçe yazımı okur: "3,5", "3.5", "−2", "1.250,75", "1 250", "3/4", "2,5e3".
 * Kurallar: hem nokta hem virgül varsa nokta binlik, virgül ondalıktır.
 * Yalnız virgül varsa (bir tane) ondalıktır. Tek nokta ondalıktır; birden çok
 * nokta yalnız üçlü gruplar hâlindeyse binlik sayılır. Sonda verilen birim
 * yazılmışsa ("12 m/s") atılır.
 */
export function parseNumberTr(raw: string, unit?: string): NumberParse {
  let s = raw.normalize("NFKC").trim().replace(/[−–]/g, "-");
  if (unit) {
    const u = unit.normalize("NFKC").trim();
    if (u && s.toLocaleLowerCase("tr-TR").endsWith(u.toLocaleLowerCase("tr-TR")))
      s = s.slice(0, s.length - u.length).trim();
  }
  s = s.replace(/[\s  ']/g, "");
  if (!s) return { ok: false, reason: "empty" };
  const fraction = s.match(/^([+-]?[\d.,]+)\/([+-]?[\d.,]+)$/);
  if (fraction) {
    const a = parseNumberTr(fraction[1]);
    const b = parseNumberTr(fraction[2]);
    if (!a.ok || !b.ok || b.value === 0) return { ok: false, reason: "invalid" };
    return { ok: true, value: a.value / b.value };
  }
  const m = s.match(/^([+-]?)([\d.,]+)(?:[eE]([+-]?\d+))?$/);
  if (!m) return { ok: false, reason: "invalid" };
  const [, sign, body, exp] = m;
  let normal: string;
  const dots = (body.match(/\./g) ?? []).length;
  const commas = (body.match(/,/g) ?? []).length;
  if (commas > 1) return { ok: false, reason: "invalid" };
  if (dots && commas) {
    if (body.indexOf(",") < body.lastIndexOf(".")) return { ok: false, reason: "invalid" };
    if (!/^\d{1,3}(\.\d{3})+,\d*$/.test(body)) return { ok: false, reason: "invalid" };
    normal = body.replace(/\./g, "").replace(",", ".");
  } else if (commas) {
    normal = body.replace(",", ".");
  } else if (dots > 1) {
    if (!/^\d{1,3}(\.\d{3})+$/.test(body)) return { ok: false, reason: "invalid" };
    normal = body.replace(/\./g, "");
  } else normal = body;
  if (!/^(\d+\.?\d*|\.\d+)$/.test(normal)) return { ok: false, reason: "invalid" };
  const value = Number(`${sign}${normal}${exp ? `e${exp}` : ""}`);
  return Number.isFinite(value) ? { ok: true, value } : { ok: false, reason: "invalid" };
}

export type NumberSpec = {
  answer: number;
  /** Mutlak tolerans (aynı birimde). Varsayılan 0, yalnız kayan nokta payı. */
  tolerance?: number;
  /** Göreli tolerans, örneğin 0,02 = yüzde 2. Hangisi genişse o geçerlidir. */
  relativeTolerance?: number;
};

export function withinTolerance(value: number, spec: NumberSpec): boolean {
  const abs = Math.abs(spec.tolerance ?? 0);
  const rel = Math.abs(spec.relativeTolerance ?? 0) * Math.abs(spec.answer);
  const allowed = Math.max(abs, rel, 1e-9 * Math.max(1, Math.abs(spec.answer)));
  return Math.abs(value - spec.answer) <= allowed;
}

/** Türkçe gösterim: 3,5 · 1.250 · −2. */
export function formatNumberTr(value: number, maxDecimals = 6): string {
  return value
    .toLocaleString("tr-TR", { maximumFractionDigits: maxDecimals, useGrouping: Math.abs(value) >= 10000 })
    .replace("-", "−");
}

/* ---------- Boşluk doldurma ---------- */

export type ClozeBlank = { index: number; accepted: string[] };
export type ClozePart = { kind: "text"; text: string } | { kind: "blank"; blank: number };
export type ClozeModel = { parts: ClozePart[]; blanks: ClozeBlank[] };

/**
 * "Çok çalıştı [[ama]] kazanamadı." biçimini okur. Bir boşlukta birden çok
 * kabul edilen yanıt "|" ile ayrılır: [[ama|fakat]]. İlki bankada görünür.
 */
export function parseCloze(text: string): ClozeModel {
  const parts: ClozePart[] = [];
  const blanks: ClozeBlank[] = [];
  const re = /\[\[([^\]]+)\]\]/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index! > last) parts.push({ kind: "text", text: text.slice(last, m.index) });
    const accepted = m[1].split("|").map((x) => x.trim()).filter(Boolean);
    blanks.push({ index: blanks.length, accepted });
    parts.push({ kind: "blank", blank: blanks.length - 1 });
    last = m.index! + m[0].length;
  }
  if (last < text.length) parts.push({ kind: "text", text: text.slice(last) });
  return { parts, blanks };
}

const norm = (s: string) => s.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase("tr-TR");

export type ClozeCheck = { correct: boolean; perBlank: boolean[]; correctCount: number; complete: boolean };

/** `filled[i]`, i. boşluğa yerleştirilen sözcük (ya da null). */
export function checkCloze(filled: readonly (string | null)[], blanks: readonly ClozeBlank[]): ClozeCheck {
  const perBlank = blanks.map((b, i) => {
    const word = filled[i];
    return word != null && b.accepted.some((a) => norm(a) === norm(word));
  });
  const correctCount = perBlank.filter(Boolean).length;
  return {
    correct: correctCount === blanks.length,
    perBlank,
    correctCount,
    complete: blanks.every((_, i) => filled[i] != null),
  };
}

/** Sözcük bankası: her boşluğun ilk yanıtı ve çeldiriciler, tohumlu karışık. */
export function clozeBank(blanks: readonly ClozeBlank[], distractors: readonly string[], seed: number) {
  const words = [...blanks.map((b) => b.accepted[0]), ...distractors];
  return shuffle(words.map((text, i) => ({ id: `w${i}`, text })), seed);
}

/* ---------- Mikro sınav ve deneme politikası ---------- */

/** Toplam deneme hakkı. "unlimited": doğruyu bulana kadar. */
export type AttemptPolicy = number | "unlimited";

export type QuizState = {
  /** Sırayla seçilen şık dizinleri. */
  attempts: number[];
  done: boolean;
  correct: boolean;
};
export const quizStart = (): QuizState => ({ attempts: [], done: false, correct: false });

/** Bir seçimi işler. Bitmiş ya da daha önce elenmiş şık durumu değiştirmez. */
export function quizPick(state: QuizState, choice: number, answer: number, policy: AttemptPolicy): QuizState {
  if (state.done || state.attempts.includes(choice)) return state;
  const attempts = [...state.attempts, choice];
  const correct = choice === answer;
  const limit = policy === "unlimited" ? Infinity : Math.max(1, Math.floor(policy));
  return { attempts, correct, done: correct || attempts.length >= limit };
}

export const attemptsLeft = (state: QuizState, policy: AttemptPolicy) =>
  policy === "unlimited" ? Infinity : Math.max(0, Math.max(1, Math.floor(policy)) - state.attempts.length);

/* ---------- Adım oynatıcı ---------- */

/**
 * Adım ve aday metni düz metin ya da biçimli içerik olabilir (örneğin işlem
 * satırı ayrı bir öğede). Biçimli içerikte adayların kararlı karışımı için
 * `key` ver; düz metinde metnin kendisi kullanılır.
 */
export type StepChoice = { text: ReactNode; key?: string; correct?: boolean; reason?: ReactNode };
export type StepDef = { text: ReactNode; key?: string; title?: ReactNode; choices?: StepChoice[] };

/** Adımın karışım tohumu için kararlı metin. */
export function stepKey(step: Pick<StepDef, "text" | "key">, index: number): string {
  if (step.key) return step.key;
  return typeof step.text === "string" || typeof step.text === "number" ? String(step.text) : `#${index}`;
}

export type StepState = {
  /** Açılmış adım sayısı. */
  revealed: number;
  /** Adım dizini → o adımda sırayla yapılan seçimler. */
  picks: Record<number, number[]>;
};
export const stepStart = (): StepState => ({ revealed: 0, picks: {} });

/** "Sen seç" kipinde sıradaki adım seçim istiyor mu? */
export function stepNeedsChoice(steps: readonly StepDef[], state: StepState, choose: boolean): boolean {
  const next = steps[state.revealed];
  return choose && !!next?.choices?.some((c) => c.correct);
}

/** Seçim olmadan sıradaki adımı açar; seçim gerekiyorsa değişmez. */
export function stepAdvance(steps: readonly StepDef[], state: StepState, choose: boolean): StepState {
  if (state.revealed >= steps.length || stepNeedsChoice(steps, state, choose)) return state;
  return { ...state, revealed: state.revealed + 1 };
}

/** Son açılan adımı geri kapatır; o adımın seçimleri kalır (kanıt değil, iz). */
export function stepBack(state: StepState): StepState {
  return { ...state, revealed: Math.max(0, state.revealed - 1) };
}

/**
 * Sıradaki adım için aday seçer. Doğru aday adımı açar; yanlış aday elenir.
 * Aynı yanlış iki kez sayılmaz.
 */
export function stepPick(steps: readonly StepDef[], state: StepState, choice: number): { state: StepState; correct: boolean } {
  const index = state.revealed;
  const step = steps[index];
  const c = step?.choices?.[choice];
  if (!step || !c) return { state, correct: false };
  const prev = state.picks[index] ?? [];
  if (prev.includes(choice)) return { state, correct: !!c.correct };
  const picks = { ...state.picks, [index]: [...prev, choice] };
  return { state: { revealed: c.correct ? index + 1 : index, picks }, correct: !!c.correct };
}

export type StepSummary = { step: number; picks: number[]; firstTryCorrect: boolean };
export function stepSummary(steps: readonly StepDef[], state: StepState): StepSummary[] {
  return Object.entries(state.picks).map(([k, picks]) => {
    const step = Number(k);
    return { step, picks, firstTryCorrect: !!steps[step]?.choices?.[picks[0]]?.correct };
  });
}

/* ---------- Zaman şeridi yerleştirme ---------- */

/**
 * Yerleştirme yuvası. `order` bütün olayların doğru (kronolojik) sırası,
 * `visible` şeritte görünen olaylar. Yuva j, görünen j. olaydan öncesidir;
 * j = visible.length son olaydan sonrasıdır.
 */
export function placementSlot(order: readonly string[], visible: readonly string[], placeId: string): number {
  const at = order.indexOf(placeId);
  return visible.filter((id) => order.indexOf(id) < at).length;
}

/** Seçilen yuvayı değerlendirir: doğru mu, değilse olay daha önce mi daha sonra mı. */
export function placementHint(
  order: readonly string[],
  visible: readonly string[],
  placeId: string,
  slot: number,
): "correct" | "earlier" | "later" {
  const right = placementSlot(order, visible, placeId);
  return slot === right ? "correct" : slot > right ? "earlier" : "later";
}

/** En yakın olay dizini (kaydırıcı ve şerit üzerinde sürükleme için). */
export function nearestIndex(fraction: number, count: number): number {
  if (count <= 1) return 0;
  return Math.max(0, Math.min(count - 1, Math.round(fraction * (count - 1))));
}

/* ---------- Tahmin ---------- */

export type PredictSpec =
  | { kind: "choice"; answer: number }
  | ({ kind: "number" } & NumberSpec);

export function predictCorrect(spec: PredictSpec, guess: number): boolean {
  return spec.kind === "choice" ? guess === spec.answer : withinTolerance(guess, spec);
}

/** Harf: 0 → A. */
export const letter = (i: number) => String.fromCharCode(65 + i);
