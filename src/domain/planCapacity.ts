import { THEORY_DEADLINE, type AppState, type ReviewStage } from "./model";
import { addDays, formatDate, isBlocked, localDate } from "./scheduler";
import { completionDates, studyTopics, topicLessons } from "./studyPlan";
import { openPerformanceReviews, type LearningReview } from "./learningReviews";
import { openMistakeIds } from "./smartSession";

/*
 * F4 · Kapasiteye bağlı plan (5 Aralık 2026). studyPlan() aynen çalışmaya
 * devam eder; bu modül yanına gelen yeni API'dir.
 *  - Günlük bütçe = settings.dailyMinutes. Kapalı gün bütçesi 0.
 *  - Sıra: önce vadesi gelen tekrarlar (her biri REVIEW_MINUTES), sonra
 *    onarımlar (soru başına REPAIR_MINUTES_PER_QUESTION, en az 5 dk), sonra
 *    plan sırasıyla yeni konular, tahmini dakikalarıyla.
 *  - Yeni konu, gelecekteki tekrar yükünü de getirir: 3., 7. ve 21. günde
 *    teori hatırlaması ve her soru seti için birer REVIEW_MINUTES (mevcut
 *    tekrar takviminin saydığı kayıtların aynısı).
 *  - Sığmayan tekrar ertesi güne kayar; yeni konu bütçeye sığmazsa başlamaz.
 *    Bir günden uzun konu ancak o gün başka yeni konu yokken ve bütçenin en
 *    az yarısı boşken başlar (overflow).
 *  - Borç yok: kaçırılan günler biriktirilmez, plan bugünden ve gerçek
 *    imleçten (tamamlanmamış ilk konudan) başlar.
 *  - Hedefe yetişmiyorsa bunu söyler: hangi gün bitebileceğini ve hedef için
 *    günde kaç dakika gerektiğini (5 dk adımla, en çok 600) verir.
 */
export const REVIEW_MINUTES = 10;
export const REPAIR_MINUTES_PER_QUESTION = 2;
export const REPAIR_MIN_MINUTES = 5;
export const QUESTION_MINUTES = 1.5;
export const PACK_REPAIR_CAP = 3;
export const PACK_MISTAKE_QUESTIONS = 5;
const MAX_DAILY_MINUTES = 600;
const MIN_DAILY_MINUTES = 10;

export const repairMinutes = (questions: number) =>
  Math.max(REPAIR_MIN_MINUTES, questions * REPAIR_MINUTES_PER_QUESTION);

export type TopicEstimate = {
  topicId: string;
  /** Konu derslerinin toplam tahmini süresi (Lesson.minutes toplamı). */
  total: number;
  theory: number;
  questions: number;
  lessonIds: string[];
};
/** Bir plan konusunun tahmini dakikaları: soru kısmı soru başına 1,5 dk, kalanı teori. */
export function topicEstimate(topicId: string): TopicEstimate {
  const lessons = topicLessons(topicId);
  const total = lessons.reduce((sum, l) => sum + l.minutes, 0) || 30;
  let questions = Math.round(lessons.reduce((sum, l) => sum + l.questions.length, 0) * QUESTION_MINUTES);
  if (questions >= total) questions = Math.round(total / 2);
  return { topicId, total, theory: Math.max(5, total - questions), questions, lessonIds: lessons.map((l) => l.id) };
}

export type PlanTopic = {
  topicId: string;
  title: string;
  subjectId: string;
  part: "full" | "theory" | "questions";
  minutes: number;
  lessonIds: string[];
  /** Bu kısmın her tekrar aşamasında getireceği tekrar kaydı sayısı. */
  reviewUnits: number;
};
/** Plan sırasıyla kalan konular ve kalan kısımları (gerçek imleç). */
export function remainingTopics(state: AppState): PlanTopic[] {
  const theory = completionDates(state, "theory");
  const questions = completionDates(state, "questions");
  const out: PlanTopic[] = [];
  for (const topic of studyTopics) {
    const t = theory.has(topic.id),
      q = questions.has(topic.id);
    if (t && q) continue;
    const e = topicEstimate(topic.id);
    const part = !t && !q ? "full" : !t ? "theory" : "questions";
    out.push({
      topicId: topic.id,
      title: topic.title,
      subjectId: topic.subjectId,
      part,
      minutes: part === "full" ? e.total : part === "theory" ? e.theory : e.questions,
      lessonIds: e.lessonIds,
      reviewUnits: (part !== "questions" ? 1 : 0) + (part !== "theory" ? e.lessonIds.length : 0),
    });
  }
  return out;
}

/** Bugün zaten yapılan işin tahmini dakikası (bütçeden düşülür). */
export function minutesUsedOn(state: AppState, day: string): number {
  let used = 0;
  const theory = completionDates(state, "theory");
  const questions = completionDates(state, "questions");
  for (const topic of studyTopics) {
    const t = theory.get(topic.id) === day,
      q = questions.get(topic.id) === day;
    if (!t && !q) continue;
    const e = topicEstimate(topic.id);
    used += t && q ? e.total : t ? e.theory : e.questions;
  }
  const reviewIds = new Set(state.reviews.map((r) => r.id));
  for (const s of state.sessions)
    if (s.date === day && s.reviewId && reviewIds.has(s.reviewId))
      used += REVIEW_MINUTES;
  used += state.theoryReviewCompletions.filter((r) => r.completedDate === day).length * REVIEW_MINUTES;
  return used;
}

const entryMinutes = (e: LearningReview) =>
  e.status === "repair" && e.repairQuestionIds?.length ? repairMinutes(e.repairQuestionIds.length) : REVIEW_MINUTES;
/** Tamamlanmamış tekrarlar (performans kuralıyla), vadesiyle. */
function openReviewEntries(state: AppState, today: string) {
  return openPerformanceReviews(state, today);
}

export type CapacityDay = {
  date: string;
  blocked: boolean;
  budget: number;
  reviewMinutes: number;
  reviewCount: number;
  repairMinutes: number;
  newMinutes: number;
  topics: { topicId: string; title: string; minutes: number; part: PlanTopic["part"] }[];
  /** Sığmayıp ertesi güne kalan tekrar sayısı. */
  carriedReviews: number;
  /** Bir günden uzun konu bütçeyi aştı. */
  overflow: boolean;
};
export type CapacityStatus = "complete" | "on-track" | "over-capacity" | "unavailable" | "overdue";
export type CapacityPlan = {
  today: string;
  deadline: string;
  dailyMinutes: number;
  usedToday: number;
  remainingTopics: number;
  remainingMinutes: number;
  /** Kalan konuların getireceği tahmini tekrar dakikası. */
  projectedReviewMinutes: number;
  /** Mevcut açık tekrar ve onarımların dakikası. */
  openReviewMinutes: number;
  days: CapacityDay[];
  /** Son yeni konunun başlayacağı gün (bu günlük dakikayla); ufkun ötesindeyse null. */
  finishDate: string | null;
  feasible: boolean;
  /** Hedefe yetişmek için gereken en az günlük dakika (5 dk adım); 600 de yetmezse null. */
  requiredDailyMinutes: number | null;
  status: CapacityStatus;
  message: string;
};

type Pending = { due: string; minutes: number; repair: boolean };
type SimResult = { finishDate: string | null; days: CapacityDay[] };

function simulate(
  state: AppState,
  today: string,
  dailyMinutes: number,
  topics: readonly PlanTopic[],
  open: readonly Pending[],
  usedToday: number,
  until: string,
  record: boolean,
): SimResult {
  const future = new Map<string, Pending[]>();
  let carry: Pending[] = [];
  for (const p of [...open].sort((a, b) => a.due.localeCompare(b.due))) {
    if (p.due <= today) carry.push(p);
    else future.set(p.due, [...(future.get(p.due) ?? []), p]);
  }
  const days: CapacityDay[] = [];
  let cursor = 0;
  let finishDate: string | null = topics.length ? null : today;
  for (let day = today; day <= until; day = addDays(day, 1)) {
    const arriving = future.get(day);
    if (arriving) {
      carry = carry.concat(arriving);
      future.delete(day);
    }
    const blocked = isBlocked(day, state.settings);
    const budget = blocked ? 0 : Math.max(0, dailyMinutes - (day === today ? usedToday : 0));
    let used = 0,
      reviewMinutes = 0,
      reviewCount = 0,
      repairMin = 0;
    const left: Pending[] = [];
    for (const p of carry) {
      if (left.length || used + p.minutes > budget) left.push(p);
      else {
        used += p.minutes;
        if (p.repair) repairMin += p.minutes;
        else {
          reviewMinutes += p.minutes;
          reviewCount++;
        }
      }
    }
    carry = left;
    const placed: CapacityDay["topics"] = [];
    let overflow = false;
    while (!blocked && cursor < topics.length) {
      const t = topics[cursor];
      const room = budget - used;
      const fits = t.minutes <= room;
      const oversized = t.minutes > dailyMinutes && !placed.length && room >= dailyMinutes / 2;
      if (!fits && !oversized) break;
      if (!fits) overflow = true;
      placed.push({ topicId: t.topicId, title: t.title, minutes: t.minutes, part: t.part });
      used += t.minutes;
      cursor++;
      for (const stage of [3, 7, 21] as ReviewStage[]) {
        const due = addDays(day, stage - 1);
        const rows = future.get(due) ?? [];
        for (let i = 0; i < t.reviewUnits; i++) rows.push({ due, minutes: REVIEW_MINUTES, repair: false });
        future.set(due, rows);
      }
      if (cursor === topics.length) finishDate = day;
    }
    if (record)
      days.push({
        date: day,
        blocked,
        budget,
        reviewMinutes,
        reviewCount,
        repairMinutes: repairMin,
        newMinutes: placed.reduce((s, t) => s + t.minutes, 0),
        topics: placed,
        carriedReviews: carry.length,
        overflow,
      });
    else if (cursor === topics.length) break;
  }
  return { finishDate, days };
}

const longDate = (day: string) => formatDate(day, "tr", { day: "numeric", month: "long", year: "numeric" });

/**
 * Bugünden itibaren gün gün kapasite planı ve dürüst yetişme raporu.
 * `deadline` varsayılanı sabit teori bitişi (THEORY_DEADLINE), sınav tarihi
 * daha erkense o. `horizonDays` simülasyon ufkudur (varsayılan 730 gün).
 */
export function capacityPlan(
  state: AppState,
  today = localDate(),
  options: { deadline?: string; horizonDays?: number } = {},
): CapacityPlan {
  const deadline =
    options.deadline ??
    (state.settings.examDate && state.settings.examDate < THEORY_DEADLINE ? state.settings.examDate : THEORY_DEADLINE);
  const horizon = addDays(today, Math.max(1, options.horizonDays ?? 730));
  const until = deadline > horizon ? deadline : horizon;
  const topics = remainingTopics(state);
  const entries = openReviewEntries(state, today);
  const open: Pending[] = entries.map((e) => ({
    due: e.dueDate ?? e.targetDate,
    minutes: entryMinutes(e),
    repair: e.status === "repair",
  }));
  const usedToday = minutesUsedOn(state, today);
  const dailyMinutes = state.settings.dailyMinutes;
  const main = simulate(state, today, dailyMinutes, topics, open, usedToday, until, true);
  // Trim trailing days after the deadline once everything new has started.
  const lastDay = main.finishDate && main.finishDate > deadline ? main.finishDate : deadline;
  const days = main.days.filter((d) => d.date <= (lastDay < today ? today : lastDay));
  const meets = (minutes: number) => {
    const r = simulate(state, today, minutes, topics, open, usedToday, deadline < today ? today : deadline, false);
    return r.finishDate !== null && r.finishDate <= deadline;
  };
  let requiredDailyMinutes: number | null = null;
  if (topics.length && deadline >= today) {
    const steps = Math.floor((MAX_DAILY_MINUTES - MIN_DAILY_MINUTES) / 5);
    if (meets(MAX_DAILY_MINUTES)) {
      let lo = 0,
        hi = steps;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (meets(MIN_DAILY_MINUTES + mid * 5)) hi = mid;
        else lo = mid + 1;
      }
      requiredDailyMinutes = MIN_DAILY_MINUTES + lo * 5;
    }
  } else if (!topics.length) requiredDailyMinutes = 0;
  const finishDate = main.finishDate;
  const feasible = !topics.length || (finishDate !== null && finishDate <= deadline);
  const anyOpenDay = main.days.some((d) => !d.blocked);
  const status: CapacityStatus = !topics.length
    ? "complete"
    : !anyOpenDay
      ? "unavailable"
      : deadline < today
        ? "overdue"
        : feasible
          ? "on-track"
          : "over-capacity";
  const reach = finishDate ? `${longDate(finishDate)} günü` : "iki yıl içinde hiçbir gün";
  const message =
    status === "complete"
      ? "Plandaki bütün konular çalışıldı. Kalan iş tekrarlar."
      : status === "unavailable"
        ? "Uygun gün yok. Kapalı günleri gözden geçir."
        : status === "overdue"
          ? `Hedef tarih geçti. Günde ${dailyMinutes} dakikayla son yeni konu ${reach} başlar.`
          : status === "on-track"
            ? `Günde ${dailyMinutes} dakikayla son yeni konu ${reach} başlar. Hedef: ${longDate(deadline)}.`
            : `Günde ${dailyMinutes} dakika ${longDate(deadline)} hedefine yetmez. Bu hızla son yeni konu ${reach} başlar. ${
                requiredDailyMinutes !== null
                  ? `Hedef için günde en az ${requiredDailyMinutes} dakika gerekir.`
                  : `Günde ${MAX_DAILY_MINUTES} dakika bile yetmez.`
              }`;
  return {
    today,
    deadline,
    dailyMinutes,
    usedToday,
    remainingTopics: topics.length,
    remainingMinutes: topics.reduce((s, t) => s + t.minutes, 0),
    projectedReviewMinutes: topics.reduce((s, t) => s + t.reviewUnits * 3 * REVIEW_MINUTES, 0),
    openReviewMinutes: open.reduce((s, p) => s + p.minutes, 0),
    days,
    finishDate,
    feasible,
    requiredDailyMinutes,
    status,
    message,
  };
}

export type DailyPackItem = {
  kind: "review" | "repair" | "mistakes" | "topic";
  /** Kararlı anahtar: tekrar kimliği, "mistakes" ya da "topic:<id>". */
  id: string;
  title: string;
  minutes: number;
  topicId?: string;
  subjectId?: string;
  lessonId?: string;
  /** Soru tekrarı ve onarımda reviewQuestionOrder ile açılacak tekrar. */
  reviewId?: string;
  reviewKind?: "theory" | "questions";
  stage?: ReviewStage;
  originalDueDate?: string;
  dueDate?: string;
  overdue?: boolean;
  /** Onarım ve hata paketinde sorular. */
  questionIds?: string[];
  part?: PlanTopic["part"];
  lessonIds?: string[];
  overflow?: boolean;
};
export type DailyPack = {
  date: string;
  blocked: boolean;
  dailyMinutes: number;
  usedToday: number;
  budget: number;
  /** Paketteki işlerin toplam tahmini dakikası. */
  minutes: number;
  items: DailyPackItem[];
  /** Vadesi gelmiş ama bugünün bütçesine sığmayan tekrarlar. */
  deferredReviews: number;
  deferredRepairs: number;
  openMistakes: number;
};

/**
 * "Bugünün paketi": vadesi gelen tekrarlar → açık onarımlar (en çok 3 kalem:
 * tekrar onarımları, sonra en çok 5 soruluk hata paketi) → bütçeye sığan
 * sıradaki yeni konu(lar). Kapasite planının bugünkü günüyle aynı kural.
 */
export function dailyPack(state: AppState, today = localDate()): DailyPack {
  const blocked = isBlocked(today, state.settings);
  const usedToday = minutesUsedOn(state, today);
  const dailyMinutes = state.settings.dailyMinutes;
  const budget = blocked ? 0 : Math.max(0, dailyMinutes - usedToday);
  const items: DailyPackItem[] = [];
  let used = 0;
  let deferredReviews = 0,
    deferredRepairs = 0;
  const entries = openReviewEntries(state, today).filter((e) => (e.dueDate ?? e.targetDate) <= today);
  for (const e of entries.filter((e) => e.status !== "repair")) {
    if (used + REVIEW_MINUTES > budget) {
      deferredReviews++;
      continue;
    }
    used += REVIEW_MINUTES;
    items.push({
      kind: "review",
      id: e.id,
      title: e.title,
      minutes: REVIEW_MINUTES,
      topicId: e.topicId,
      lessonId: e.lessonId,
      reviewId: e.kind === "questions" ? e.id : undefined,
      reviewKind: e.kind,
      stage: e.stage,
      originalDueDate: e.originalDueDate ?? e.targetDate,
      dueDate: e.dueDate ?? e.targetDate,
      overdue: (e.dueDate ?? e.targetDate) < today,
    });
  }
  let repairs = 0;
  const inRepair = new Set<string>();
  for (const e of entries.filter((e) => e.status === "repair")) {
    const ids = e.repairQuestionIds ?? [];
    const minutes = repairMinutes(ids.length);
    if (repairs >= PACK_REPAIR_CAP || used + minutes > budget) {
      deferredRepairs++;
      continue;
    }
    repairs++;
    used += minutes;
    ids.forEach((id) => inRepair.add(id));
    items.push({
      kind: "repair",
      id: e.id,
      title: e.title,
      minutes,
      topicId: e.topicId,
      lessonId: e.lessonId,
      reviewId: e.id,
      reviewKind: "questions",
      stage: e.stage,
      originalDueDate: e.originalDueDate ?? e.targetDate,
      dueDate: e.dueDate,
      overdue: (e.dueDate ?? today) < today,
      questionIds: ids,
    });
  }
  const mistakes = blocked ? [] : openMistakeIds(state).filter((id) => !inRepair.has(id));
  if (mistakes.length && repairs < PACK_REPAIR_CAP) {
    const ids = mistakes.slice(0, PACK_MISTAKE_QUESTIONS);
    const minutes = ids.length * REPAIR_MINUTES_PER_QUESTION;
    if (used + minutes <= budget) {
      used += minutes;
      items.push({ kind: "mistakes", id: "mistakes", title: `${ids.length} açık hata`, minutes, questionIds: ids });
    }
  }
  if (!blocked) {
    let placed = 0;
    for (const t of remainingTopics(state)) {
      const room = budget - used;
      const fits = t.minutes <= room;
      const oversized = t.minutes > dailyMinutes && !placed && room >= dailyMinutes / 2;
      if (!fits && !oversized) break;
      placed++;
      used += t.minutes;
      items.push({
        kind: "topic",
        id: `topic:${t.topicId}`,
        title: t.title,
        minutes: t.minutes,
        topicId: t.topicId,
        subjectId: t.subjectId,
        part: t.part,
        lessonIds: t.lessonIds,
        overflow: !fits || undefined,
      });
    }
  }
  return {
    date: today,
    blocked,
    dailyMinutes,
    usedToday,
    budget,
    minutes: items.reduce((s, i) => s + i.minutes, 0),
    items,
    deferredReviews,
    deferredRepairs,
    openMistakes: mistakes.length,
  };
}
