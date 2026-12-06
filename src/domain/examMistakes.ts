import type { AppState, Session } from "./model";
import type { ExamItem, ExamSession } from "./examModel";
import { localDate } from "./scheduler";

/*
 * Deneme yanlışlarının onarım kuyruğu. Öğrenci sonuç ekranında "Yanlışlarımı
 * onarım kuyruğuna al" dediğinde denemenin kimliği `explorations` içine not
 * olarak yazılır (yeni kayıt alanı yok; not kanıt ya da XP değildir). Kuyruğa
 * alınmış denemelerin yanlış ve boş soruları Yanlışlarım'da aynı üç aşamalı
 * onarıma (yeniden dene → ikiz → gecikmeli kontrol) girer; aşamalar yine
 * yalnız kaydedilmiş yanıtlardan hesaplanır (mistakeStatus.ts).
 */

const PREFIX = "examrepair:";

/** 100 karakter sınırına sığan kararlı anahtar. */
export function examRepairKey(examId: string) {
  let h = 2166136261;
  for (let i = 0; i < examId.length; i++) {
    h ^= examId.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `${PREFIX}${(h >>> 0).toString(36)}:${examId.length.toString(36)}`;
}

/** Kuyruğa alınmış deneme kimlikleri. */
export function queuedExamIds(explorations: AppState["explorations"]): Set<string> {
  const ids = new Set<string>();
  for (const [key, value] of Object.entries(explorations))
    if (key.startsWith(PREFIX) && value?.queued === true && typeof value.examId === "string") ids.add(value.examId);
  return ids;
}

export function isExamQueued(explorations: AppState["explorations"], examId: string) {
  const value = explorations[examRepairKey(examId)];
  return value?.queued === true && value.examId === examId;
}

/** Denemeyi onarım kuyruğuna alır; zaten alınmışsa durum aynen döner. */
export function queueExamRepair(state: AppState, examId: string): AppState {
  if (!state.examSessions.some((exam) => exam.id === examId)) throw Error("EXAM_NOT_FOUND");
  if (examId.length > 128) throw Error("EXAM_ID_TOO_LONG");
  if (isExamQueued(state.explorations, examId)) return state;
  return {
    ...state,
    explorations: { ...state.explorations, [examRepairKey(examId)]: { queued: true, examId } },
  };
}

/** Denemedeki yanlış ve boş soruların sırası. */
export function examMissIndices(exam: Pick<ExamSession, "items" | "answers">): number[] {
  const rows: number[] = [];
  exam.items.forEach((item, i) => {
    if (exam.answers[i] !== item.answer) rows.push(i);
  });
  return rows;
}

export type ExamMistake = {
  exam: ExamSession;
  index: number;
  item: ExamItem;
  /** null: boş bırakıldı. */
  selected: number | null;
  /**
   * Onarım aşaması hesabı için denemeyi bir çalışma oturumu gibi gösteren
   * salt okunur görünüm (yalnız kimlik, tarih ve bitiş anı anlamlıdır).
   */
  origin: Session;
};

/**
 * Kuyruğa alınmış denemelerin yanlış ve boşları. Aynı soru birden çok
 * denemede kaçtıysa en son deneme kalır; `skip` içindeki sorular (zaten bir
 * çalışma oturumundan açık olanlar) hiç eklenmez.
 */
export function examMistakes(
  exams: readonly ExamSession[],
  queued: ReadonlySet<string>,
  skip: ReadonlySet<string> = new Set(),
): ExamMistake[] {
  const latest = new Map<string, ExamMistake>();
  for (const exam of exams) {
    if (!queued.has(exam.id)) continue;
    const origin: Session = {
      id: exam.id,
      lessonId: exam.items[0].lessonId,
      date: localDate(new Date(exam.finishedAt)),
      finishedAt: new Date(exam.finishedAt).toISOString(),
      responses: [],
      kind: "learn",
      minutes: 0,
      note: "",
    };
    for (const index of examMissIndices(exam)) {
      const item = exam.items[index];
      if (skip.has(item.id)) continue;
      const previous = latest.get(item.id);
      if (previous && previous.exam.finishedAt > exam.finishedAt) continue;
      latest.set(item.id, { exam, index, item, selected: exam.answers[index], origin: { ...origin, lessonId: item.lessonId } });
    }
  }
  return [...latest.values()];
}
