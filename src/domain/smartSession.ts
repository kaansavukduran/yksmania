import { lessons, lessonById } from "./content";
import type { AppState } from "./model";
import { examItemsByIds, questionStars, type ExamSpec } from "./exams";
import { mistakeStatus } from "./mistakeStatus";
import { lessonTopic } from "./studyPlan";
import { masteryMap, weakestTopics } from "./mastery";

/*
 * Akıllı oturum: tek tıkla zamana göre karma pratik. Önce açık hatalar, sonra
 * çalışılmış konulardan dersler arası sırayla (konu etiketi gizli) sorular.
 * “5 dk kurtarma” düşük enerjili günler içindir: çalışılmış konulardan en
 * kolay üç soru. Seçim aynı gün ve aynı kayıtlarla aynıdır (tohumlu sıra).
 * Bir oturum kendisi hiçbir kanıt yazmaz; yalnız verilen yardımsız cevaplar
 * deneme kaydı olarak sayılır (diğer denemelerle aynı kural).
 *
 * F4 (5 Aralık 2026) · Ustalığa bağlı seçim: konular mastery.ts'e göre
 * sıralanır (önce weakestTopics sırası: "Eminim" yanlışı, vadesi geçmiş
 * tekrar, düşük basamak; sonra düşük basamak). Dersler arası sıra korunur:
 * her dersin en zayıf konusu önce gelir, dersler sırayla dolaşılır.
 * Yardımsız doğru çözülmüş soru artık her zaman emekli değildir: konusunun
 * tekrarı gecikmişse (fading) geri çağırma için yeniden seçilebilir; bu
 * soruların yerini önce hiç görülmemiş sorular alır. Seçim aynı tohumla
 * (varsayılan gün ve süre) her zaman aynıdır.
 */
export type SmartMinutes = 5 | 15 | 30 | 60;
export const SMART_QUESTIONS: Record<SmartMinutes, number> = { 5: 3, 15: 8, 30: 16, 60: 32 };
export const MIXED_TITLE = "Karma pratik";

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Açık hatalar: yanlış ya da yardımla çözülmüş ve sonra yardımsız doğru çözülmemiş sorular. */
export function openMistakeIds(state: AppState): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const s of [...state.sessions].reverse())
    for (const r of s.responses)
      if ((!r.correct || r.assisted) && !seen.has(r.questionId) && mistakeStatus(state.sessions, s, r.questionId, state.examSessions) === "acik") {
        seen.add(r.questionId);
        out.push(r.questionId);
      }
  return out;
}

/** Çalışılmış (oturumu olan) derslerin soru setleri; hiç yoksa TYT'nin ilk dersleri. */
function studiedLessonIds(state: AppState): string[] {
  const ids = [...new Set(state.sessions.map((s) => s.lessonId))].filter((id) => (lessonById(id)?.questions.length ?? 0) > 0);
  if (ids.length) return ids;
  return lessons.filter((l) => l.subjectId.startsWith("tyt-") && l.questions.length > 0).slice(0, 12).map((l) => l.id);
}

export function smartSessionSpec(state: AppState, minutes: SmartMinutes, day: string, seed = `${day}:${minutes}`): ExamSpec | undefined {
  const n = SMART_QUESTIONS[minutes];
  const recovery = minutes === 5;
  const answeredWell = new Set(state.sessions.flatMap((s) => s.responses.filter((r) => r.correct && !r.assisted).map((r) => r.questionId)));
  for (const e of state.examSessions)
    e.items.forEach((item, i) => {
      if (e.answers[i] === item.answer && (e.helpLevels?.[i] ?? 0) === 0) answeredWell.add(item.id);
    });
  const seen = new Set(state.sessions.flatMap((s) => s.responses.map((r) => r.questionId)));
  const map = masteryMap(state, day);
  const weakRank = new Map(weakestTopics(state, day, Number.MAX_SAFE_INTEGER, map).map((w, i) => [w.topicId, i]));
  const priority = (lessonId: string) => {
    const topicId = lessonTopic[lessonId];
    const rank = topicId ? weakRank.get(topicId) : undefined;
    return rank ?? 100000 + (topicId ? (map.get(topicId)?.level ?? 0) : 0);
  };
  const fading = (lessonId: string) => !!map.get(lessonTopic[lessonId] ?? "")?.fading;
  const picked: string[] = [];
  if (!recovery) for (const id of openMistakeIds(state).slice(0, Math.ceil(n / 2))) picked.push(id);
  // Ders setlerine göre kovalar: tohumlu sıra; önce hiç görülmemiş, sonra
  // görülmüş, en son (yalnız konu solarken) yardımsız doğru çözülmüş sorular.
  const buckets = studiedLessonIds(state).map((id) => {
    const lesson = lessonById(id)!;
    const back = fading(id);
    let qs = lesson.questions.map((q) => q.id).filter((q) => !picked.includes(q) && (back || !answeredWell.has(q)));
    if (recovery) qs = qs.filter((q) => (questionStars(q) ?? 5) <= 3);
    const tier = (q: string) => (answeredWell.has(q) ? 2 : seen.has(q) ? 1 : 0);
    qs.sort((a, b) => tier(a) - tier(b) || hash(`${seed}:${a}`) - hash(`${seed}:${b}`));
    return { id, subjectId: lesson.subjectId, priority: priority(id), key: hash(`${seed}:${id}`), qs };
  });
  // Ders (subject) kuyrukları: en zayıf konunun kovası önce, kovalar sırayla.
  const bySubject = new Map<string, typeof buckets>();
  for (const b of buckets) bySubject.set(b.subjectId, [...(bySubject.get(b.subjectId) ?? []), b]);
  const queues = [...bySubject.values()].map((group) => {
    group.sort((a, b) => a.priority - b.priority || a.key - b.key);
    const queue: string[] = [];
    for (let round = 0; group.some((b) => b.qs.length > round); round++)
      for (const b of group) if (b.qs[round]) queue.push(b.qs[round]);
    return { priority: group[0].priority, key: group[0].key, queue };
  });
  queues.sort((a, b) => a.priority - b.priority || a.key - b.key);
  for (let round = 0; picked.length < n && queues.some((q) => q.queue.length > round); round++)
    for (const q of queues) if (picked.length < n && q.queue[round] && !picked.includes(q.queue[round])) picked.push(q.queue[round]);
  const items = examItemsByIds(picked);
  if (!items.length) return undefined;
  const ayt = items.filter((i) => i.subjectId.startsWith("ayt-")).length;
  return {
    id: `smart-${minutes}-${day}-${items.length}`,
    title: recovery ? `5 dk kurtarma · ${items.length} kolay soru` : `Akıllı oturum ${minutes} dk · ${MIXED_TITLE} · ${items.length} soru`,
    exam: ayt > items.length / 2 ? "AYT" : "TYT",
    kind: "branch",
    items,
    durationSeconds: minutes * 60,
    fullLength: false,
    missingSubjects: [],
  };
}

/** Konu etiketi gizli karma pratikte ders adı soru sırasında gösterilmez. */
export const hidesSubject = (title: string) => title.includes(MIXED_TITLE);
