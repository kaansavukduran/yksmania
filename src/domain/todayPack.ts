import type { AppState } from "./model";
import { addDays, localDate } from "./scheduler";
import { completionDates, lessonTopic, studyTopicById } from "./studyPlan";
import { lessonById } from "./content";
import { REVIEW_MINUTES, REPAIR_MINUTES_PER_QUESTION, dailyPack, topicEstimate, type DailyPack, type DailyPackItem } from "./planCapacity";
import { openPerformanceReviews, reviewOutcomes } from "./learningReviews";
import { repairProgress } from "./mistakeStatus";
import type { Streak } from "./streak";

/*
 * F6 · "Bugünün paketi" ekran modeli (6 Aralık 2026). dailyPack() kalan işi
 * verir; bitirilen iş paketten düşer. Bu modül bugünün bitmiş işlerini yalnız
 * kanıttan geri kurar, böylece halka ve toplam süre gün boyunca tutarlı kalır:
 *  - soru tekrarı ve onarım: bugün cevaplı bir denemesi var (mühürlense de
 *    mühürlenmese de; mühürlenmeyen aşama yarın kısa onarım olarak açılır);
 *  - konu tekrarı: bugün kaydedilmiş tekrar kaydı (konu tekrarının tek kaydı);
 *  - yeni konu: bugün o konunun derslerinde cevaplı bir öğrenme oturumu var.
 *    Yalnız elle işaretlenen konu halkayı doldurmaz;
 *  - açık hata: bugünden önce açık olan bir hata bugün yardımsız doğru çözüldü.
 * Hiçbir şey saklanmaz.
 */
export type TodayItem = DailyPackItem & { done: boolean };
export type TodayPlan = {
  date: string;
  blocked: boolean;
  pack: DailyPack;
  items: TodayItem[];
  /** Bitmiş ve kalan işlerin toplam tahmini dakikası. */
  minutes: number;
  doneCount: number;
  next?: TodayItem;
  /** Açık gün, kalan iş yok. */
  complete: boolean;
};

/** Bugünden önce açık olup bugün yardımsız doğru çözülen hatalı sorular. */
export function mistakesRepairedOn(state: AppState, day: string): string[] {
  const latest = new Map<string, AppState["sessions"][number]>();
  for (const s of state.sessions) {
    if (s.date >= day) continue;
    for (const r of s.responses) {
      if (r.correct && !r.assisted) continue;
      const known = latest.get(r.questionId);
      if (!known || s.finishedAt > known.finishedAt) latest.set(r.questionId, s);
    }
  }
  const out: string[] = [];
  for (const [questionId, mistake] of latest) {
    const retry = repairProgress(state.sessions, mistake, questionId, state.examSessions).retry;
    if (retry?.day === day) out.push(questionId);
  }
  return out;
}

function doneToday(state: AppState, today: string): TodayItem[] {
  const out: TodayItem[] = [];
  for (const outcome of reviewOutcomes(state, today).values()) {
    const attempt = outcome.attempts.find((a) => a.date === today);
    if (!attempt) continue;
    out.push({
      kind: attempt.repair ? "repair" : "review",
      id: outcome.reviewId,
      title: lessonById(outcome.lessonId)?.title.tr ?? outcome.lessonId,
      minutes: REVIEW_MINUTES,
      lessonId: outcome.lessonId,
      reviewId: outcome.reviewId,
      reviewKind: "questions",
      stage: outcome.stage,
      originalDueDate: outcome.originalDueDate,
      done: true,
    });
  }
  for (const r of state.theoryReviewCompletions)
    if (r.completedDate === today)
      out.push({
        kind: "review",
        id: `theory:${r.topicId}:${r.anchorDate}:d${r.stage}`,
        title: studyTopicById(r.topicId)?.title ?? r.topicId,
        minutes: REVIEW_MINUTES,
        topicId: r.topicId,
        reviewKind: "theory",
        stage: r.stage,
        done: true,
      });
  const studied = new Set(
    state.sessions
      .filter((s) => s.date === today && !s.reviewId && s.kind !== "review" && s.responses.length > 0)
      .map((s) => lessonTopic[s.lessonId])
      .filter(Boolean),
  );
  const theory = completionDates(state, "theory");
  const questions = completionDates(state, "questions");
  for (const topicId of studied) {
    const t = theory.get(topicId) === today,
      q = questions.get(topicId) === today;
    if (!t && !q) continue;
    const e = topicEstimate(topicId);
    out.push({
      kind: "topic",
      id: `topic:${topicId}`,
      title: studyTopicById(topicId)?.title ?? topicId,
      minutes: t && q ? e.total : t ? e.theory : e.questions,
      topicId,
      part: t && q ? "full" : t ? "theory" : "questions",
      done: true,
    });
  }
  const repaired = mistakesRepairedOn(state, today);
  if (repaired.length)
    out.push({
      kind: "mistakes",
      id: "mistakes:done",
      title: `${repaired.length} hata onarıldı`,
      minutes: repaired.length * REPAIR_MINUTES_PER_QUESTION,
      questionIds: repaired,
      done: true,
    });
  const order = { review: 0, repair: 1, mistakes: 2, topic: 3 } as const;
  return out.sort((a, b) => order[a.kind] - order[b.kind]);
}

export function todayPlan(state: AppState, today = localDate()): TodayPlan {
  const pack = dailyPack(state, today);
  const done = pack.blocked ? [] : doneToday(state, today);
  const pending: TodayItem[] = pack.items.map((i) => ({ ...i, done: false }));
  const items = [...done, ...pending];
  return {
    date: today,
    blocked: pack.blocked,
    pack,
    items,
    minutes: items.reduce((s, i) => s + i.minutes, 0),
    doneCount: done.length,
    next: pending[0],
    complete: !pack.blocked && !pending.length,
  };
}

/** Yarın açılacak iş (bugünün kaydıyla). */
export function tomorrowPack(state: AppState, today = localDate()): DailyPack {
  return dailyPack(state, addDays(today, 1));
}

/**
 * Elle işaretlenen eski konuların açılmamış konu tekrarları bugünün süresini
 * doldurup yeni konuyu erteliyorsa, bekleyen bu tekrarların sayısı; yoksa 0.
 */
export function manualTheoryBacklog(state: AppState, pack: DailyPack, today = localDate()): number {
  if (pack.blocked || pack.items.some((i) => i.kind === "topic")) return 0;
  const manual = new Set(Object.entries(state.topicProgress).filter(([, v]) => v.theory).map(([id]) => id));
  const waiting = openPerformanceReviews(state, today).filter(
    (e) => e.kind === "theory" && (e.dueDate ?? e.targetDate) <= today && e.topicId && manual.has(e.topicId),
  ).length;
  const theoryInPack = pack.items.filter((i) => i.kind === "review" && i.reviewKind === "theory").length;
  return waiting >= 2 && theoryInPack + pack.deferredReviews > 0 ? waiting : 0;
}

/* Aion'un Bugün cümlesi: duruma göre küçük bir havuzdan, güne bağlı ve
   kararlı seçilir. Suçlama, puan vaadi ya da "geride kaldın" dili yok. */
export type AionSituation = "rest" | "done" | "first" | "returning" | "reviews" | "exam" | "streak" | "default";
export const AION_LINES: Record<AionSituation, readonly string[]> = {
  rest: [
    "Bugün dinlenme günün. Dinlenmek de öğrenmenin parçası.",
    "Kapalı gün, kapalı defter. Yarın taze bir kafayla devam ederiz.",
    "Bugün plan sana mola veriyor. İstersen yine de birkaç soruya bakabilirsin.",
  ],
  done: [
    "Bugünün paketi tamam. Beynin şimdi bunları yerleştiriyor.",
    "Hepsi bitti! Yarın kaldığımız yerden sakin sakin devam.",
    "Bugünlük harika iş. Kalan zaman senin.",
  ],
  first: [
    "Merhaba! İlk konuyu birlikte açalım, gerisi kendiliğinden gelir.",
    "Hoş geldin. Küçük bir ilk adım yeter, gerisini ben sıralarım.",
    "Bugün ilk gün. Tek bir konuyla başlamak bile çok şey.",
  ],
  returning: [
    "Tekrar hoş geldin! Kaldığımız yerden, telaşsız devam.",
    "Seni gördüğüme sevindim. Bugün küçük bir paketle ısınalım.",
    "Ara vermek sorun değil. Plan zaten bugünden yeniden kuruldu.",
  ],
  reviews: [
    "Önce hatırlayalım: tekrarlar bilgiyi kalıcı yapan kısım.",
    "Bugün eski bir konuyu yeniden çağırma günü. Hatırlamak kası güçlendirir.",
    "Tekrarlar sırada. Unuttuğun yer olursa onarım da hazır.",
  ],
  exam: [
    "Sınav yaklaşıyor. Her gün küçük bir paket, en sağlam hazırlık.",
    "Sakin ve düzenli: bugünün paketi yeter.",
    "Yeni konu kadar tekrar da değerli. Bugünün sırası hazır.",
  ],
  streak: [
    "Seri sürüyor. Her gün küçük bir kanıt yeter.",
    "Her gün bir kanıt, adım adım ilerleme.",
    "Ritmin güzel. Sıradaki adım hazır.",
  ],
  default: [
    "Bugünün paketi hazır. Sırayla gidelim.",
    "Bir konu, birkaç soru, biraz tekrar. Bugün bu kadar yeter.",
    "Her doğru adım bir keşif. Hazır olduğunda başlayalım.",
  ],
};
const EXAM_CLOSE_DAYS = 30;

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function aionSituation(
  state: AppState,
  plan: Pick<TodayPlan, "blocked" | "complete" | "items" | "doneCount">,
  s: Pick<Streak, "status" | "current" | "daysSinceEvidence" | "lastEvidenceBefore">,
  today: string,
): AionSituation {
  if (plan.blocked) return "rest";
  if (plan.complete && plan.doneCount > 0) return "done";
  if (!state.sessions.length && !Object.keys(state.topicProgress).length) return "first";
  if (s.lastEvidenceBefore && s.daysSinceEvidence >= 3 && s.status !== "today") return "returning";
  if (plan.items.some((i) => !i.done && (i.kind === "review" || i.kind === "repair"))) return "reviews";
  const exam = state.settings.examDate;
  if (exam && exam >= today && exam <= addDays(today, EXAM_CLOSE_DAYS)) return "exam";
  if (s.current > 0) return "streak";
  return "default";
}

/** Güne ve duruma göre kararlı tek cümle. */
export function aionLine(situation: AionSituation, today: string): string {
  const pool = AION_LINES[situation];
  return pool[hash(`${today}:${situation}`) % pool.length];
}
