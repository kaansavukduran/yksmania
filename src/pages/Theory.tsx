import { buildEssayNote, essayLessonId, essaySectionTitle, lessonNoteLimit } from "../learning/essayNote";
import { academyEpisodeForLesson } from "../learning/academyEpisodes";
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { narrativeById } from "../learning/narratives";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useApp } from "../store";
import { lessonById, subjectById } from "../domain/content";
import type { AppState, Lesson, ReviewStage } from "../domain/model";
import { VisualLab } from "../learning/VisualLab";
import { Aion } from "../components/Aion";
import { StudyTimer } from "../components/StudyTimer";
import { GuidedReading } from "../learning/GuidedReading";
import { readGuideMode, type GuideMode } from "../learning/player/mode";
import { studyGuide } from "../learning/guides";
import { TheoryReviewAction } from "../components/LearningReviews";
import { TopicCompletion } from "../components/StudyPlanning";
import { lessonTopic, topicLessons } from "../domain/studyPlan";
import { animate, duration, easing } from "../motion/motion";
import { OsymTopicPanel } from "../components/OsymPatterns";
import { OriginalExerciseReader } from "../learning/OriginalExerciseReader";
const NarrativeRecall = lazy(() =>
  import("../learning/NarrativeExplorer").then((module) => ({
    default: module.NarrativeRecall,
  })),
);
/**
 * The moment “Konuyu çalıştım” is saved: the review dates the completion card
 * already lists arrive one after another and a polite live region reads them.
 * It only watches the rendered completion button; it reads and writes no
 * state, and undo works through the same button as before.
 */
function useCompletionMoment(lessonId: string) {
  // A callback ref: in the lesson player the completion box mounts only at
  // the end of the lesson, after the recall round.
  const [root, box] = useState<HTMLDivElement | null>(null);
  const [message, setMessage] = useState({ lessonId, text: "" });
  const currentLesson = useRef(lessonId);
  currentLesson.current = lessonId;
  useEffect(() => {
    if (!root || typeof MutationObserver === "undefined") return;
    const pressed = () =>
      root.querySelector(".topic-completion > button")?.getAttribute("aria-pressed") === "true";
    // Opening a lesson that is already completed is not a new moment.
    let done = pressed();
    const observer = new MutationObserver(() => {
      if (currentLesson.current !== lessonId) return;
      const now = pressed();
      if (now === done) return;
      done = now;
      if (!now) {
        setMessage({ lessonId, text: "Çalışma kaydı geri alındı. Tekrar tarihleri kaldırıldı." });
        return;
      }
      const targets = root.querySelector(".topic-repeat-targets");
      const dates = targets?.textContent?.replace(/\s+/g, " ").trim();
      setMessage({
        lessonId,
        text: dates
          ? `Konu çalışıldı olarak kaydedildi. ${dates}`
          : "Konu çalışıldı olarak kaydedildi.",
      });
      animate(
        root.querySelector(".completed-topic"),
        {
          boxShadow: [
            "0 0 0 0 color-mix(in srgb, var(--mint) 55%, transparent)",
            "0 0 0 8px color-mix(in srgb, var(--mint) 0%, transparent)",
          ],
        },
        { duration: duration.scene, easing: easing.out },
      );
      // First the line, then 3., 7. and 21. gün in reading order.
      root.querySelectorAll(".topic-repeat-targets, .topic-repeat-targets span").forEach((el, i) =>
        animate(
          el,
          [
            { opacity: 0, transform: "translateY(6px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: duration.slow, easing: easing.out, delay: i * duration.fast, fill: "backwards" },
        ),
      );
    });
    observer.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["aria-pressed"],
    });
    return () => observer.disconnect();
  }, [lessonId, root]);
  return { box, announcement: message.lessonId === lessonId ? message.text : "" };
}
const VideoRecommendations031 = lazy(() =>
  import("../learning/VideoRecommendations031").then((module) => ({
    default: module.VideoRecommendations031,
  })),
);
export function Theory({
  id,
  workshop,
  practice,
  navigate,
  reviewStage,
}: {
  id: string;
  workshop?: string;
  practice: (lesson: Lesson) => void;
  navigate: (r: string) => void;
  reviewStage?: ReviewStage;
}) {
  const { state, t, l, update, commit } = useApp();
  const noteInput = useRef<HTMLTextAreaElement>(null);
  const lesson = lessonById(id);
  const completion = useCompletionMoment(id);
  // Reading mode is a device preference; the lesson player is the default.
  const [mode, setMode] = useState<GuideMode>(readGuideMode);
  const [atEnd, setAtEnd] = useState(false);
  const onAtEndChange = useCallback((value: boolean) => setAtEnd(value), []);
  if (!lesson)
    return (
      <section className="panel empty">
        <h1>{t("courses")}</h1>
        <p>{t("noResults")}</p>
        <button className="primary" onClick={() => navigate("/courses")}>
          {t("courses")}
        </button>
      </section>
    );
  const subject = subjectById(lesson.subjectId)!;
  const noteKey = "lesson:" + lesson.id;
  const readNote = (data: AppState) => data.notes[noteKey] ??
    (data.draft?.lessonId === lesson.id ? data.draft.note : "");
  const note = readNote(state);
  const essay = lesson.id === essayLessonId ? buildEssayNote(note) : null;

  async function openEssayNote() {
    const input = noteInput.current;
    if (!essay?.existing) {
      try {
        await commit((saved) => {
          const next = buildEssayNote(readNote(saved));
          return next.existing || !next.fits ? saved : {
            ...saved, notes: { ...saved.notes, [noteKey]: next.text },
          };
        });
      } catch {
        return;
      }
    }
    if (input === noteInput.current) input?.focus();
  }

  const guide = studyGuide(lesson.id);
  const relatedTopic = lessonTopic[lesson.id];
  const academyEpisode = academyEpisodeForLesson(lesson.id);
  const questionSetCount = relatedTopic
    ? topicLessons(relatedTopic).filter((l) => l.questions.length > 0).length
    : 0;
  const player = !!guide && mode === "page";
  const objectives = (
    <>
      <h2>{t("objectives")}</h2>
      <ul>
        {(guide?.objectives ?? lesson.objectives.map(l)).map((v, i) => (
          <li key={i}>{v}</li>
        ))}
      </ul>
    </>
  );
  const extras = (
    <>
      <OriginalExerciseReader
        lessonId={lesson.id}
        onPractice={(id) => {
          const set = lessonById(id);
          if (set) practice(set);
        }}
      />
      <Suspense fallback={<p role="status">Video önerileri açılıyor…</p>}>
        <VideoRecommendations031 lessonId={lesson.id} />
      </Suspense>
      {relatedTopic && <OsymTopicPanel topicId={relatedTopic} subjectId={lesson.subjectId} embedded />}
      <div className="source-box">
        <strong>{t("sourceInfo")}</strong>
        <p>{guide?.source ?? l(lesson.source)}</p>
      </div>
    </>
  );
  const completionBlock =
    reviewStage && lessonTopic[lesson.id] ? (
      <TheoryReviewAction
        topicId={lessonTopic[lesson.id]}
        stage={reviewStage}
        navigate={navigate}
      />
    ) : (
      lessonTopic[lesson.id] && (
        <div ref={completion.box} className="topic-completion-moment">
          <TopicCompletion id={lessonTopic[lesson.id]} mode="theory" />
        </div>
      )
    );
  const questionActions = (label: string) =>
    lesson.questions.length > 0 ? (
      <div className="lesson-question-actions">
        <button className="primary" onClick={() => practice(lesson)}>
          {label}
          <ArrowRight size={18} />
        </button>
        {questionSetCount > 1 && (
          <button
            className="secondary"
            onClick={() =>
              navigate(`/topic?id=${relatedTopic}&mode=questions`)
            }
          >
            Bu konunun soru setleri ({questionSetCount})
          </button>
        )}
      </div>
    ) : (
      <p className="small muted">
        Bu konu şu aşamada anlatım olarak hazır. Soru seti ayrı aşamada
        hazırlanacak.
      </p>
    );
  return (
    <>
      <button
        className="text-button back-link"
        onClick={() => navigate("/courses")}
      >
        <ArrowLeft size={17} />
        {t("courses")}
      </button>
      <header className={player ? "study-heading player-heading" : "study-heading"}>
        <div className="study-title">
          <span className="eyebrow">
            {subject.exam} · {l(subject.name)} · {t("courses")}
          </span>
          <h1>{l(lesson.title)}</h1>
          {academyEpisode && (
            <a
              className="academy-lesson-link"
              href={`#/academy?id=${encodeURIComponent(academyEpisode.id)}`}
            >
              Hikâyeyle çalış · {academyEpisode.title}
            </a>
          )}
        </div>
        {!player && <StudyTimer />}
      </header>
      <div className="study-layout">
        <article className={player ? "panel lesson-article is-player" : "panel lesson-article"}>
          {!player && objectives}
          {guide ? (
            <GuidedReading
              key={JSON.stringify([guide.id, workshop])}
              guide={guide}
              workshop={workshop}
              mode={mode}
              onModeChange={setMode}
              heading={l(lesson.title)}
              tools={
                <>
                  <StudyTimer />
                  <div className="player-objectives">{objectives}</div>
                </>
              }
              notices={[t("readingNotMastery")]}
              onAtEndChange={onAtEndChange}
              endSlot={
                <>
                  {completionBlock}
                  {questionActions("Soruları başlat")}
                </>
              }
              sectionActivity={essay ? {
                title: essaySectionTitle,
                content: (
                  <div>
                    <p>Kendi sorunu seç veya “Okul kütüphanesi daha geç kapanmalı mı?” sorusuyla başla. Savına bir gerekçe ve bir karşı görüş ekle.</p>
                    <button
                      className="secondary"
                      type="button"
                      disabled={!essay.fits}
                      onClick={() => void openEssayNote()}
                    >
                      {essay.existing ? "Deneme taslağına git" : "Yazma şablonunu ders notuna ekle"}
                    </button>
                    {!essay.fits && <p className="small muted">Ders notunda şablon için yer yok. Notu kısalttıktan sonra tekrar dene.</p>}
                  </div>
                ),
              } : undefined}
              recallSupplement={
                narrativeById.has(lesson.id) ? (
                  <Suspense fallback={<p>Hatırlama alanı açılıyor…</p>}>
                    <NarrativeRecall id={lesson.id} />
                  </Suspense>
                ) : undefined
              }
            />
          ) : (
            <>
              <VisualLab id={lesson.id} />
              {lesson.body.map((v, i) => (
                <section key={i}>
                  <h2>{l(v.title)}</h2>
                  <p>{l(v.text)}</p>
                </section>
              ))}
            </>
          )}
          {!guide && narrativeById.has(lesson.id) && (
            <Suspense fallback={<p>Hatırlama alanı açılıyor…</p>}>
              <NarrativeRecall id={lesson.id} />
            </Suspense>
          )}
          {/* In the lesson player the after-lesson material follows the last
              scene; the completion and “Soruları başlat” sit in that scene,
              after the recall round. */}
          {(!player || atEnd) && extras}
          {!player && completionBlock}
          <p className="sr-only" aria-live="polite">
            {completion.announcement}
          </p>
          {!player && questionActions(t("startQuestions"))}
        </article>
        <aside className="panel study-notes" aria-label={t("studyNotes")}>
          <h2>{t("note")}</h2>
          <textarea
            key={noteKey}
            ref={noteInput}
            value={note}
            aria-label={t("note")}
            placeholder={t("notePlaceholder")}
            maxLength={lessonNoteLimit}
            onChange={(e) => {
              void update((s) => ({
                ...s,
                notes: { ...s.notes, [noteKey]: e.target.value },
              })).catch(() => {});
            }}
          />
          {!player && <p className="small muted">{t("readingNotMastery")}</p>}
          <Aion size={144} />
        </aside>
      </div>
    </>
  );
}
