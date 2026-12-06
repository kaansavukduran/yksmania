import type { AppState } from "./model";
import { addDays, localDate } from "./scheduler";
import { completionDates, lessonTopic, studyTopics } from "./studyPlan";
import { reviewOutcomes, theoryReviewKey } from "./learningReviews";
import { reviewStages } from "./model";
// Exam sittings (mixed or not) count for independence and delayed recall like
// any study sitting; only mixed contexts count for transfer.

/*
 * F4 · Konu ustalığı (5 Aralık 2026). Saf seçiciler; hiçbir şey saklanmaz.
 * Zincir, yalnız kayıtlı kanıttan (çalışma oturumları, bitmiş denemeler,
 * tekrar oturumları) türetilir:
 *   explained   – teori oturumla tamamlandı ya da konuda en az bir cevap var
 *                 (yardımlı cevap da). Elle "Konuyu çalıştım" işareti en çok
 *                 bu basamağı verir ve manualOnly ile ayrılır.
 *   independent – tek oturumda bu konunun ≥ 5 cevabında yardımsız doğru ≥ %80.
 *   delayed     – ilk kanıtlı çalışmadan ≥ 6 gün sonra (7. gün ve sonrası),
 *                 tek oturumda ≥ 3 cevapta yardımsız doğru ≥ %70.
 *   transfer    – karma bağlamda (akıllı oturum, karma deneme, yıldız
 *                 alıştırması) bu konunun cevaplarında, birikimli olarak
 *                 ≥ 2 yardımsız doğru ve yardımsız doğru oranı ≥ %70.
 * Basamak, art arda kazanılan en yüksek halkadır. "fading": bu konunun
 * mühürlenmemiş/tamamlanmamış bir tekrarının vadesi bugünden önce.
 * İçe aktarma, süre ve elle işaret kanıt değildir.
 */
export type MasteryStage = "none" | "explained" | "independent" | "delayed" | "transfer";
export const MASTERY_STAGES: readonly MasteryStage[] = ["none", "explained", "independent", "delayed", "transfer"];
export const MASTERY_LABEL: Record<MasteryStage, string> = {
  none: "Başlanmadı",
  explained: "Anlatıldı",
  independent: "Bağımsız",
  delayed: "Kalıcı",
  transfer: "Transfer",
};
export const INDEPENDENT_MIN_ANSWERS = 5;
export const INDEPENDENT_RATIO = 0.8;
export const DELAYED_MIN_DAYS = 6;
export const DELAYED_MIN_ANSWERS = 3;
export const DELAYED_RATIO = 0.7;
export const TRANSFER_MIN_UNAIDED = 2;
export const TRANSFER_RATIO = 0.7;

export type AnswerContext = "learn" | "review" | "manual" | "exam" | "mixed";
export type TopicAnswer = {
  topicId: string;
  questionId: string;
  /** Oturum ya da deneme kimliği. */
  sitting: string;
  date: string;
  /** Kronolojik sıralama anahtarı (ms). */
  at: number;
  correct: boolean;
  assisted: boolean;
  confidence?: "low" | "medium" | "high";
  context: AnswerContext;
};
export type TopicMastery = {
  topicId: string;
  subjectId: string;
  title: string;
  order: number;
  stage: MasteryStage;
  /** 0 (none) … 4 (transfer). */
  level: number;
  /** Basamak kanıttan doğduysa true; yalnız elle işaret varsa false. */
  evidenceBased: boolean;
  manualOnly: boolean;
  dates: { explained?: string; independent?: string; delayed?: string; transfer?: string };
  /** İlk kanıtlı çalışma günü (elle işaret hariç). */
  firstStudied?: string;
  answered: number;
  unaidedCorrect: number;
  /** Bütün cevaplarda yardımsız doğru oranı; cevap yoksa null. */
  accuracy: number | null;
  /** "Eminim" deyip yanlış/yardımlı cevaplanan ve sonra yardımsız doğru çözülmemiş sorular. */
  confidentWrong: number;
  fading: boolean;
  /** Tamamlanmamış en yakın tekrar vadesi. */
  nextReviewDate?: string;
  overdueReviews: number;
};

// Local calendar day of an exam timestamp, like study sessions store dates.
const isoDay = (ms: number) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const ordinal = (day: string) => Math.floor(Date.parse(day + "T12:00:00Z") / 86400000);

/** Karma bağlam: karma deneme, akıllı oturum ya da yıldız alıştırması. */
export function isMixedExam(exam: { id: string; kind: string }): boolean {
  return exam.kind === "mixed" || /:smart-/.test(exam.id) || /:stars-/.test(exam.id);
}

/** Konuya bağlanan bütün kayıtlı cevaplar, kronolojik. */
export function topicAnswers(state: AppState): TopicAnswer[] {
  const out: TopicAnswer[] = [];
  for (const s of state.sessions) {
    const topicId = lessonTopic[s.lessonId];
    if (!topicId) continue;
    const at = Date.parse(s.finishedAt) || Date.parse(s.date + "T12:00:00Z");
    for (const r of s.responses)
      out.push({
        topicId,
        questionId: r.questionId,
        sitting: s.id,
        date: s.date,
        at,
        correct: r.correct,
        assisted: r.assisted,
        confidence: r.confidence,
        context: s.kind,
      });
  }
  for (const e of state.examSessions) {
    const mixed = isMixedExam(e);
    const date = isoDay(e.finishedAt);
    e.items.forEach((item, i) => {
      const topicId = lessonTopic[item.lessonId];
      const answer = e.answers[i];
      if (!topicId || answer === null || answer === undefined) return;
      out.push({
        topicId,
        questionId: item.id,
        sitting: e.id,
        date,
        at: e.finishedAt,
        correct: answer === item.answer,
        assisted: (e.helpLevels?.[i] ?? 0) > 0,
        context: mixed ? "mixed" : "exam",
      });
    });
  }
  return out.sort((a, b) => a.at - b.at || a.sitting.localeCompare(b.sitting));
}

type ReviewDue = { due: string; done: boolean };
function reviewDueByTopic(state: AppState, today: string): Map<string, ReviewDue[]> {
  const map = new Map<string, ReviewDue[]>();
  const add = (topicId: string | undefined, row: ReviewDue) => {
    if (!topicId) return;
    const list = map.get(topicId) ?? [];
    list.push(row);
    map.set(topicId, list);
  };
  const outcomes = reviewOutcomes(state, today);
  for (const r of state.reviews) {
    const o = outcomes.get(r.id)!;
    add(lessonTopic[r.lessonId], { due: o.dueDate, done: o.status === "sealed" });
  }
  const theoryDone = new Set(
    state.theoryReviewCompletions.map((r) => theoryReviewKey(r.topicId, r.anchorDate, r.stage)),
  );
  for (const [topicId, anchor] of completionDates(state, "theory"))
    for (const stage of reviewStages)
      add(topicId, { due: addDays(anchor, stage - 1), done: theoryDone.has(theoryReviewKey(topicId, anchor, stage)) });
  return map;
}

/** Oturumla (elle işaret değil) teori tamamlanma günleri. */
function sessionTheoryDates(state: AppState): Map<string, string> {
  return completionDates({ ...state, topicProgress: {} }, "theory");
}

function computeTopic(
  topic: (typeof studyTopics)[number],
  answers: readonly TopicAnswer[],
  theoryBySession: string | undefined,
  manual: { theory?: string; questions?: string } | undefined,
  reviews: readonly ReviewDue[],
  today: string,
): TopicMastery {
  const dates: TopicMastery["dates"] = {};
  const firstAnswer = answers[0]?.date;
  const firstStudied = [theoryBySession, firstAnswer].filter((d): d is string => !!d).sort()[0];
  const manualDate = [manual?.theory, manual?.questions].filter((d): d is string => !!d).sort()[0];
  if (firstStudied) dates.explained = firstStudied;
  // Sittings, in order of first answer.
  const sittings = new Map<string, TopicAnswer[]>();
  for (const a of answers) {
    const list = sittings.get(a.sitting) ?? [];
    list.push(a);
    sittings.set(a.sitting, list);
  }
  const unaided = (rows: readonly TopicAnswer[]) => rows.filter((r) => r.correct && !r.assisted).length;
  if (firstStudied)
    for (const rows of sittings.values()) {
      if (!dates.independent && rows.length >= INDEPENDENT_MIN_ANSWERS && unaided(rows) / rows.length >= INDEPENDENT_RATIO)
        dates.independent = rows[0].date;
      if (
        !dates.delayed &&
        ordinal(rows[0].date) - ordinal(firstStudied) >= DELAYED_MIN_DAYS &&
        rows.length >= DELAYED_MIN_ANSWERS &&
        unaided(rows) / rows.length >= DELAYED_RATIO
      )
        dates.delayed = rows[0].date;
    }
  let mixedN = 0,
    mixedOk = 0;
  for (const a of answers) {
    if (a.context !== "mixed") continue;
    mixedN++;
    if (a.correct && !a.assisted) mixedOk++;
    if (!dates.transfer && mixedOk >= TRANSFER_MIN_UNAIDED && mixedOk / mixedN >= TRANSFER_RATIO) dates.transfer = a.date;
  }
  let stage: MasteryStage = "none";
  if (dates.explained) {
    stage = "explained";
    if (dates.independent) {
      stage = "independent";
      if (dates.delayed) {
        stage = "delayed";
        if (dates.transfer) stage = "transfer";
      }
    }
  }
  const manualOnly = stage === "none" && !!manualDate;
  if (manualOnly) {
    stage = "explained";
    dates.explained = manualDate;
  }
  // Drop dates of links the chain has not reached, so the UI never shows them.
  const level = MASTERY_STAGES.indexOf(stage);
  if (level < 2) delete dates.independent;
  if (level < 3) delete dates.delayed;
  if (level < 4) delete dates.transfer;
  // Unresolved confident mistakes: latest answer per question decides.
  const latest = new Map<string, TopicAnswer[]>();
  for (const a of answers) latest.set(a.questionId, [...(latest.get(a.questionId) ?? []), a]);
  let confidentWrong = 0;
  for (const rows of latest.values()) {
    const lastOk = rows.findLastIndex((r) => r.correct && !r.assisted);
    if (rows.some((r, i) => i > lastOk && r.confidence === "high" && !(r.correct && !r.assisted))) confidentWrong++;
  }
  const open = reviews.filter((r) => !r.done).map((r) => r.due).sort();
  const overdue = open.filter((d) => d < today).length;
  const ok = unaided(answers);
  return {
    topicId: topic.id,
    subjectId: topic.subjectId,
    title: topic.title,
    order: topic.order,
    stage,
    level,
    evidenceBased: stage !== "none" && !manualOnly,
    manualOnly,
    dates,
    firstStudied,
    answered: answers.length,
    unaidedCorrect: ok,
    accuracy: answers.length ? ok / answers.length : null,
    confidentWrong,
    fading: overdue > 0,
    nextReviewDate: open[0],
    overdueReviews: overdue,
  };
}

/** Bütün plan konularının ustalığı, plan sırasıyla. */
export function masteryMap(state: AppState, today = localDate()): Map<string, TopicMastery> {
  const byTopic = new Map<string, TopicAnswer[]>();
  for (const a of topicAnswers(state)) {
    const list = byTopic.get(a.topicId) ?? [];
    list.push(a);
    byTopic.set(a.topicId, list);
  }
  const theory = sessionTheoryDates(state);
  const reviews = reviewDueByTopic(state, today);
  const map = new Map<string, TopicMastery>();
  for (const topic of studyTopics)
    map.set(
      topic.id,
      computeTopic(topic, byTopic.get(topic.id) ?? [], theory.get(topic.id), state.topicProgress[topic.id], reviews.get(topic.id) ?? [], today),
    );
  return map;
}

/** Tek konunun ustalığı; bilinmeyen konu için undefined. */
export function topicMastery(state: AppState, topicId: string, today = localDate()): TopicMastery | undefined {
  return masteryMap(state, today).get(topicId);
}

export type MasteryRollup = {
  total: number;
  /** Basamak başına konu sayısı (elle işaretli "explained" dahil). */
  counts: Record<MasteryStage, number>;
  /** Yalnız elle işaretle "explained" görünen konular. */
  manualOnly: number;
  fading: number;
  /** Ortalama basamak / 4, 0–1 (elle işaretler 0 sayılır). */
  score: number;
};
export type SubjectMastery = MasteryRollup & { subjectId: string };

function rollup(rows: readonly TopicMastery[]): MasteryRollup {
  const counts = Object.fromEntries(MASTERY_STAGES.map((s) => [s, 0])) as Record<MasteryStage, number>;
  let manualOnly = 0,
    fading = 0,
    levels = 0;
  for (const r of rows) {
    counts[r.stage]++;
    if (r.manualOnly) manualOnly++;
    else levels += r.level;
    if (r.fading) fading++;
  }
  return { total: rows.length, counts, manualOnly, fading, score: rows.length ? levels / (rows.length * 4) : 0 };
}

/** Ders bazında özet, plandaki ilk görünüş sırasıyla. */
export function subjectMastery(state: AppState, today = localDate(), map = masteryMap(state, today)): SubjectMastery[] {
  const groups = new Map<string, TopicMastery[]>();
  for (const m of map.values()) groups.set(m.subjectId, [...(groups.get(m.subjectId) ?? []), m]);
  return [...groups].map(([subjectId, rows]) => ({ subjectId, ...rollup(rows) }));
}

export function overallMastery(state: AppState, today = localDate(), map = masteryMap(state, today)): MasteryRollup {
  return rollup([...map.values()]);
}

export type WeakReason = "confident-wrong" | "fading" | "low-accuracy" | "not-independent" | "not-delayed" | "not-transfer";
export type WeakTopic = TopicMastery & { reasons: WeakReason[]; recentAccuracy: number | null };
export const RECENT_WINDOW = 20;

/**
 * En zayıf konular. Yalnız cevabı olan konular. Sıra: çözülmemiş "Eminim"
 * yanlışları çok olan önce (güven verisi), sonra vadesi geçmiş tekrar,
 * sonra düşük basamak, sonra son 20 cevaptaki düşük yardımsız doğru oranı,
 * sonra plan sırası. Transfer basamağında, temiz ve güncel konular listelenmez.
 */
export function weakestTopics(state: AppState, today = localDate(), limit = 10, map = masteryMap(state, today)): WeakTopic[] {
  const recent = new Map<string, TopicAnswer[]>();
  for (const a of topicAnswers(state)) recent.set(a.topicId, [...(recent.get(a.topicId) ?? []), a].slice(-RECENT_WINDOW));
  const rows: WeakTopic[] = [];
  for (const m of map.values()) {
    const answers = recent.get(m.topicId);
    if (!answers?.length) continue;
    const recentAccuracy = answers.filter((a) => a.correct && !a.assisted).length / answers.length;
    const reasons: WeakReason[] = [];
    if (m.confidentWrong > 0) reasons.push("confident-wrong");
    if (m.fading) reasons.push("fading");
    if (recentAccuracy < DELAYED_RATIO) reasons.push("low-accuracy");
    if (m.level < 2) reasons.push("not-independent");
    else if (m.level < 3) reasons.push("not-delayed");
    else if (m.level < 4) reasons.push("not-transfer");
    if (!reasons.length) continue;
    rows.push({ ...m, reasons, recentAccuracy });
  }
  return rows
    .sort(
      (a, b) =>
        b.confidentWrong - a.confidentWrong ||
        Number(b.fading) - Number(a.fading) ||
        a.level - b.level ||
        (a.recentAccuracy ?? 1) - (b.recentAccuracy ?? 1) ||
        a.order - b.order,
    )
    .slice(0, Math.max(0, limit));
}
