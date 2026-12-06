import type { Lesson, Question, Subject } from "../model";
import type { AcademyEpisode } from "../../learning/academyEpisodes";

/*
 * F7b · Hafif içerik dizini. Uygulama derlemesinde (yalnız `vite build`)
 * açılış ve Bugün ekranı ağır ders gövdelerini beklemesin diye ders, soru ve
 * Akademi bölümlerinin kimlik, başlık, süre, cevap dizini ve şık sayısı gibi
 * hafif alanları derleme anında bu biçime çıkarılır. Ağır alanlar (bölüm
 * metni, soru metni, ipucu, çözüm, rehberlik, Akademi sahneleri) tam içerik
 * yüklenince aynı nesnelere yerinde eklenir (bkz. lite.ts).
 *
 * Birim testleri ve betikler bu dizini kullanmaz: `src/domain/content.ts`
 * ve diğer veri modülleri eşzamanlı ve tam kalır.
 */

/** Hafif tutulan ders alanları. Diğerleri tam içerik gelene dek yer tutucudur. */
export const LESSON_LIGHT = ["id", "subjectId", "title", "minutes", "tags", "source"] as const;
/** Hafif soru alanları. `options` yalnız uzunluğuyla taşınır. */
export const QUESTION_LIGHT = ["id", "answer", "skill"] as const;
/** Hafif Akademi alanları: Bugün kartı, yol haritası ve arama dizini için. */
export const EPISODE_LIGHT = ["id", "lessonId", "foundation", "title", "place"] as const;

/** [şekil, kimlik, cevap dizini, şık sayısı, beceri] */
export type LiteQuestionRow = [shape: number, id: string, answer: number, options: number, skill: string | null];
export interface LiteLessonRow {
  /** Nesnenin özgün alan sırası (şekil tablosunda). */
  shape: number;
  light: Record<string, unknown>;
  questions: LiteQuestionRow[];
}
export interface LiteEpisodeRow {
  shape: number;
  light: Record<string, unknown>;
}
export interface LiteIndex {
  version: 1;
  shapes: string[][];
  subjects: Subject[];
  lessons: LiteLessonRow[];
  episodes: LiteEpisodeRow[];
}

function shapeTable() {
  const shapes: string[][] = [];
  const ids = new Map<string, number>();
  const shapeOf = (value: object) => {
    const keys = Reflect.ownKeys(value);
    if (keys.some((key) => typeof key !== "string")) throw Error("LITE_INDEX_SYMBOL_KEY");
    const key = keys.join("\u0000");
    let id = ids.get(key);
    if (id === undefined) {
      id = shapes.length;
      shapes.push(keys as string[]);
      ids.set(key, id);
    }
    return id;
  };
  return { shapes, shapeOf };
}

const pick = (value: object, keys: readonly string[]) => {
  const out: Record<string, unknown> = {};
  for (const key of keys) if (Object.hasOwn(value, key)) out[key] = (value as Record<string, unknown>)[key];
  return out;
};

/** Derleme anında tam modüllerden hafif dizini üretir. Saf ve belirlenimcidir. */
export function buildLiteIndex(full: {
  subjects: readonly Subject[];
  lessons: readonly Lesson[];
  episodes: readonly AcademyEpisode[];
}): LiteIndex {
  const { shapes, shapeOf } = shapeTable();
  const lessons = full.lessons.map((lesson): LiteLessonRow => ({
    shape: shapeOf(lesson),
    light: pick(lesson, LESSON_LIGHT),
    questions: lesson.questions.map((question: Question): LiteQuestionRow => [
      shapeOf(question),
      question.id,
      question.answer,
      question.options.length,
      Object.hasOwn(question, "skill") ? question.skill : null,
    ]),
  }));
  const episodes = full.episodes.map((episode): LiteEpisodeRow => ({
    shape: shapeOf(episode),
    light: pick(episode, EPISODE_LIGHT),
  }));
  const index: LiteIndex = { version: 1, shapes, subjects: [...full.subjects], lessons, episodes };
  // Dizin JSON olarak gömülür; gidiş dönüşte değişen bir değer derlemeyi durdurur.
  if (!sameJson(JSON.parse(JSON.stringify(index)), index)) throw Error("LITE_INDEX_NOT_JSON");
  return index;
}

/** JSON gidiş dönüşünün değeri aynen koruyup korumadığını denetler. */
export function sameJson(a: unknown, b: unknown): boolean {
  if (typeof b === "number") return a === b && Number.isFinite(b);
  if (b === null || typeof b === "string" || typeof b === "boolean") return a === b;
  if (Array.isArray(b))
    return Array.isArray(a) && a.length === b.length && b.every((item, i) => sameJson(a[i], item));
  if (typeof b !== "object" || Object.getPrototypeOf(b) !== Object.prototype) return false;
  if (!a || typeof a !== "object" || Array.isArray(a)) return false;
  const keys = Object.keys(b);
  const record = b as Record<string, unknown>;
  const other = a as Record<string, unknown>;
  return (
    Reflect.ownKeys(b).length === keys.length &&
    keys.join("\u0000") === Object.keys(a).join("\u0000") &&
    keys.every((key) => sameJson(other[key], record[key]))
  );
}
