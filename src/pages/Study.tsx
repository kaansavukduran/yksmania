import { typeset } from "../domain/typeset";
import { playCue } from "../domain/soundEngine";
import { localizedQuestionView } from "../domain/questionPresentation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, SkipForward, Stamp, Trophy, Wrench } from "lucide-react";
import { useApp } from "../store";
import { lessonById, subjectById } from "../domain/content";
import {
  addDays,
  finishSession,
  formatDate,
  independentCorrect,
  localDate,
} from "../domain/scheduler";
import type { Draft, Lesson, Session } from "../domain/model";
import { draftQuestionCount } from "../domain/studyDraft";
import {
  draftQuestion,
  performanceReviewPlan,
  repeatName,
  REVIEW_SEAL_RATIO,
  sealsReview,
} from "../domain/learningReviews";
import { reviewResult, sessionXp, trophiesRaisedBy } from "../domain/sessionResult";
import { TIER_NAME } from "../domain/achievements";
import { questionStars } from "../domain/exams";
import "./studyResult.css";
import { Aion, type AionAction, type AionCue } from "../components/Aion";
import { PastExamQuestions } from "../components/PastExamQuestions";
import { lessonTopic } from "../domain/studyPlan";
import { StudyTimer } from "../components/StudyTimer";
import { GuidedQuestionHelp, type SimilarOffer } from "../components/QuestionHelp";
import { helpPanels, previousHelpPanelCount, resolvedGuidance } from "../learning/questionHelp";
import { effectiveHelpLevel } from "../learning/helpProgression";
import { SourceQuestionFigure } from "../learning/SourceQuestionFigure";
import {
  AnswerOptions,
  ProgressSegments,
  StreakBadge,
  bringQuestionIntoView,
  questionSegments,
  streakAnnouncement,
  unaidedStreak,
} from "../components/AnswerOptions";
import { animate, duration, easing, useMotionAllowed } from "../motion/motion";
import { Scratchpad } from "../components/Scratchpad";
import { sourceQuestionPresentation } from "../learning/sourceExercises024";
import { practiceQuestionView } from "../learning/practiceQuestionView";
import { sourceVisualRevisions } from "../learning/sourceVisualRevisions";
export function Study({ navigate }: { navigate: (s: string) => void }) {
  const { state, t, l, update, commit, toast } = useApp();
  const [busy, setBusy] = useState(false);
  const draft = state.draft;
  const lesson = draft ? lessonById(draft.lessonId) : undefined;
  // Answer choreography: Aion's one-shot reaction and the question change.
  // None of this is stored; it only follows the draft that already exists.
  const [cue, setCue] = useState<AionCue>();
  const cueCount = useRef(0);
  const react = (action: AionAction) => setCue({ action, token: ++cueCount.current });
  const panelRef = useRef<HTMLElement>(null);
  const promptRef = useRef<HTMLHeadingElement>(null);
  const shownQuestion = useRef<string | undefined>(undefined);
  const questionKey = draft ? `${draft.lessonId}-${draft.index}` : undefined;
  // F4: a review draft carries its own question order (questionIds); a draft
  // saved before F4 has none and keeps the lesson order exactly as before.
  const rawQuestion = draft && lesson ? draftQuestion(draft, lesson) ?? lesson.questions[draft.index] : undefined;
  useEffect(() => {
    const previous = shownQuestion.current;
    shownQuestion.current = questionKey;
    // Only a move to another question; never on first open or a reload.
    if (!questionKey || previous === undefined || previous === questionKey) return;
    bringQuestionIntoView(panelRef.current, promptRef.current);
    animate(
      panelRef.current,
      [
        { opacity: 0.35, transform: "translateY(10px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: duration.base, easing: easing.out },
    );
  }, [questionKey]);
  if (!draft || !lesson || !rawQuestion)
    return (
      <section className="panel empty">
        <h1>{t("courses")}</h1>
        <p>{t("noData")}</p>
        <button className="primary" onClick={() => navigate("/courses")}>
          {t("courses")}
        </button>
      </section>
    );
  const subject = subjectById(lesson.subjectId)!;
  const questionCount = draft.questionIds
    ? Math.max(1, draft.questionIds.length)
    : draftQuestionCount(draft, lesson.questions.length);
  const question = localizedQuestionView(rawQuestion);
  // Scratchpad and option keys follow the shown question; old drafts keep index keys.
  const shownKey = `${draft.lessonId}-${draft.questionIds ? question.id : draft.index}`;
  const helpQuestion = practiceQuestionView({
    id: question.id,
    prompt: l(question.prompt),
    passage: question.passage ? l(question.passage) : undefined,
    options: question.options.map(l),
    answer: question.answer,
    hint: l(question.hint),
    explanation: l(question.explanation),
    guidance: question.guidance,
  });
  const visualQuestion = { ...helpQuestion, guidance: resolvedGuidance(helpQuestion) };
  const sourcePresentation = sourceQuestionPresentation(visualQuestion);
  const streak = unaidedStreak(draft.responses);
  const lastResponse = draft.responses[draft.responses.length - 1];
  const lastUnaidedCorrect = !!lastResponse && lastResponse.correct && !lastResponse.assisted;
  const panels = helpPanels(helpQuestion),
    previousCount = previousHelpPanelCount(helpQuestion),
    visibleHelpLevel = effectiveHelpLevel(
      panels,
      draft.helpLevel ?? (draft.hint ? 1 : 0),
      draft.helpPanelCount,
      previousCount,
      helpQuestion.hint,
    );
  const patch = (changes: Partial<Draft>) => {
    void update((s) => {
      if (!s.draft) return { ...s, draft: null };
      const next = { ...s.draft, ...changes };
      if (
        Object.hasOwn(changes, "helpPanelCount") &&
        changes.helpPanelCount === undefined
      )
        delete next.helpPanelCount;
      return { ...s, draft: next };
    }).catch(() => {});
  };
  const check = () => {
    if (draft.selected === null || draft.checked || busy) return;
    const response = {
      questionId: question.id,
      selected: draft.selected,
      correct: draft.selected === question.answer,
      assisted: draft.hint,
      confidence: draft.confidence,
      ...(sourcePresentation?.optionFigureRevision
        ? { optionFigureRevision: sourcePresentation.optionFigureRevision }
        : {}),
      ...sourceVisualRevisions(visualQuestion, sourcePresentation),
      ...(draft.hint
        ? { helpLevel: visibleHelpLevel, helpPanelCount: panels.length }
        : {}),
    };
    if (state.settings.sound) {
      const volume = state.settings.soundVolume;
      if (!response.correct) playCue({ kind: "wrong" }, volume);
      else if (
        !response.assisted &&
        state.sessions.some((s) =>
          s.responses.some((r) => r.questionId === question.id && !r.correct),
        )
      )
        playCue({ kind: "repair" }, volume);
      else {
        const combo = response.assisted ? 1 : 1 + unaidedStreak(draft.responses);
        playCue({ kind: "correct", combo }, volume);
      }
    }
    // Calm either way: a wrong answer gets Aion thinking with the student,
    // never a celebration or a mocking gesture.
    react(response.correct ? "happy" : "think");
    patch({
      checked: true,
      responses: [...draft.responses, response],
      ...(draft.hint
        ? { helpLevel: visibleHelpLevel, helpPanelCount: panels.length }
        : {}),
    });
  };
  const next = async () => {
    if (!draft.checked || busy) return;
    if (draft.index < questionCount - 1) {
      patch({
        index: draft.index + 1,
        selected: null,
        checked: false,
        hint: false,
        helpLevel: 0,
        helpPanelCount: undefined,
        confidence: "medium",
      });
      return;
    }
    setBusy(true);
    const session: Session = {
      id: `session:${draft.startedAt}:${lesson.id}`,
      lessonId: lesson.id,
      date: localDate(),
      finishedAt: new Date().toISOString(),
      responses: draft.responses,
      questionCount,
      kind: draft.reviewId ? "review" : "learn",
      includesTheory: false,
      minutes: Math.min(
        1440,
        Math.max(0, Math.round((Date.now() - draft.startedAt) / 60000)),
      ),
      note: draft.note,
      reviewId: draft.reviewId,
    };
    try {
      await commit((s) => finishSession(s, session));
      if (state.settings.sound) {
        // Same rule as the domain: a review seals at REVIEW_SEAL_RATIO
        // unaided-correct (sealsReview), at any stage.
        const sealed = !!draft.reviewId && sealsReview(session);
        playCue({ kind: sealed ? "seal" : "finish" }, state.settings.soundVolume);
      }
      navigate(`/result?id=${encodeURIComponent(session.id)}`);
    } catch {
      toast(t("saveError"));
    } finally {
      setBusy(false);
    }
  };
  // "Benzerini bağımsız dene": the next item of this set has not been seen in
  // this session (items are taken in order and each is answered once). It
  // opens through the regular next() step, so the session record, its order
  // and the Today counts stay exactly as before. This item keeps its own
  // (assisted) answer, which is why it must be answered first.
  const following =
    draft.index + 1 < questionCount
      ? draftQuestion({ ...draft, index: draft.index + 1 }, lesson)
      : undefined;
  const similar: SimilarOffer = !following
    ? {
        kind: "none",
        reason:
          "Bu ders setinde bu oturumda görülmemiş soru kalmadı; benzerini sonraki tekrarında yardımsız dene.",
      }
    : (() => {
        const label = `Soru ${draft.index + 2} / ${questionCount} (aynı ders seti${
          following.skill && following.skill === rawQuestion.skill ? ", aynı alt beceri" : ""
        })`;
        return draft.checked
          ? { kind: "ready", label, onTry: () => void next() }
          : { kind: "answer-first", label };
      })();
  async function openHelp(level: number) {
    if (busy || !draft || !lesson) return;
    setBusy(true);
    try {
      await commit((s) => {
        const current = s.draft;
        if (
          !current ||
          current.lessonId !== lesson.id ||
          current.index !== draft.index
        )
          throw Error("QUESTION_CHANGED");
        if (!Number.isInteger(level) || level < 1 || level > panels.length + 1)
          throw Error("QUESTION_HELP_LEVEL");
        return {
          ...s,
          draft: {
            ...current,
            helpLevel: Math.max(
              effectiveHelpLevel(
                panels,
                current.helpLevel ?? (current.hint ? 1 : 0),
                current.helpPanelCount,
                previousCount,
                helpQuestion.hint,
              ),
              level,
            ),
            helpPanelCount: panels.length,
            hint: current.hint || !current.checked,
          },
        };
      });
      react("think");
    } catch {
      toast("İpucu açılamadı. Kaydın korundu; yeniden dene.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <button
        className="text-button back-link"
        onClick={() => navigate("/today")}
      >
        <ArrowLeft size={17} />
        {t("closeSession")}
      </button>
      <header className="study-heading">
        <div className="study-title">
          <span className="eyebrow">
            {subject.exam} · {l(subject.name)}
            {draft.reviewId ? ` · ${t("review")}` : ""}
          </span>
          <h1>{l(lesson.title)}</h1>
        </div>
        <StudyTimer />
      </header>
      <div className="practice-wrap">
        <section className="panel question-panel" ref={panelRef}>
          <div className="question-meta">
            <span>
              {t("question")} {draft.index + 1} / {questionCount}
            </span>
            <span className="small muted">
              {sourcePresentation?.source.shortLabel ?? t("original")}
            </span>
          </div>
          <div className="study-progress">
            <progress
              aria-label={t("progress")}
              value={draft.responses.length}
              max={questionCount}
            />
            <ProgressSegments
              states={questionSegments(draft.responses, questionCount, draft.index)}
              fresh={draft.checked ? draft.responses.length - 1 : undefined}
            />
          </div>
          {question.passage && (
            <section className="question-passage" aria-label="Sorunun metni">
              <p>{typeset(l(question.passage))}</p>
            </section>
          )}
          <h2 className="question-prompt" ref={promptRef} tabIndex={-1}>{typeset(l(question.prompt))}</h2>
          {sourcePresentation?.figure && (
            <SourceQuestionFigure figure={sourcePresentation.figure} />
          )}
          <Scratchpad key={`scratch-${draft.index}`} questionKey={shownKey} />
          <AnswerOptions
              questionKey={shownKey}
            key={`options-${draft.index}`}
            options={question.options.map((option) => l(option))}
            optionFigures={sourcePresentation?.optionFigures}
            selected={draft.selected}
            checked={draft.checked}
            answer={question.answer}
            busy={busy}
            label={t("question")}
            onSelect={(i) => patch({ selected: i })}
            onEnter={() => {
              if (busy) return;
              if (!draft.checked) {
                if (draft.selected !== null) void check();
              } else void next();
            }}
            onHint={() => {
              if (visibleHelpLevel < panels.length + 1) void openHelp(visibleHelpLevel + 1);
            }}
          />
          {!draft.checked && (
            <fieldset className="confidence">
              <legend>{t("confidence")}</legend>
              <div className="segmented">
                {(["low", "medium", "high"] as const).map((v) => (
                  <button
                    key={v}
                    aria-pressed={draft.confidence === v}
                    className={draft.confidence === v ? "active" : ""}
                    onClick={() => patch({ confidence: v })}
                  >
                    {t(v)}
                  </button>
                ))}
              </div>
            </fieldset>
          )}
          <GuidedQuestionHelp
            question={helpQuestion}
            level={visibleHelpLevel}
            onLevel={(level) => void openHelp(level)}
            disabled={busy}
            reviewed={draft.checked}
            similar={similar}
          />
          {draft.checked && (
            <div
              className={
                draft.selected === question.answer
                  ? "feedback correct"
                  : "feedback repair"
              }
              role="status"
            >
              <strong>
                {t(
                  draft.selected === question.answer ? "correct" : "incorrect",
                )}
              </strong>
              <p>{typeset(l(question.explanation))}</p>
            </div>
          )}
          <div className="question-actions">
            <div className="answer-reaction">
              <div className="answer-reaction-aion" aria-hidden="true" inert>
                <Aion size={44} cue={cue} />
              </div>
              <StreakBadge
                streak={streak}
                announcement={streakAnnouncement(streak, draft.checked && lastUnaidedCorrect)}
              />
            </div>
            {!draft.checked ? (
              <>
                <button
                  className="primary"
                  disabled={draft.selected === null || busy}
                  onClick={check}
                >
                  {t("check")}
                  <ArrowRight size={18} />
                </button>
              </>
            ) : (
              <>
                <span className="small muted">
                  {draft.hint ? t("assisted") : t("selfCheck")}
                </span>
                <button
                  className="primary"
                  disabled={busy}
                  onClick={() => {
                    void next();
                  }}
                >
                  {busy
                    ? t("saving")
                    : t(
                        draft.index === questionCount - 1
                          ? "finish"
                          : "next",
                      )}
                  <ArrowRight size={18} />
                </button>
              </>
            )}
          </div>
        </section>
        <label className="field practice-note">
          {t("note")}
          <textarea
            value={draft.note}
            onChange={(e) => patch({ note: e.target.value })}
            placeholder={t("notePlaceholder")}
            maxLength={20000}
          />
        </label>
      </div>
    </>
  );
}
export function Result({
  id,
  navigate,
  start,
}: {
  id: string;
  navigate: (s: string) => void;
  start: (l: Lesson) => void;
}) {
  const { state, t } = useApp();
  const session = state.sessions.find((s) => s.id === id);
  if (!session) return <p>{t("noData")}</p>;
  return (
    <SessionResult
      key={session.id}
      session={session}
      navigate={navigate}
      start={start}
    />
  );
}
const trophySubject = (lessonId: string) => lessonById(lessonId)?.subjectId;
/**
 * Oturum sonucu. Bütün son değerler ilk çizimde DOM'dadır (yardımcı
 * teknolojiler ve testler için); hareket izinliyse yalnız sunum sırayla
 * gelir: yardımsız doğru sayısı sayarak artar, sonra açılan tekrar günleri
 * sırayla, sonra varsa yeni kupa. "Geç" her şeyi hemen son hâline getirir.
 */
function SessionResult({
  session,
  navigate,
  start,
}: {
  session: Session;
  navigate: (s: string) => void;
  start: (l: Lesson) => void;
}) {
  const { state, t, today } = useApp();
  const lesson = lessonById(session.lessonId)!;
  const locale = state.settings.locale;
  const plan = useMemo(() => {
    const related = new Set(
      state.reviews
        .filter((r) => r.originSessionId === session.id)
        .map((r) => r.id),
    );
    return performanceReviewPlan(state, today).filter(
      (p) => related.has(p.id) && !p.completedDate,
    );
  }, [state, today, session.id]);
  const review = useMemo(
    () => reviewResult(state, session, today),
    [state, session, today],
  );
  const earned = useMemo(() => sessionXp(state, session), [state, session]);
  const trophies = useMemo(
    () =>
      state.settings.gamification
        ? trophiesRaisedBy(state, session, trophySubject, questionStars)
        : [],
    [state, session],
  );
  const independent = independentCorrect(session);
  const failedReview = review?.kind === "repair" || review?.kind === "superseded";
  const sealCue = useMemo<AionCue | undefined>(
    () => (review?.kind === "sealed" ? { action: "happy", token: 1 } : undefined),
    [review?.kind],
  );
  // Sequence (presentation only).
  const motion = useMotionAllowed();
  const tickRef = useRef<HTMLElement>(null);
  const datesRef = useRef<HTMLDivElement>(null);
  const trophyRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLSpanElement>(null);
  const running = useRef<{ animations: Animation[]; frame: number }>({
    animations: [],
    frame: 0,
  });
  const [playing, setPlaying] = useState(false);
  const skip = () => {
    const run = running.current;
    cancelAnimationFrame(run.frame);
    for (const a of run.animations) {
      try {
        a.finish();
      } catch {
        a.cancel();
      }
    }
    run.animations = [];
    if (tickRef.current) delete tickRef.current.dataset.tick;
    setPlaying(false);
  };
  // The app setting is read too: on a cold reload this effect can run before
  // App writes <html data-motion>.
  const sequence = motion && state.settings.motion;
  useEffect(() => {
    if (!sequence) return;
    const run = running.current;
    const reveal = (el: Element | null, delay: number) => {
      const a = animate(
        el,
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: duration.base, easing: easing.out, delay, fill: "backwards" },
      );
      if (a) run.animations.push(a);
    };
    const tickFor = duration.scene;
    let at = tickFor;
    const rows = [
      ...(datesRef.current ? Array.from(datesRef.current.querySelectorAll(":scope > .result-reviews > div, :scope > .review-outcome")) : []),
    ];
    rows.forEach((row) => {
      reveal(row, at);
      at += duration.fast;
    });
    if (sealRef.current) {
      const a = animate(
        sealRef.current,
        [
          { opacity: 0, transform: "scale(0.6)" },
          { opacity: 1, transform: "scale(1)" },
        ],
        { duration: duration.slow, easing: easing.spring, delay: at, fill: "backwards" },
      );
      if (a) run.animations.push(a);
      at += duration.slow;
    }
    if (trophyRef.current) {
      reveal(trophyRef.current, at);
      at += duration.base;
    }
    const el = tickRef.current;
    const final = independent;
    const started = performance.now();
    setPlaying(true);
    const step = (now: number) => {
      const k = Math.min(1, (now - started) / tickFor);
      if (el) {
        if (k < 1) el.dataset.tick = `${Math.round(final * k)}/${session.responses.length}`;
        else delete el.dataset.tick;
      }
      if (k < 1) run.frame = requestAnimationFrame(step);
    };
    if (final > 0) run.frame = requestAnimationFrame(step);
    const done = setTimeout(() => setPlaying(false), at + duration.base);
    return () => {
      clearTimeout(done);
      cancelAnimationFrame(run.frame);
      for (const a of run.animations) a.cancel();
      run.animations = [];
      if (el) delete el.dataset.tick;
      setPlaying(false);
    };
    // The sequence plays once per opened result.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sequence]);
  const nextLater = review?.later.find((l) => !l.sealed);
  const dayWord = (day: string) =>
    day === today
      ? "bugün"
      : day === addDays(today, 1)
        ? "yarın"
        : `${formatDate(day, locale)} günü`;
  return (
    <section className="result-page">
      <Aion celebrate={!failedReview && !sealCue} cue={sealCue} size={192} />
      <span className="eyebrow">{t("saved")}</span>
      <h1>{t("sessionDone")}</h1>
      <p className="muted">{t("resultBody")}</p>
      <div className="result-stats">
        <div>
          <strong>
            {session.responses.filter((r) => r.correct).length}/
            {session.responses.length}
          </strong>
          <span>{t("correct")}</span>
        </div>
        <div>
          <strong className="result-tick" ref={tickRef}>
            {independent}/{session.responses.length}
          </strong>
          <span>{t("independent")}</span>
        </div>
        <div>
          <strong>{session.responses.filter((r) => r.assisted).length}</strong>
          <span>{t("assisted")}</span>
        </div>
      </div>
      {state.settings.gamification && (
        <p className={`result-xp${earned.earned ? " earned" : ""}`}>
          {earned.earned > 0 ? (
            <>
              <strong>+{earned.earned} XP</strong> kazandın.
            </>
          ) : earned.reason === "no-answers" ? (
            "Bu oturumda cevap kaydı olmadığı için XP yazılmadı."
          ) : earned.reason === "below-half" ? (
            `Bu oturum XP getirmedi: XP, cevapların en az yarısı doğru olunca gelir (bu kez ${earned.correct}/${earned.answered}). Yanlışların ceza sayılmaz; hangi sorulara döneceğimizi gösterir.`
          ) : session.reviewId ? (
            "Bu tekrarın XP'si daha önce kazanıldı; aynı tekrar ikinci kez XP vermez."
          ) : (
            "Bu dersin XP'si daha önce kazanıldı; aynı ders ikinci kez XP vermez."
          )}
        </p>
      )}
      <div className="result-sequence" ref={datesRef}>
        {review && (
          <section
            className={`panel review-outcome review-outcome-${review.kind}`}
            aria-labelledby="review-outcome-heading"
          >
            {review.kind === "sealed" ? (
              <>
                <h2 id="review-outcome-heading">
                  <span className="review-seal" ref={sealRef} aria-hidden="true">
                    <Stamp size={22} />
                  </span>
                  Tekrar mühürlendi
                </h2>
                <p>
                  {repeatName(review.stage)} ({review.stage}. gün):{" "}
                  {review.attempt.unaidedCorrect}/{review.attempt.answered}{" "}
                  yardımsız doğru. Mühür için %
                  {Math.round(REVIEW_SEAL_RATIO * 100)} yeterliydi.
                </p>
                {nextLater && (
                  <p className="small muted">
                    Sıradaki durak: {nextLater.stage}. gün,{" "}
                    {formatDate(nextLater.originalDueDate, locale)}.
                  </p>
                )}
              </>
            ) : review.kind === "repair" ? (
              <>
                <h2 id="review-outcome-heading">
                  <Wrench size={20} aria-hidden="true" /> Kısa onarım geliyor
                </h2>
                <p>
                  <strong>
                    Bu tekrar henüz mühürlenmedi: {dayWord(review.repairDate)}{" "}
                    yalnız kaçırdığın {review.missed} soruyu ve benzerlerini
                    soracağım.
                  </strong>
                </p>
                <p className="small">
                  {review.attempt.unaidedCorrect}/{review.attempt.answered}{" "}
                  yardımsız doğru; mühür için en az %
                  {Math.round(REVIEW_SEAL_RATIO * 100)} gerekir. Onarım:{" "}
                  {formatDate(review.repairDate, locale)} · {review.repairCount}{" "}
                  soru.
                </p>
                {review.later.length > 0 && (
                  <p className="small muted">
                    Sonraki aşamalar özgün tarihlerinde kalır:{" "}
                    {review.later
                      .map(
                        (l) =>
                          `${l.stage}. gün ${formatDate(l.originalDueDate, locale)}`,
                      )
                      .join(", ")}
                    .
                  </p>
                )}
              </>
            ) : (
              <>
                <h2 id="review-outcome-heading">Bu deneme mühürlemedi</h2>
                <p className="small muted">
                  {review.outcome.status === "sealed"
                    ? `Tekrar sonraki denemede mühürlendi (${formatDate(review.outcome.sealedDate!, locale)}).`
                    : `Onarım sürüyor: sıradaki deneme ${formatDate(review.outcome.dueDate, locale)}.`}
                </p>
              </>
            )}
          </section>
        )}
        {plan.length > 0 && (
          <div className="panel result-reviews">
            <h2>{t("reviewDates")}</h2>
            {plan.map((p) => (
              <div key={p.id}>
                <span>
                  {t("day")} {p.stage}
                </span>
                <strong>
                  {p.scheduled
                    ? formatDate(p.scheduled, locale)
                    : t("noAvailability")}
                </strong>
                {p.scheduled !== p.targetDate && (
                  <span className="small muted">
                    {t("originalDue")}: {formatDate(p.targetDate, locale)}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      {trophies.length > 0 && (
        <div className="panel result-trophies" ref={trophyRef}>
          <h2>
            <Trophy size={20} aria-hidden="true" /> Yeni kupa
          </h2>
          <ul>
            {trophies.map((tr) => (
              <li key={tr.id}>
                <strong>{tr.title}</strong>{" "}
                <span className="small muted">
                  {tr.platinum ? "Platin" : TIER_NAME[tr.tier]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {playing && (
        <button
          type="button"
          className="text-button result-skip"
          onClick={skip}
          aria-label="Sonuç gösterimini geç"
        >
          <SkipForward size={16} aria-hidden="true" /> Geç
        </button>
      )}
      <PastExamQuestions
        topicId={lessonTopic[lesson.id]}
        subjectId={lesson.subjectId}
      />
      <div className="result-actions">
        <button className="primary" onClick={() => navigate("/today")}>
          {t("goToday")}
          <ArrowRight size={18} />
        </button>
        <button className="secondary" onClick={() => start(lesson)}>
          {t("redo")}
        </button>
      </div>
      <p className="small muted">{t("noDoubleXp")}</p>
    </section>
  );
}
