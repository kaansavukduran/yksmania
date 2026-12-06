import type { AppState, Session } from "./model";
import { addDays, isBlocked } from "./scheduler";
import { repairProgress } from "./mistakeStatus";
import { twinForMistake } from "./twinQuestion";
import { lessonById } from "./content";

/*
 * F6 · Görünür seri (6 Aralık 2026). Hiçbir şey saklanmaz; her şey kayıtlı
 * oturumlardan ve ayarlardan türetilir, aynı kayıt her zaman aynı sonucu verir.
 *
 *  - Kanıt günü: o gün kaydedilmiş bir çalışma oturumunda en az bir yardımsız
 *    doğru cevap var. "Ritim" kupasıyla aynı kural (achievements.ts). Mühürlü
 *    soru tekrarı zaten yardımsız doğru içerdiği için ayrıca sayılmaz. Süre,
 *    uygulamayı açmak, elle işaret, konu tekrarı işareti ve hikâye bölümü kanıt
 *    değildir.
 *  - Seri: art arda kanıt günlerinin sayısı. Takvimde kapalı (dinlenme) günler
 *    seriyi bozmaz ve sayılmaz. Bugün henüz kanıt yoksa seri bozulmaz, "bekliyor"
 *    olur. Dinlenme günü ve koruma yoksa en iyi seri "Ritim" değerine eşittir.
 *  - Seri koruması yalnız onarımla kazanılır: kalıcı onarıma (gecikmeli kontrol,
 *    mistakeStatus.ts 3. aşama) ulaşan her 3 farklı hatalı soru 1 koruma verir.
 *    En çok 2 koruma tutulur; doluyken kazanılan koruma boşa gider. Koruma,
 *    kazanıldığı günün ertesinden başlayarak, seri sürerken kaçırılan bir günü
 *    kendiliğinden kapatır. Kapatılan gün seriye eklenmez, yalnız köprü olur.
 */
export const REPAIRS_PER_PROTECTION = 3;
export const MAX_PROTECTIONS = 2;

export type StreakStatus =
  /** Hiç kanıt günü yok. */
  | "new"
  /** Bugün kanıt var, seri sürüyor. */
  | "today"
  /** Seri dünden sürüyor, bugün henüz kanıt yok. */
  | "pending"
  /** Bugün kapalı gün, seri dünden sürüyor ya da bekliyor. */
  | "rest"
  /** Daha önce kanıt vardı, seri koptu; bugün henüz kanıt yok. */
  | "broken";

export type Streak = {
  current: number;
  best: number;
  /** Elde tutulan seri koruması (0–2). */
  protections: number;
  /** Bugüne kadar kalıcı onarıma ulaşan farklı soru sayısı. */
  repairs: number;
  /** Bir sonraki korumaya kalan kalıcı onarım. */
  repairsToNext: number;
  /** Korumanın kapattığı günler, eskiden yeniye. */
  coveredDays: string[];
  todayEvidence: boolean;
  status: StreakStatus;
  /** Bugünden önceki son kanıt günü. */
  lastEvidenceBefore?: string;
  /** Bugünden önceki son kanıt gününden bu yana geçen takvim günü (yoksa 0). */
  daysSinceEvidence: number;
};

const unaided = (s: Pick<Session, "responses">) => s.responses.some((r) => r.correct && !r.assisted);

/** En az bir yardımsız doğru cevabın kaydedildiği günler, sıralı. */
export function evidenceDays(state: Pick<AppState, "sessions">): string[] {
  return [...new Set(state.sessions.filter(unaided).map((s) => s.date))].sort();
}

export type TwinLookup = (mistake: Session, questionId: string) => string | undefined;
const lessonTwin =
  (state: Pick<AppState, "sessions" | "examSessions">): TwinLookup =>
  (mistake, questionId) => {
    const lesson = lessonById(mistake.lessonId);
    return lesson ? twinForMistake(lesson.questions, state.sessions, state.examSessions, mistake, questionId) : undefined;
  };

/**
 * Kalıcı onarıma ulaşan her farklı sorunun ilk kalıcı onarım günü, sıralı.
 * Hatalar Yanlışlarım'daki gibi kayıtlı oturum cevaplarından gelir; kanıt
 * oturumlar ve yardımsız deneme maddeleridir (mistakeStatus.ts).
 */
export function permanentRepairDays(
  state: Pick<AppState, "sessions" | "examSessions">,
  twinOf: TwinLookup = lessonTwin(state),
): string[] {
  const first = new Map<string, string>();
  for (const s of state.sessions)
    for (const r of s.responses) {
      if (r.correct && !r.assisted) continue;
      const progress = repairProgress(state.sessions, s, r.questionId, state.examSessions, twinOf(s, r.questionId));
      const day = progress.stage === 4 ? progress.final?.day : undefined;
      if (!day) continue;
      const known = first.get(r.questionId);
      if (!known || day < known) first.set(r.questionId, day);
    }
  return [...first.values()].sort();
}

export function streak(
  state: Pick<AppState, "sessions" | "examSessions" | "settings">,
  today: string,
  options: { twinOf?: TwinLookup; repairDays?: readonly string[] } = {},
): Streak {
  const days = evidenceDays(state).filter((d) => d <= today);
  const evidence = new Set(days);
  const repairs = (options.repairDays ?? permanentRepairDays(state, options.twinOf)).filter((d) => d <= today);
  // The day each protection is earned: every third permanent repair.
  const earned = repairs.filter((_, i) => (i + 1) % REPAIRS_PER_PROTECTION === 0);
  const before = days.filter((d) => d < today);
  const lastEvidenceBefore = before.at(-1);
  let daysSinceEvidence = 0;
  if (lastEvidenceBefore) for (let d = lastEvidenceBefore; d < today; d = addDays(d, 1)) daysSinceEvidence++;
  const repairsToNext = REPAIRS_PER_PROTECTION - (repairs.length % REPAIRS_PER_PROTECTION);
  const todayEvidence = evidence.has(today);
  if (!days.length) {
    const held = Math.min(MAX_PROTECTIONS, earned.length);
    return {
      current: 0,
      best: 0,
      protections: held,
      repairs: repairs.length,
      repairsToNext,
      coveredDays: [],
      todayEvidence: false,
      status: "new",
      daysSinceEvidence: 0,
    };
  }
  const start = earned[0] && earned[0] < days[0] ? earned[0] : days[0];
  let run = 0,
    best = 0,
    held = 0,
    e = 0;
  const coveredDays: string[] = [];
  for (let d = start; d <= today; d = addDays(d, 1)) {
    if (evidence.has(d)) {
      run++;
      best = Math.max(best, run);
    } else if (d === today || isBlocked(d, state.settings)) {
      // Today is still open; planned rest days neither count nor break.
    } else if (run > 0 && held > 0) {
      held--;
      coveredDays.push(d);
    } else run = 0;
    // A protection earned today helps from tomorrow on.
    while (e < earned.length && earned[e] <= d) {
      held = Math.min(MAX_PROTECTIONS, held + 1);
      e++;
    }
  }
  const status: StreakStatus = todayEvidence
    ? "today"
    : run === 0
      ? "broken"
      : isBlocked(today, state.settings)
        ? "rest"
        : "pending";
  return {
    current: run,
    best,
    protections: held,
    repairs: repairs.length,
    repairsToNext,
    coveredDays,
    todayEvidence,
    status,
    lastEvidenceBefore,
    daysSinceEvidence,
  };
}
