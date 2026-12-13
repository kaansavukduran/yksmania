import { normalizeSearchText } from "../domain/searchText";
import { geometryExpansion032Ids } from "../data/supplementalTopics032";
import { geometryCircle040Ids } from "../learning/geometryCircle040";
import { lessonGuides } from "../learning/guides";
import { workshopLink, workshopTitles } from "../learning/player/workshops";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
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

const geometryOrder = new Map<string, number>([
  ...geometryFoundation031Ids,
  ...geometryExpansion032Ids,
  ...geometryCircle040Ids,
].map((id, index) => [id, index]));

function rank(lesson: Lesson) {
  return geometryOrder.get(lesson.id) ?? geometryOrder.size;
}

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
  showWorkshops = false,
}: {
  showWorkshops?: boolean;
  start: (l: Lesson) => void;
  mode?: "theory" | "questions";
}) {
  const { t, l } = useApp();
  const saved = typeof window === "undefined" ? undefined : window.history.state?.courseList;
  const back = saved?.mode === mode ? saved : undefined;
  const [exam, setExam] = useState(back?.exam === "AYT" ? "AYT" : "TYT");
  const [search, setSearch] = useState<string>(typeof back?.search === "string" ? back.search : "");
  const [filterWorkshops, setFilterWorkshops] = useState(back ? back.filterWorkshops === true : showWorkshops);
  const workshopsOnly = mode === "theory" && filterWorkshops;
  const [open, setOpen] = useState<string | null>(typeof back?.open === "string" ? back.open : null);
  // Remember only this browser history entry. A fresh visit to the catalogue
  // should not inherit a previous subject, query or workshop filter.
  function remember(lessonId: string, alternateTitle?: string) {
    const courseList = { mode, exam, search, filterWorkshops, open, lessonId, alternateTitle };
    window.history.replaceState({ ...window.history.state, courseList }, "");
  }
  const returnLink = useRef<HTMLAnchorElement>(null);
  const returnTo = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const target = returnLink.current ?? returnTo.current;
    if (!target) return;
    const frame = requestAnimationFrame(() => {
      // A keyboard user can already have moved to the filter before this frame.
      const focused = document.activeElement;
      if (!target.isConnected || (focused && focused !== document.body && focused !== target)) return;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "center" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);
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
  const showShared = !workshopsOnly && mode === "theory" && exam === "AYT" && sharedMatches.length > 0;
  const filtered = useMemo(() => {
    const matches = (title: string) => normalizeSearchText(title).includes(query);
    return subjects.filter(subject => subject.exam === exam).flatMap(subject => {
      const bySubject = matches(l(subject.name));
      const ready = lessons.filter(lesson => {
        if (lesson.subjectId !== subject.id) return false;
        if (mode === "questions") return lesson.questions.length > 0 && (bySubject || matches(l(lesson.title)));
        if (lesson.tags.includes("soru-seti")) return false;
        const titles = workshopTitles[lesson.id];
        if (workshopsOnly && !titles?.length) return false;
        return bySubject || matches(l(lesson.title)) || titles?.some(matches);
      });
      const showCatalogue = !workshopsOnly && (
        bySubject || subject.topics.some(matches) || (showShared && subject.id === aytMathematicsId)
      );
      if (!ready.length && !showCatalogue) return [];
      return [{ subject, ready: ready.sort((a, b) => rank(a) - rank(b)) }];
    });
  }, [exam, query, l, mode, showShared, workshopsOnly]);
  // Search never changes the student's selected exam. Show named matches in the
  // other exam only when this exam has no matching lesson.
  const otherExam = exam === "TYT" ? "AYT" : "TYT";
  const suggestions = useMemo(() => {
    if (!query || mode !== "theory" || filtered.length) return [];
    return lessons.flatMap(lesson => {
      const titles = workshopTitles[lesson.id];
      if (!titles || subjectById(lesson.subjectId)?.exam !== otherExam) return [];
      return titles.filter(title => normalizeSearchText(title).includes(query))
        .map(title => ({ lesson, title }));
    });
  }, [query, mode, filtered, otherExam]);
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
        {mode === "theory" && (
          <label className="workshop-filter">
            <input type="checkbox" checked={workshopsOnly}
              onChange={event => setFilterWorkshops(event.currentTarget.checked)} />
            {t("workshopsOnly")}
          </label>
        )}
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
        {filtered.map(({ subject, ready }) => {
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
                    {t(workshopsOnly ? "workshopTopics" : mode === "theory" ? "readyNarratives" : "readyQuestionSets")}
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
                      <h3>{t(workshopsOnly ? "workshopsOnly" : mode === "theory" ? "readyNarratives" : "readyQuestionSets")}</h3>
                      {ready.map((lesson) => {
                        const workshops = mode === "theory" ? workshopTitles[lesson.id] ?? [] : [];
                        const titles = workshopsOnly ? workshops : workshops.filter(
                          title => query && normalizeSearchText(title).includes(query)
                        );
                        return (
                          <Fragment key={lesson.id}>
                            <button
                              className={titles.length ? "ready-topic has-workshops" : "ready-topic"}
                              data-lesson-id={lesson.id}
                              ref={back?.lessonId === lesson.id ? returnTo : undefined}
                              onClick={() => { remember(lesson.id); start(lesson); }}
                            >
                              <span>
                                {l(lesson.title)}
                                <small>
                                  {mode === "theory"
                                    ? `${lessonGuides.get(lesson.id)?.minutes ?? lesson.minutes} ${t("minutes")}`
                                    : `${lesson.questions.length} ${isSourceQuestionLesson(lesson.id) ? "kaynak sorusu" : t("originalQuestions")}`}
                                  {mode === "theory" && workshopTitles[lesson.id]?.length > 0 &&
                                    ` · ${workshopTitles[lesson.id].length} ${t("workshopCount")}`}
                                </small>
                              </span>
                              <ArrowRight size={18} />
                            </button>
                            {titles.length > 0 && (
                              <div className="course-workshops">
                                {titles.map(title => (
                                  <a key={title}
                                    href={workshopLink(lesson.id, title)}
                                    onClick={() => remember(lesson.id)}>
                                    {title}
                                    <ArrowRight size={16} aria-hidden="true" />
                                  </a>
                                ))}
                              </div>
                            )}
                          </Fragment>
                        );
                      })}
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
                  {!workshopsOnly && (!query || topics.length > 0) && (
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
                  {!workshopsOnly && !query && hasOsymData(subject.id) && (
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
      {!!suggestions.length && (
        <section className="alternate-workshops" aria-labelledby="other-exam-matches">
          <div role="status"><h2 id="other-exam-matches">{t("alternateWorkshops").replace("{exam}", otherExam)}</h2></div>
          <div className="course-workshops">
            {suggestions.map(({ lesson, title }) => (
              <a key={lesson.id + title} href={workshopLink(lesson.id, title)}
                ref={back?.lessonId === lesson.id && back?.alternateTitle === title ? returnLink : undefined}
                onClick={() => remember(lesson.id, title)}>
                <span><small>{l(lesson.title)}</small>{title}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      )}
      {!filtered.length && !suggestions.length && <Empty text={t("noResults")} />}
      <p className="scope-note">{t("curriculumScope").replace("{n}", String(contentCounts.officialHeadings))}</p>
    </>
  );
}
