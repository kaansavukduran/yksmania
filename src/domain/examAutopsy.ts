import type { AppState, Session } from "./model";
import type { ExamSession } from "./examModel";
import { examScore, questionStars } from "./exams";
import { EXAM_BLOCKS } from "./examOrder";
import { averageItemMs, PULSE_LIMIT } from "./examPacing";
import { lessonTopic, studyTopicById } from "./studyPlan";
import { mistakeKey, reasonLabel, mistakeReasons } from "./mistakePatterns";

/*
 * Deneme otopsisi. Hepsi kaydedilmiş deneme kaydından (ve gerekiyorsa önceki
 * çalışma oturumlarından) türetilir; böylece eski denemeler de aynı analizi
 * alır. Puan ya da sıralama tahmini yoktur; hiçbir şey yazılmaz, kanıt ya da
 * XP üretmez. Net = doğru − yanlış / 4; kayıp net = yanlış × 1,25 + boş.
 */

type Outcome = "correct" | "wrong" | "blank";

const outcome = (exam: Pick<ExamSession, "items" | "answers">, i: number): Outcome =>
  exam.answers[i] === null ? "blank" : exam.answers[i] === exam.items[i].answer ? "correct" : "wrong";

const net = (correct: number, wrong: number) => correct - wrong / 4;
const lost = (wrong: number, blank: number) => wrong * 1.25 + blank;

export type SectionNet = { id: string; label: string; total: number; correct: number; wrong: number; blank: number; net: number };

/** Karma denemede bölüm (Türkçe, Temel Matematik…), branşta ders bazında net. */
export function sectionNets(exam: Pick<ExamSession, "items" | "answers" | "exam" | "kind">): SectionNet[] {
  const subjectsRows = examScore(exam).subjects;
  if (exam.kind === "mixed") {
    const rows = EXAM_BLOCKS[exam.exam]
      .map((block) => {
        const inBlock = subjectsRows.filter((r) => block.subjects.includes(r.id));
        const correct = inBlock.reduce((n, r) => n + r.correct, 0),
          wrong = inBlock.reduce((n, r) => n + r.wrong, 0),
          blank = inBlock.reduce((n, r) => n + r.blank, 0);
        return { id: block.id, label: block.label, total: correct + wrong + blank, correct, wrong, blank, net: net(correct, wrong) };
      })
      .filter((r) => r.total > 0);
    const known = new Set(EXAM_BLOCKS[exam.exam].flatMap((b) => b.subjects));
    const rest = subjectsRows.filter((r) => !known.has(r.id));
    return [
      ...rows,
      ...rest.map((r) => ({ id: r.id, label: r.subject, total: r.correct + r.wrong + r.blank, correct: r.correct, wrong: r.wrong, blank: r.blank, net: r.net })),
    ];
  }
  return subjectsRows.map((r) => ({ id: r.id, label: r.subject, total: r.correct + r.wrong + r.blank, correct: r.correct, wrong: r.wrong, blank: r.blank, net: r.net }));
}

export type TopicRow = {
  key: string;
  subjectId: string;
  subject: string;
  /** Çalışma planı konusu; eşlemesi olmayan derslerde ders başlığı. */
  topic: string;
  topicId?: string;
  lessonId: string;
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  net: number;
  lost: number;
  accuracy: number;
  /** Yanlış ve boş soru kimlikleri (onarım sprinti için). */
  missedIds: string[];
};

/** Konu (çalışma planı konusu) bazında doğruluk; ders sırası denemedeki sıradır. */
export function topicHeat(exam: Pick<ExamSession, "items" | "answers">): TopicRow[] {
  const rows = new Map<string, TopicRow>();
  exam.items.forEach((item, i) => {
    const topicId = lessonTopic[item.lessonId];
    const topic = topicId ? studyTopicById(topicId) : undefined;
    const key = `${item.subjectId}\u0000${topic ? topicId : `lesson:${item.lessonId}`}`;
    const row =
      rows.get(key) ??
      ({
        key,
        subjectId: item.subjectId,
        subject: item.subjectName,
        topic: topic?.title ?? item.lessonTitle,
        topicId: topic ? topicId : undefined,
        lessonId: item.lessonId,
        total: 0,
        correct: 0,
        wrong: 0,
        blank: 0,
        net: 0,
        lost: 0,
        accuracy: 0,
        missedIds: [],
      } satisfies TopicRow);
    const result = outcome(exam, i);
    row.total++;
    row[result]++;
    if (result !== "correct") row.missedIds.push(item.id);
    row.net = net(row.correct, row.wrong);
    row.lost = lost(row.wrong, row.blank);
    row.accuracy = row.correct / row.total;
    rows.set(key, row);
  });
  return [...rows.values()];
}

/** Konular ders ders gruplanır; grup içinde ve gruplar arasında en çok kayıp önce. */
export function topicGroups(rows: readonly TopicRow[], sort: "lost" | "order") {
  const groups = new Map<string, { subjectId: string; subject: string; lost: number; rows: TopicRow[] }>();
  for (const row of rows) {
    const group = groups.get(row.subjectId) ?? { subjectId: row.subjectId, subject: row.subject, lost: 0, rows: [] };
    group.rows.push(row);
    group.lost += row.lost;
    groups.set(row.subjectId, group);
  }
  const list = [...groups.values()];
  if (sort === "lost") {
    for (const group of list)
      group.rows.sort((a, b) => b.lost - a.lost || a.topic.localeCompare(b.topic, "tr"));
    list.sort((a, b) => b.lost - a.lost);
  }
  return list;
}

/** En çok net kaybettiren konular (kaybı olmayanlar dışarıda). */
export function topLostTopics(exam: Pick<ExamSession, "items" | "answers">, limit = 3): TopicRow[] {
  return topicHeat(exam)
    .filter((row) => row.lost > 0)
    .sort((a, b) => b.lost - a.lost || b.wrong - a.wrong || a.topic.localeCompare(b.topic, "tr"))
    .slice(0, limit);
}

export type DifficultyBand = { id: "kolay" | "orta" | "zor" | "bilinmiyor"; label: string; total: number; correct: number; wrong: number; blank: number };

const BANDS: [DifficultyBand["id"], string, number, number][] = [
  ["kolay", "Kolay (1–3 yıldız)", 1, 3],
  ["orta", "Orta (4–6 yıldız)", 4, 6],
  ["zor", "Zor (7–10 yıldız)", 7, 10],
];

/** Zorluk yıldızı × sonuç. Yıldızı bilinmeyen soru ayrı satırdadır. */
export function difficultyOutcome(
  exam: Pick<ExamSession, "items" | "answers">,
  starsOf: (id: string) => number | undefined = questionStars,
): DifficultyBand[] {
  const bands: DifficultyBand[] = [
    ...BANDS.map(([id, label]) => ({ id, label, total: 0, correct: 0, wrong: 0, blank: 0 })),
    { id: "bilinmiyor", label: "Yıldızı bilinmeyen", total: 0, correct: 0, wrong: 0, blank: 0 },
  ];
  exam.items.forEach((item, i) => {
    const stars = starsOf(item.id);
    const at = stars === undefined ? 3 : BANDS.findIndex(([, , min, max]) => stars >= min && stars <= max);
    const band = bands[at < 0 ? 3 : at];
    band.total++;
    band[outcome(exam, i)]++;
  });
  return bands.filter((b) => b.total > 0);
}

/** Ders 5+ yanıtlı ve %80+ yardımsız doğru bir oturumla ustalaşılmış sayılır (achievements.ts ile aynı kural). */
const mastered = (s: Session) =>
  s.responses.length >= 5 && s.responses.filter((r) => r.correct && !r.assisted).length / s.responses.length >= 0.8;

export type BlankAnalysis = { blank: number; attempted: number; mastered: number; topics: string[] };

/**
 * Boş bırakılan sorular: kaçı daha önce (deneme başlamadan) çalışılmış, kaçı
 * ustalaşılmış konulardandı. Bilinen konuda boş, çoğu zaman süre ya da
 * özgüven sorunudur.
 */
export function blankAnalysis(
  exam: Pick<ExamSession, "items" | "answers" | "startedAt">,
  sessions: readonly Session[],
): BlankAnalysis {
  const before = sessions.filter((s) => (Date.parse(s.finishedAt) || 0) < exam.startedAt);
  const attemptedLessons = new Set(before.map((s) => s.lessonId));
  const masteredLessons = new Set(before.filter(mastered).map((s) => s.lessonId));
  let blank = 0,
    attempted = 0,
    masteredCount = 0;
  const topics = new Set<string>();
  exam.items.forEach((item, i) => {
    if (exam.answers[i] !== null) return;
    blank++;
    if (attemptedLessons.has(item.lessonId)) {
      attempted++;
      topics.add(item.lessonTitle);
    }
    if (masteredLessons.has(item.lessonId)) masteredCount++;
  });
  return { blank, attempted, mastered: masteredCount, topics: [...topics] };
}

export type ErrorSignals = {
  wrong: number;
  /** Öğrencinin Yanlışlarım'da seçtiği neden etiketleri. */
  tags: { id: string; label: string; count: number }[];
  untagged: number;
  /** Süre kaydı varsa: soru başı payın %35'inden kısa sürede verilen yanlışlar. */
  fastWrong: number | null;
  /** Payın 1,5 katından uzun sürede verilen yanlışlar. */
  slowWrong: number | null;
  /** Cevap değişiklikleri kayda yazılmıyor; bu sinyal hesaplanamaz. */
  changesRecorded: false;
};

export const FAST_WRONG_RATIO = 0.35;

export function errorSignals(
  exam: Pick<ExamSession, "id" | "items" | "answers" | "itemMs" | "durationSeconds">,
  explorations: AppState["explorations"],
): ErrorSignals {
  const counts = new Map<string, number>();
  let wrong = 0,
    untagged = 0,
    fast = 0,
    slow = 0;
  const timed = exam.itemMs !== undefined && exam.itemMs.some((ms) => ms > 0);
  const average = averageItemMs(exam);
  exam.items.forEach((item, i) => {
    if (outcome(exam, i) !== "wrong") return;
    wrong++;
    const tag = explorations[mistakeKey(exam.id, item.id)]?.reason;
    if (typeof tag === "string" && mistakeReasons.some((r) => r.id === tag)) counts.set(tag, (counts.get(tag) ?? 0) + 1);
    else untagged++;
    const ms = exam.itemMs?.[i] ?? 0;
    if (timed && ms > 0 && ms < average * FAST_WRONG_RATIO) fast++;
    if (timed && ms > average * PULSE_LIMIT) slow++;
  });
  return {
    wrong,
    tags: [...counts.entries()]
      .map(([id, count]) => ({ id, label: reasonLabel(id), count }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, "tr")),
    untagged,
    fastWrong: timed ? fast : null,
    slowWrong: timed ? slow : null,
    changesRecorded: false,
  };
}

export type TrendPoint = { id: string; at: number; net: number; current: boolean };

/** Aynı türden (aynı başlık, sınav ve tür) denemelerin net eğilimi; bu deneme dahil, en çok son 10. */
export function netTrend(
  exams: readonly Pick<ExamSession, "id" | "title" | "exam" | "kind" | "items" | "answers" | "finishedAt">[],
  current: Pick<ExamSession, "id" | "title" | "exam" | "kind" | "finishedAt">,
  limit = 10,
): TrendPoint[] {
  return exams
    .filter(
      (e) =>
        e.title === current.title &&
        e.exam === current.exam &&
        e.kind === current.kind &&
        (e.finishedAt < current.finishedAt || e.id === current.id),
    )
    .sort((a, b) => a.finishedAt - b.finishedAt)
    .slice(-limit)
    .map((e) => ({ id: e.id, at: e.finishedAt, net: examScore(e).net, current: e.id === current.id }));
}
