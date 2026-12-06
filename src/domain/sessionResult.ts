import type { AppState, ReviewStage, Session } from "./model";
import { earnsXp, xp } from "./scheduler";
import { reviewOutcome, type ReviewAttempt, type ReviewOutcome } from "./learningReviews";
import { evaluateTrophies, type TrophyState } from "./achievements";

/*
 * F4 · Oturum sonucu ekranının türetilmiş verisi. Hiçbir şey saklanmaz:
 * XP, tekrar sonucu ve yeni kupa kayıtlı oturumlardan, oturumun kendi
 * zamanına göre (ondan önceki ve onunla biten kayıtlar) hesaplanır. Böylece
 * eski bir sonucu açmak da o günkü durumu gösterir.
 */
const before = (a: Session, b: Session) =>
  a.date < b.date || (a.date === b.date && a.finishedAt < b.finishedAt);

function upTo(state: AppState, session: Session, include: boolean): AppState {
  return {
    ...state,
    sessions: state.sessions.filter((s) =>
      s.id === session.id ? include : before(s, session),
    ),
  };
}

export type SessionXp = {
  earned: number;
  answered: number;
  correct: number;
  /** earned: XP geldi; no-answers / below-half: kural gereği yok; already: bu ders ya da tekrar için daha önce kazanıldı. */
  reason: "earned" | "no-answers" | "below-half" | "already";
};

export function sessionXp(state: AppState, session: Session): SessionXp {
  const answered = session.responses.length;
  const correct = session.responses.filter((r) => r.correct).length;
  const earned = Math.max(0, xp(upTo(state, session, true)) - xp(upTo(state, session, false)));
  const reason: SessionXp["reason"] = earned > 0
    ? "earned"
    : answered === 0
      ? "no-answers"
      : !earnsXp(session)
        ? "below-half"
        : "already";
  return { earned, answered, correct, reason };
}

export type ReviewResult =
  | { kind: "sealed"; outcome: ReviewOutcome; attempt: ReviewAttempt; stage: ReviewStage; later: LaterStage[] }
  | {
      kind: "repair";
      outcome: ReviewOutcome;
      attempt: ReviewAttempt;
      stage: ReviewStage;
      /** Kaçırılan (yanlış ya da yardımlı) soru sayısı. */
      missed: number;
      /** Onarım setinin uzunluğu (kaçırılanlar ve ikizleri). */
      repairCount: number;
      repairDate: string;
      later: LaterStage[];
    }
  /** Bu deneme mühürlemedi; sonra başka bir deneme yapıldı. */
  | { kind: "superseded"; outcome: ReviewOutcome; attempt: ReviewAttempt; stage: ReviewStage; later: LaterStage[] };

export type LaterStage = { stage: ReviewStage; originalDueDate: string; sealed: boolean };

/** Bir tekrar oturumunun sonucu; tekrar değilse ya da deneme sayılmıyorsa undefined. */
export function reviewResult(state: AppState, session: Session, today: string): ReviewResult | undefined {
  if (!session.reviewId) return undefined;
  const review = state.reviews.find((r) => r.id === session.reviewId);
  if (!review) return undefined;
  const outcome = reviewOutcome(state, review, today);
  const attempt = outcome.attempts.find((a) => a.sessionId === session.id);
  if (!attempt) return undefined;
  const later: LaterStage[] = state.reviews
    .filter((r) => r.originSessionId === review.originSessionId && r.stage > review.stage)
    .sort((a, b) => a.stage - b.stage)
    .map((r) => ({
      stage: r.stage,
      originalDueDate: r.targetDate,
      sealed: reviewOutcome(state, r, today).status === "sealed",
    }));
  const base = { outcome, attempt, stage: review.stage, later };
  if (attempt.sealed) return { kind: "sealed", ...base };
  if (outcome.status === "repair" && outcome.attempts.at(-1)?.sessionId === session.id)
    return {
      kind: "repair",
      ...base,
      missed: outcome.missedQuestionIds.length,
      repairCount: outcome.repairQuestionIds.length,
      repairDate: outcome.dueDate,
    };
  return { kind: "superseded", ...base };
}

/** Bu oturumla birlikte basamağı yükselen kupalar (oturumun kendi zamanına göre). */
export function trophiesRaisedBy(
  state: AppState,
  session: Session,
  subjectOf: (lessonId: string) => string | undefined,
  starOf: (questionId: string) => number | undefined = () => undefined,
): TrophyState[] {
  const was = new Map(evaluateTrophies(upTo(state, session, false), subjectOf, starOf).map((t) => [t.id, t.tier]));
  return evaluateTrophies(upTo(state, session, true), subjectOf, starOf).filter((t) => t.tier > (was.get(t.id) ?? 0));
}
