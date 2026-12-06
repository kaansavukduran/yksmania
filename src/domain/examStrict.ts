import { subjects } from "./content";
import type { AppState } from "./model";
import type { ExamDraft, ExamItem } from "./examModel";
import {
  copyItem,
  groupTargets,
  previewForId,
  scaledExamSeconds,
  seededRandom,
  shuffle,
  subjectRows,
  type ExamSpec,
} from "./exams";
import { EXAM_BLOCKS, orderExamItems } from "./examOrder";

/*
 * Sınav modu soru seçimi. Daha önce görülen soru neti şişirir; bu yüzden
 * önce hiç görülmemiş sorular (hiçbir çalışma oturumunda ya da bitmiş
 * denemede yer almamış), sonra en uzun süredir görülmeyenler seçilir. Resmî
 * dağılım (ders kotaları) aynen korunur. Aynı tohum aynı kâğıdı verir; hiçbir
 * şey kaydedilmez, plan yalnız başlangıçta hesaplanır.
 */

/** Soru kimliği → en son görüldüğü mutlak an (ms). */
export function questionLastSeen(
  state: Pick<AppState, "sessions" | "examSessions">,
): Map<string, number> {
  const seen = new Map<string, number>();
  const mark = (id: string, at: number) => {
    const value = Number.isFinite(at) ? at : 0;
    if ((seen.get(id) ?? -1) < value) seen.set(id, value);
  };
  for (const session of state.sessions) {
    const at = Date.parse(session.finishedAt) || Date.parse(`${session.date}T12:00:00`) || 0;
    for (const response of session.responses) mark(response.questionId, at);
  }
  for (const exam of state.examSessions) for (const item of exam.items) mark(item.id, exam.finishedAt);
  return seen;
}

export type StrictSection = {
  /** Ders kimlikleri (TYT Temel Matematik gibi gruplarda birden çok). */
  subjectIds: string[];
  label: string;
  /** Resmî dağılımdaki soru sayısı. */
  wanted: number;
  /** Kâğıda giren soru sayısı. */
  count: number;
  fresh: number;
  seen: number;
  /** Bankadaki hiç görülmemiş soru sayısı. */
  unseenBank: number;
};

export type StrictBlock = { id: string; label: string; count: number; sections: StrictSection[] };

export type StrictPlan = {
  specId: string;
  items: ExamItem[];
  sections: StrictSection[];
  blocks: StrictBlock[];
  fresh: number;
  seen: number;
  wanted: number;
  durationSeconds: number;
  /** Bankası resmî kotayı hiç karşılayamayan bölümler. */
  shortSections: string[];
  /** Görülmemiş sorusu kotaya yetmeyen bölümler. */
  reusedSections: string[];
};

const subjectName = (id: string) => subjects.find((s) => s.id === id)?.name.tr ?? id;

/**
 * Bir bölüm için sıralı aday listesi: görülmemişler ders ders karıştırılıp
 * sırayla (bir derste yığılmadan), ardından görülenler en eski görülme
 * anından yeniye. Eşitlik tohumla belirlenen sırayla bozulur.
 */
export function rankCandidates(
  rows: readonly (readonly ExamItem[])[],
  lastSeen: ReadonlyMap<string, number>,
  random: () => number,
): ExamItem[] {
  const unseenRows = shuffle(
    rows.map((row) => shuffle(row.filter((item) => !lastSeen.has(item.id)), random)),
    random,
  );
  const unseen: ExamItem[] = [];
  for (let i = 0; unseenRows.some((row) => i < row.length); i++)
    for (const row of unseenRows) if (row[i]) unseen.push(row[i]);
  const seen = shuffle(
    rows.flatMap((row) => row.filter((item) => lastSeen.has(item.id))),
    random,
  )
    .map((item, order) => ({ item, order, at: lastSeen.get(item.id)! }))
    .sort((a, b) => a.at - b.at || a.order - b.order)
    .map((row) => row.item);
  return [...unseen, ...seen];
}

/**
 * Hazır katalog denemesinin sınav modu planı. Katalogda olmayan (ör. hata
 * sprinti, yıldız alıştırması) kâğıtlar sınav moduna alınmaz: undefined.
 */
export function strictPlan(
  spec: ExamSpec,
  lastSeen: ReadonlyMap<string, number>,
  seed: string,
  blockOrder?: readonly string[],
): StrictPlan | undefined {
  const known = previewForId(spec.id);
  if (!known || known.title !== spec.title || known.kind !== spec.kind || known.exam !== spec.exam) return undefined;
  const random = seededRandom(`strict:${seed}`);
  const groups: [string[], number][] =
    known.kind === "mixed"
      ? groupTargets(known.exam)
      : [[[known.id.slice("branch-".length)], Math.min(40, known.items.length)]];
  const fiveOnly = known.kind === "mixed" && known.fullLength;
  const sections: StrictSection[] = [];
  const picked: ExamItem[][] = [];
  for (const [ids, wanted] of groups) {
    const rows = subjectRows(ids, fiveOnly);
    const ranked = rankCandidates(rows, lastSeen, random);
    const chosen = ranked.slice(0, wanted);
    const unseenBank = ranked.filter((item) => !lastSeen.has(item.id)).length;
    const fresh = chosen.filter((item) => !lastSeen.has(item.id)).length;
    picked.push(chosen);
    sections.push({
      subjectIds: ids,
      label: ids.map(subjectName).join(" / "),
      wanted,
      count: chosen.length,
      fresh,
      seen: chosen.length - fresh,
      unseenBank,
    });
  }
  const flat = picked.flat();
  if (!flat.length) return undefined;
  const ordered =
    known.kind === "mixed" && blockOrder !== undefined ? orderExamItems(known.exam, flat, blockOrder) : flat;
  const blocks: StrictBlock[] =
    known.kind === "mixed"
      ? EXAM_BLOCKS[known.exam].map((block) => {
          const inBlock = sections.filter((s) => s.subjectIds.every((id) => block.subjects.includes(id)));
          return { id: block.id, label: block.label, count: inBlock.reduce((n, s) => n + s.count, 0), sections: inBlock };
        })
      : [{ id: known.id, label: sections[0].label, count: sections[0].count, sections }];
  const fresh = sections.reduce((n, s) => n + s.fresh, 0);
  return {
    specId: known.id,
    items: ordered.map(copyItem),
    sections,
    blocks,
    fresh,
    seen: flat.length - fresh,
    wanted: sections.reduce((n, s) => n + s.wanted, 0),
    durationSeconds: scaledExamSeconds(known.exam, flat.length),
    shortSections: sections.filter((s) => s.count < s.wanted).map((s) => s.label),
    reusedSections: sections.filter((s) => s.seen > 0).map((s) => s.label),
  };
}

/**
 * Sınav modunu başlatır. Taslak `mode: "simulation"` ve `helpEnabled: false`
 * taşır (bkz. isStrictExam); bitiş anı mutlaktır, duraklatma yoktur.
 */
export function beginStrictExam(
  state: AppState,
  spec: ExamSpec,
  now: number,
  seed: string,
  blockOrder?: readonly string[],
): AppState {
  if (state.examDraft) throw Error("EXAM_IN_PROGRESS");
  const plan = strictPlan(spec, questionLastSeen(state), seed, blockOrder);
  if (!plan) throw Error("EXAM_EMPTY");
  const items = plan.items;
  const draft: ExamDraft = {
    id: `exam:${now}:${spec.id}`,
    title: spec.title,
    exam: spec.exam,
    kind: spec.kind,
    items,
    answers: items.map(() => null),
    flagged: [],
    index: 0,
    startedAt: now,
    deadline: now + plan.durationSeconds * 1000,
    durationSeconds: plan.durationSeconds,
    mode: "simulation",
    helpEnabled: false,
    itemMs: items.map(() => 0),
    viewedAt: now,
  };
  return { ...state, examDraft: draft };
}

/** Gerçek YKS salonundaki bilinen anonslar: son 15 ve son 5 dakika. */
export const STRICT_CUES_MS = [15 * 60_000, 5 * 60_000] as const;

/** Kalan süreye göre geçerli son anons (dakika) ya da null. */
export function strictCue(remainingMs: number, durationMs: number): number | null {
  for (const cue of [...STRICT_CUES_MS].sort((a, b) => a - b))
    if (remainingMs > 0 && remainingMs <= cue && durationMs > cue) return cue / 60_000;
  return null;
}
