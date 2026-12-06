import type { AppState, Review, Session, Settings } from "./model";
export function localDate(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function addDays(day: string, n: number): string {
  const d = new Date(day + "T12:00:00");
  d.setDate(d.getDate() + n);
  return localDate(d);
}
export function isBlocked(day: string, settings: Settings): boolean {
  return (
    settings.blockedDates.includes(day) ||
    settings.blockedWeekdays.includes(new Date(day + "T12:00:00").getDay())
  );
}
export function nextAvailable(day: string, settings: Settings): string | null {
  for (let i = 0; i < 366; i++) {
    const d = addDays(day, i);
    if (!isBlocked(d, settings)) return d;
  }
  return null;
}
export function createReviews(session: Session): Review[] {
  return ([3, 7, 21] as const).map((stage) => ({
    id: `${session.id}:d${stage}`,
    lessonId: session.lessonId,
    anchorDate: session.date,
    targetDate: addDays(session.date, stage - 1),
    stage,
    originSessionId: session.id,
  }));
}
export function finishSession(state: AppState, session: Session): AppState {
  if (state.sessions.some((s) => s.id === session.id)) return state;
  let reviews = [...state.reviews];
  if (session.reviewId) {
    reviews = reviews.map((r) =>
      r.id === session.reviewId && !r.completedSessionId
        ? { ...r, completedSessionId: session.id }
        : r,
    );
  } else if (
    session.kind === "learn" &&
    !state.sessions.some(
      (s) => s.lessonId === session.lessonId && s.kind === "learn",
    )
  )
    reviews.push(...createReviews(session));
  return {
    ...state,
    sessions: [...state.sessions, session],
    reviews,
    draft: null,
  };
}
export function undoSession(state: AppState, id: string): AppState {
  const deletedReviews = new Set(
    state.reviews.filter((r) => r.originSessionId === id).map((r) => r.id),
  );
  const sessions = state.sessions.filter((s) => s.id !== id);
  // completedSessionId records the first attempt at a review. When that
  // attempt is undone, a later remaining attempt (e.g. a repair) takes its place.
  const nextAttempt = (reviewId: string) =>
    sessions
      .filter((s) => s.reviewId === reviewId)
      .sort((a, b) => a.date.localeCompare(b.date) || a.finishedAt.localeCompare(b.finishedAt))[0]?.id;
  const reviews = state.reviews
    .filter((r) => r.originSessionId !== id)
    .map((r) =>
      r.completedSessionId === id
        ? { ...r, completedSessionId: nextAttempt(r.id) }
        : r,
    );
  // finishSession schedules reviews only for a lesson's first learn session.
  // If that session is undone while a later learn session remains, the later
  // one becomes learning day 1 so the lesson keeps its 3/7/21 reviews.
  const undone = state.sessions.find((s) => s.id === id);
  if (undone && deletedReviews.size && !reviews.some((r) => r.lessonId === undone.lessonId)) {
    const next = sessions
      .filter((s) => s.lessonId === undone.lessonId && s.kind === "learn")
      .sort((a, b) => a.date.localeCompare(b.date) || a.finishedAt.localeCompare(b.finishedAt))[0];
    if (next) reviews.push(...createReviews(next));
  }
  return {
    ...state,
    sessions,
    reviews,
    draft:
      state.draft?.reviewId && deletedReviews.has(state.draft.reviewId)
        ? null
        : state.draft,
  };
}
export function reviewPlan(
  state: AppState,
  from = localDate(),
): { review: Review; scheduled: string | null }[] {
  const load = new Map<string, number>();
  return state.reviews
    .filter((r) => !r.completedSessionId)
    .sort(
      (a, b) => a.targetDate.localeCompare(b.targetDate) || a.stage - b.stage,
    )
    .map((review) => {
      let day = review.targetDate < from ? from : review.targetDate;
      for (let i = 0; i < 366; i++) {
        const candidate = nextAvailable(day, state.settings);
        if (!candidate) return { review, scheduled: null };
        if ((load.get(candidate) || 0) + 10 <= state.settings.dailyMinutes) {
          load.set(candidate, (load.get(candidate) || 0) + 10);
          return { review, scheduled: candidate };
        }
        day = addDays(candidate, 1);
      }
      return { review, scheduled: null };
    });
}
/**
 * XP kuralı (5 Aralık 2026): bir oturum XP'yi yalnız cevaplarının en az
 * yarısı doğruysa kazandırır (5/10 kazanır, 4/10 kazanmaz; cevapsız oturum
 * kazanmaz). Miktarlar aynı: ders başına bir kez 25 (öğrenme), tekrar başına
 * bir kez 10 (ilk deneme ya da onarım denemesi). XP saklanmaz; toplam her
 * açılışta kayıtlardan yeniden hesaplanır.
 */
export const XP_MIN_CORRECT_RATIO = 0.5;
export const XP_LEARN = 25;
export const XP_REVIEW = 10;
export function earnsXp(session: Pick<Session, "responses">): boolean {
  const answered = session.responses.length;
  const correct = session.responses.filter((r) => r.correct).length;
  return answered > 0 && correct >= answered * XP_MIN_CORRECT_RATIO;
}
export function xp(state: AppState): number {
  const learned = new Set(
    state.sessions
      .filter((s) => s.kind === "learn" && earnsXp(s))
      .map((s) => s.lessonId),
  );
  const byId = new Map(state.sessions.map((s) => [s.id, s]));
  const reviewIds = new Set(state.reviews.map((r) => r.id));
  const reviewed = new Set<string>();
  for (const r of state.reviews) {
    const s = r.completedSessionId ? byId.get(r.completedSessionId) : undefined;
    if (s && earnsXp(s)) reviewed.add(r.id);
  }
  for (const s of state.sessions)
    if (s.reviewId && reviewIds.has(s.reviewId) && earnsXp(s)) reviewed.add(s.reviewId);
  return learned.size * XP_LEARN + reviewed.size * XP_REVIEW;
}
export function independentCorrect(session: Session): number {
  return session.responses.filter((r) => r.correct && !r.assisted).length;
}
export function formatDate(
  day: string,
  locale: "tr",
  options: Intl.DateTimeFormatOptions = { day: "numeric", month: "long" },
): string {
  return new Intl.DateTimeFormat(locale, options).format(
    new Date(day + "T12:00:00"),
  );
}
