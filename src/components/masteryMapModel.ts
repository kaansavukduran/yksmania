import { subjects } from "../domain/content";
import { studyTopics } from "../domain/studyPlan";
import { addDays } from "../domain/scheduler";
import {
  DELAYED_MIN_DAYS,
  MASTERY_LABEL,
  type AnswerContext,
  type TopicAnswer,
  type TopicMastery,
  type WeakReason,
  type WeakTopic,
} from "../domain/mastery";

/*
 * F6 · Ustalık haritası (6 Aralık 2026). Saf yardımcılar: yerleşim, düğüm
 * durumu ve öğrenci dilindeki metinler. Hiçbir şey saklanmaz; durum yalnız
 * masteryMap() çıktısından gelir. Elle işaret kendi dürüst kategorisidir
 * ("manual") ve hiçbir yüzdeye ya da renklenmeye girmez.
 */

export type Exam = "TYT" | "AYT";
export type MapNode = { topicId: string; title: string; order: number; index: number; row: number; col: number };
export type MapRegion = {
  subjectId: string;
  exam: Exam;
  name: string;
  color: string;
  cols: number;
  rows: number;
  nodes: MapNode[];
};
export type MapContinent = { exam: Exam; label: string; regions: MapRegion[]; total: number };

/** Bölge genişliği konu sayısından gelir; ekran genişliğinden değil. 6–10 sütun. */
export function regionColumns(count: number): number {
  return Math.max(6, Math.min(10, Math.ceil(Math.sqrt(count * 1.5))));
}

type PlanTopic = { id: string; title: string; order: number; subjectId: string };
type PlanSubject = { id: string; exam: Exam; name: { tr: string }; color: string };

/**
 * Bütün plan konuları, sınav (kıta) → ders (bölge) → plan sırasıyla satır
 * satır düğüm. Aynı plan her ziyarette aynı konumları verir.
 */
export function layoutMasteryMap(
  topics: readonly PlanTopic[] = studyTopics,
  subjectList: readonly PlanSubject[] = subjects,
): MapContinent[] {
  const exams: Exam[] = ["TYT", "AYT"];
  return exams.map((exam) => {
    const regions = subjectList
      .filter((s) => s.exam === exam)
      .map((s): MapRegion => {
        const own = topics.filter((t) => t.subjectId === s.id).sort((a, b) => a.order - b.order);
        const cols = regionColumns(own.length);
        return {
          subjectId: s.id,
          exam,
          name: s.name.tr,
          color: s.color,
          cols,
          rows: Math.ceil(own.length / cols),
          nodes: own.map((t, index) => ({
            topicId: t.id,
            title: t.title,
            order: t.order,
            index,
            row: Math.floor(index / cols),
            col: index % cols,
          })),
        };
      })
      .filter((r) => r.nodes.length > 0);
    return {
      exam,
      label: exam === "TYT" ? "TYT" : "AYT Sayısal",
      regions,
      total: regions.reduce((n, r) => n + r.nodes.length, 0),
    };
  });
}

/** Ok tuşlarıyla bölge içinde gezinme; bölge dışına taşmaz. */
export function moveIndex(region: Pick<MapRegion, "cols" | "nodes">, index: number, key: string): number {
  const n = region.nodes.length;
  const { cols } = region;
  switch (key) {
    case "ArrowRight":
      return Math.min(n - 1, index + 1);
    case "ArrowLeft":
      return Math.max(0, index - 1);
    case "ArrowDown":
      return index + cols < n ? index + cols : index;
    case "ArrowUp":
      return index - cols >= 0 ? index - cols : index;
    case "Home":
      return 0;
    case "End":
      return n - 1;
    default:
      return index;
  }
}

export type NodeVisual = "none" | "manual" | "explained" | "independent" | "delayed" | "transfer";
export const NODE_VISUALS: readonly NodeVisual[] = ["none", "manual", "explained", "independent", "delayed", "transfer"];
export const VISUAL_LABEL: Record<NodeVisual, string> = {
  none: "Keşfedilmemiş",
  manual: "İşaretlendi",
  explained: MASTERY_LABEL.explained,
  independent: MASTERY_LABEL.independent,
  delayed: MASTERY_LABEL.delayed,
  transfer: MASTERY_LABEL.transfer,
};
export const VISUAL_HINT: Record<NodeVisual, string> = {
  none: "Henüz kayıtlı çalışma yok.",
  manual: "İşaretledin, henüz kanıt yok.",
  explained: "Anlatımı bitirdin ya da ilk soruları çözdün.",
  independent: "Tek oturumda yardımsız %80.",
  delayed: "Günler sonra da hatırladın.",
  transfer: "Karışık sorularda da çözdün.",
};

export function nodeVisual(m: TopicMastery | undefined): NodeVisual {
  if (!m || m.stage === "none") return "none";
  if (m.manualOnly) return "manual";
  return m.stage;
}

/** Kanıtla bağımsız ya da üstü: ekrandaki her yüzde ve renklenme bundan gelir. */
export const isMastered = (m: TopicMastery | undefined) => !!m && m.evidenceBased && m.level >= 2;

export type EvidenceShare = {
  total: number;
  /** Kanıtla bağımsız ve üstü. */
  mastered: number;
  /** Kanıtla en az anlatıldı. */
  evidence: number;
  manual: number;
  fading: number;
  counts: Record<NodeVisual, number>;
  /** mastered / total, 0–1. */
  share: number;
};
export function evidenceShare(rows: Iterable<TopicMastery>): EvidenceShare {
  const counts = Object.fromEntries(NODE_VISUALS.map((v) => [v, 0])) as Record<NodeVisual, number>;
  let total = 0,
    mastered = 0,
    evidence = 0,
    fading = 0;
  for (const m of rows) {
    total++;
    counts[nodeVisual(m)]++;
    if (isMastered(m)) mastered++;
    if (m.evidenceBased) evidence++;
    if (m.fading) fading++;
  }
  return { total, mastered, evidence, manual: counts.manual, fading, counts, share: total ? mastered / total : 0 };
}

/** Oturum belleğindeki imza; yalnız kanıtla yükselen basamak "yeni kazanılan" sayılır. */
export const nodeSignature = (m: TopicMastery) => (m.evidenceBased ? m.level : 0);
export function gainedSince(previous: ReadonlyMap<string, number> | null, map: ReadonlyMap<string, TopicMastery>): string[] {
  if (!previous) return [];
  const out: string[] = [];
  for (const [id, m] of map) if (nodeSignature(m) > (previous.get(id) ?? 0)) out.push(id);
  return out;
}
export function signatures(map: ReadonlyMap<string, TopicMastery>): Map<string, number> {
  return new Map([...map].map(([id, m]) => [id, nodeSignature(m)]));
}

const monthDay = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", timeZone: "UTC" });
/** "2026-12-07" → "7 Aralık". */
export const dayLabel = (day: string) => monthDay.format(new Date(day + "T12:00:00Z"));

export function nodeAriaLabel(m: TopicMastery | undefined, title: string, order: number, fresh = false): string {
  const v = nodeVisual(m);
  const parts = [`${order}. ${title}`, v === "manual" ? "işaretledin, henüz kanıt yok" : VISUAL_LABEL[v]];
  if (m?.fading) parts.push("tekrar zamanı geldi");
  if (fresh) parts.push("yeni kazanıldı");
  return parts.join(", ");
}

export function regionSummary(name: string, share: EvidenceShare): string {
  const c = share.counts;
  const bits = [
    `${share.total} konu`,
    `${share.mastered} konu bağımsız ya da üstü`,
    c.transfer ? `${c.transfer} transfer` : "",
    c.delayed ? `${c.delayed} kalıcı` : "",
    c.explained ? `${c.explained} anlatıldı` : "",
    c.manual ? `${c.manual} yalnız işaretli` : "",
    share.fading ? `${share.fading} konuda tekrar zamanı geldi` : "",
  ].filter(Boolean);
  return `${name}: ${bits.join(", ")}`;
}

const CONTEXT_LABEL: Record<AnswerContext, string> = {
  learn: "öğrenme oturumu",
  review: "tekrar",
  manual: "soru oturumu",
  exam: "deneme",
  mixed: "karma oturum",
};
export type SittingEvidence = { sitting: string; date: string; total: number; unaided: number; context: AnswerContext };
/** Konunun kayıtlı oturumları, en yeni önce. */
export function sittingEvidence(answers: readonly TopicAnswer[]): SittingEvidence[] {
  const map = new Map<string, SittingEvidence>();
  for (const a of answers) {
    const row = map.get(a.sitting) ?? { sitting: a.sitting, date: a.date, total: 0, unaided: 0, context: a.context };
    row.total++;
    if (a.correct && !a.assisted) row.unaided++;
    map.set(a.sitting, row);
  }
  return [...map.values()].reverse();
}
export const sittingText = (s: SittingEvidence) =>
  `${dayLabel(s.date)}: ${s.unaided}/${s.total} yardımsız (${CONTEXT_LABEL[s.context]})`;

/** Sonraki basamağa ne taşır; öğrenci dilinde. */
export function nextStepText(m: TopicMastery | undefined, hasQuestions: boolean): string {
  const v = nodeVisual(m);
  const noQuestions = "Bu konunun uygulama içi soruları henüz hazır değil; şimdilik anlatımla ilerle.";
  if (v === "none") return "Konu anlatımını aç ya da ilk soruları çöz; ilk kayıtlı çalışman bu kareyi açar.";
  if (v === "manual" || v === "explained")
    return hasQuestions
      ? "Tek oturumda en az 5 soru çöz; %80'i yardımsız doğruysa Bağımsız olur."
      : noQuestions;
  if (v === "independent") {
    const from = m!.firstStudied ? addDays(m!.firstStudied, DELAYED_MIN_DAYS) : undefined;
    return `${from ? `${dayLabel(from)} ve sonrasında` : "Birkaç gün sonra"} tek oturumda en az 3 soruyu %70 yardımsız çözersen Kalıcı olur.`;
  }
  if (v === "delayed")
    return "Karma bir oturumda (akıllı oturum ya da karma deneme) bu konudan en az 2 yardımsız doğru, %70 oranla Transfer olur.";
  return "Zincir tamam. Tekrarlarını zamanında yaparak koru.";
}

export function reasonText(reason: WeakReason, w: Pick<WeakTopic, "confidentWrong" | "recentAccuracy">): string {
  switch (reason) {
    case "confident-wrong":
      return `"Eminim" dediğin ${w.confidentWrong} soru hâlâ yanlış`;
    case "fading":
      return "tekrar zamanı geçti";
    case "low-accuracy":
      return `son cevaplarında yardımsız doğru %${Math.round((w.recentAccuracy ?? 0) * 100)}`;
    case "not-independent":
      return "henüz yardımsız %80'e ulaşmadı";
    case "not-delayed":
      return "kalıcılık için birkaç gün sonra yeniden çöz";
    case "not-transfer":
      return "karışık sorularda dene";
  }
}
