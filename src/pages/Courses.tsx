import { normalizeSearchText } from "../domain/searchText";
import { geometryExpansion032Ids } from "../data/supplementalTopics032";
import { geometryCircle040Ids } from "../learning/geometryCircle040";
import { lessonGuides } from "../learning/guides";
import { useEffect, useMemo, useRef, useState } from "react";
import { motionAllowed } from "../motion/motion";
import { Search, ChevronDown, ArrowRight } from "lucide-react";
import { useApp } from "../store";
import { lessons, subjectById, subjects } from "../domain/content";
import { studyTopicById } from "../domain/studyPlan";
import curriculum from "../data/curriculum.json";
import { OsymHeatmap, hasOsymData } from "../components/OsymPatterns";
import { Empty, SubjectMark } from "../components/Shared";
import type { Lesson } from "../domain/model";
import { StudyTimer } from "../components/StudyTimer";
import { contentCounts } from "../domain/counts";
import { geometryFoundation031Ids } from "../data/supplementalTopics031";
import {
  originalExercisesForLesson,
  isSourceQuestionLesson,
} from "../learning/sourceExercises024";
import { OriginalExerciseReader } from "../learning/OriginalExerciseReader";

const aytMathematicsId = "ayt-matematik";
const sharedCountingTopics = [
  "topic-tyt-mat-permutasyon-kaynak-032",
  "topic-tyt-mat-tekrarli-permutasyon-kaynak-033",
  "topic-tyt-mat-kombinasyon-kaynak-034",
  "topic-tyt-mat-binom-kaynak-035",
  "topic-tyt-mat-olasilik-kaynak-036",
].map(studyTopicById).filter((topic) => topic !== undefined);

export function Courses({
  start,
  mode = "theory",
}: {
  start: (l: Lesson) => void;
  mode?: "theory" | "questions";
}) {
  const { t, l } = useApp();
  const [exam, setExam] = useState("TYT");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  // Telefonda açılan dersin içeriği ekranın altında kalabilir (üstteki açık
  // ders kapanınca sayfa da kayar). Açılan başlığı görünür alana getir; odağı
  // açma düğmesinde bırak.
  const panels = useRef(new Map<string, HTMLElement>());
  const revealOnOpen = useRef(false);
  useEffect(() => {
    if (!open || !revealOnOpen.current) return;
    revealOnOpen.current = false;
    const frame = requestAnimationFrame(() => {
      const panel = panels.current.get(open);
      if (!panel) return;
      const top = panel.getBoundingClientRect().top;
      if (top >= 0 && top <= window.innerHeight * 0.35) return;
      panel.scrollIntoView({
        block: "start",
        behavior: motionAllowed() ? "smooth" : "auto",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);
  const query = normalizeSearchText(search);
  const aytMathematics = subjectById(aytMathematicsId);
  const matchesSubject = aytMathematics && normalizeSearchText(l(aytMathematics.name)).includes(query);
  const sharedMatches = sharedCountingTopics.filter((topic) =>
    matchesSubject || normalizeSearchText(topic.title).includes(query) ||
    (topic.id !== "topic-tyt-mat-olasilik-kaynak-036" && "sayma".includes(query)),
  );
  const showShared = mode === "theory" && exam === "AYT" && sharedMatches.length > 0;
  const filtered = useMemo(
    () =>
      subjects.filter(
        (s) =>
          s.exam === exam &&
          ((showShared && s.id === aytMathematicsId) ||
            normalizeSearchText(l(s.name)).includes(query) ||
            lessons.some(
              (lesson) =>
                lesson.subjectId === s.id &&
                (mode === "theory"
                  ? !lesson.tags.includes("soru-seti")
                  : lesson.questions.length > 0) &&
                normalizeSearchText(l(lesson.title)).includes(query),
            ) ||
            s.topics.some((v) => normalizeSearchText(v).includes(query))),
      ),
    [exam, query, l, mode, showShared],
  );
  return (
    <>
      <header className="page-heading course-heading">
        <div>
          <h1>{t(mode === "theory" ? "courses" : "questions")}</h1>
          <span className="small muted">
            {mode === "theory"
              ? `${contentCounts.officialHeadings} ana başlık · ${contentCounts.readyLessons} hazır anlatım`
              : `${contentCounts.questionSets} soru seti · ${contentCounts.originalQuestions.toLocaleString("tr-TR")} özgün soru`}
          </span>
        </div>
        <StudyTimer />
      </header>
      <p className="lead muted">
        {t(mode === "theory" ? "theoryIntro" : "questionsIntro")}
      </p>
      <div className="toolbar course-toolbar">
        <div className="segmented" aria-label={t("examChoice")}>
          {["TYT", "AYT"].map((x) => (
            <button
              key={x}
              className={exam === x ? "active" : ""}
              aria-pressed={exam === x}
              onClick={() => {
                setExam(x);
                setOpen(null);
              }}
            >
              {x}
            </button>
          ))}
        </div>
        <label className="search">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("search")}
            aria-label={t("search")}
          />
        </label>
      </div>
      <div className="subject-grid">
        {filtered.map((subject) => {
          const ready = lessons
            .filter(
              (v) =>
                v.subjectId === subject.id &&
                (mode === "theory"
                  ? !v.tags.includes("soru-seti")
                  : v.questions.length > 0) &&
                (!query ||
                  normalizeSearchText(l(subject.name)).includes(query) ||
                  normalizeSearchText(l(v.title)).includes(query)),
            )
            .sort((a, b) => {
              const ids: readonly string[] = [
                ...geometryFoundation031Ids,
                ...geometryExpansion032Ids,
                ...geometryCircle040Ids,
              ];
              const rank = (id: string) => {
                const index = ids.indexOf(id);
                return index < 0 ? ids.length : index;
              };
              return rank(a.id) - rank(b.id);
            });
          const expanded = open === subject.id || !!query;
          const topics = curriculum.filter(
            (v) =>
              v.subjectId === subject.id &&
              (!query || normalizeSearchText(v.title).includes(query)),
          );
          return (
            <section
              className="panel subject-panel"
              key={subject.id}
              style={{ scrollMarginTop: "0.75rem" }}
              ref={(node) => {
                if (node) panels.current.set(subject.id, node);
                else panels.current.delete(subject.id);
              }}
            >
              <button
                className="subject-header"
                aria-expanded={expanded}
                onClick={() => {
                  const opening = open !== subject.id;
                  revealOnOpen.current = opening && !query;
                  setOpen(opening ? subject.id : null);
                }}
              >
                <SubjectMark id={subject.id} />
                <span>
                  <h2>{l(subject.name)}</h2>
                  <span className="small muted">
                    {subject.topics.length} {t("topics")} · {ready.length}{" "}
                    {t(
                      mode === "theory"
                        ? "readyNarratives"
                        : "readyQuestionSets",
                    )}
                  </span>
                </span>
                <ChevronDown size={18} className={expanded ? "rotated" : ""} />
              </button>
              {expanded && (
                <div className="subject-content">
                  {showShared && subject.id === aytMathematicsId && (
                    <nav className="ready-topic-list shared-course-links" aria-labelledby="shared-counting-title">
                      <h3 id="shared-counting-title">{t("sharedCountingTopics")}</h3>
                      <ul>
                        {sharedMatches.map((topic) => (
                          <li key={topic.id}>
                            <a className="ready-topic" href={`#/topic?id=${encodeURIComponent(topic.id)}`}>
                              {topic.title.endsWith("syon") ? <>{topic.title.slice(0, -3)}<wbr />yon</> : topic.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  )}
                  {!!ready.length && (
                    <div className="ready-topic-list">
                      <h3>
                        {t(
                          mode === "theory"
                            ? "readyNarratives"
                            : "readyQuestionSets",
                        )}
                      </h3>
                      {ready.map((lesson) => (
                        <button
                          className="ready-topic"
                          data-lesson-id={lesson.id}
                          key={lesson.id}
                          onClick={() => start(lesson)}
                        >
                          <span>
                            {l(lesson.title)}
                            <small>
                              {mode === "theory"
                                ? `${lessonGuides.get(lesson.id)?.minutes ?? lesson.minutes} ${t("minutes")}`
                                : `${lesson.questions.length} ${isSourceQuestionLesson(lesson.id) ? "kaynak sorusu" : t("originalQuestions")}`}
                            </small>
                          </span>
                          <ArrowRight size={18} />
                        </button>
                      ))}
                    </div>
                  )}
                  {mode === "questions" &&
                    ready
                      .filter(
                        (lesson) =>
                          originalExercisesForLesson(lesson.id).length > 0,
                      )
                      .map((lesson) => (
                        <details
                          key={`sources-${lesson.id}`}
                          className="source-exercise-catalogue"
                        >
                          <summary>
                            {l(lesson.title)} · Kaynak alıştırmalarını aç
                          </summary>
                          <OriginalExerciseReader
                            lessonId={lesson.id}
                            onPractice={(id) => {
                              const set = lessons.find(
                                (lesson) => lesson.id === id,
                              );
                              if (set) start(set);
                            }}
                          />
                        </details>
                      ))}
                  {(!query || topics.length > 0) && (
                    <details className="curriculum-details" open={!!query}>
                      <summary>
                        {t("topicMap")} ({subject.topics.length})
                      </summary>
                      <ul className="curriculum-list">
                        {topics.map((topic) => (
                          <li key={topic.id}>
                            <span>{topic.title}</span>
                            <span className="small muted">
                              {t("catalogueHeading")}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                  {!query && hasOsymData(subject.id) && (
                    <details className="curriculum-details">
                      <summary>ÖSYM sıklık haritası</summary>
                      <OsymHeatmap
                        subjectId={subject.id}
                        topics={curriculum.filter((v) => v.subjectId === subject.id)}
                        embedded
                      />
                    </details>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
      {!filtered.length && <Empty text={t("noResults")} />}
      <p className="scope-note">{t("curriculumScope").replace("{n}", String(contentCounts.officialHeadings))}</p>
    </>
  );
}
