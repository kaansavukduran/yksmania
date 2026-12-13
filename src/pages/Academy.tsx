import { StoryHelp } from "./academy/StoryHelp";
import { lazy, Suspense, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { Check, List, RotateCcw, Route, Target } from "lucide-react";
import { Aion, type AionCue } from "../components/Aion";
import { SectionFigureView } from "../learning/sectionFigures/figureKit";
import { sourceWords } from "../domain/catalogue";
import { academyEpisodeHref, academyJourney, academyRecordKey, orderedAcademyEpisodes } from "../learning/academyJourney";
import { chapterFrame, greetingState, localDay, regionOfFinale, retryOrder, roadGreeting } from "../learning/academyRoad";
import { useApp } from "../store";
import { AcademyLegacyImport } from "./AcademyLegacyImport";
import { AcademyFinale } from "./academy/AcademyFinale";
import { AcademyRoad } from "./academy/AcademyRoad";
import { describeCourse, type Episode } from "./academy/course";
import { readAcademyView, roadMemory, writeAcademyView, type AcademyView } from "./academy/memory";
import "./academy.css";

const SectionFigure = lazy(() =>
  import("../learning/sectionFigures/registry").then((module) => ({
    default: module.SectionFigure,
  })),
);

type Stage = "intro" | "learn" | "challenge" | "done";

const academyIndex = orderedAcademyEpisodes.map((item) => {
  const course = describeCourse(item);
  return {
    item,
    course,
    searchable: sourceWords([item.title, item.place, course.lessonName, course.subjectName].join(" ")),
  };
});

const stageOrder: Record<Stage, number> = { intro: 0, learn: 1, challenge: 2, done: 3 };

/** Aşama değişiminin yönü: ileri giden aşama sağdan, geri dönen soldan girer. */
export function stageDirection(from: Stage, to: Stage): "forward" | "back" {
  return stageOrder[to] < stageOrder[from] ? "back" : "forward";
}

/** Görevde bir seçeneğin görünen durumu: yalnız kontrol edilen seçenek işaretlenir. */
export function answerState(
  option: { correct?: boolean },
  isSelected: boolean,
  checked: boolean,
): "correct" | "incorrect" | undefined {
  if (!checked || !isSelected) return undefined;
  return option.correct === true ? "correct" : "incorrect";
}

/** Aion’un sözleri arkadaş tarafında, bölümdeki diğer karakterlerin sözleri karşı tarafta durur. */
export function bubbleSide(speaker: string): "aion" | "npc" {
  return speaker.trim() === "Aion" ? "aion" : "npc";
}

const stageLabels: Record<Stage, string> = {
  intro: "Olay yeri",
  learn: "İnceleme",
  challenge: "Görev",
  done: "Sonuç",
};

function AcademyEpisode({ episode }: { episode: Episode }) {
  const { state, commit, t } = useApp();
  const key = academyRecordKey(episode.id);
  const stored = state.explorations[key];
  const stage = stored?.stage;
  const phase: Stage =
    stage === "learn" || stage === "challenge" || stage === "done"
      ? stage
      : "intro";
  const [line, setLine] = useState(0);
  const [evidence, setEvidence] = useState<number>();
  const [answer, setAnswer] = useState<number>();
  const [checked, setChecked] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [direction, setDirection] = useState<"forward" | "back">();
  // Yanlış denemeden sonra "Tekrar dene" ile yeni tur başlar; şıklar yeniden dizilir.
  const [round, setRound] = useState(0);
  const actionButton = useRef<HTMLButtonElement>(null);
  // Bölüm açılınca Aion el sallar; cevap kontrolünde düşünür ya da sevinir.
  const [cue, setCue] = useState<AionCue>({ action: "wave", token: 1 });
  const bubbles = useRef<HTMLOListElement>(null);
  const answerGroup = useRef<HTMLFieldSetElement>(null);
  const tableCaptionId = useId();
  const { answers: sourceAnswers, table } = episode.challenge;
  const episodeHash = Array.from(episode.id).reduce(
    (hash, letter) => (31 * hash + letter.charCodeAt(0)) >>> 0,
    0,
  );
  const offset = episodeHash % sourceAnswers.length;
  const answers = retryOrder(
    [...sourceAnswers.slice(offset), ...sourceAnswers.slice(0, offset)],
    episode.id,
    round,
  );
  const lock = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const previousPhase = useRef(phase);
  const selected =
    answer === undefined ? undefined : answers[answer];
  const { foundation, href, label, topic } = describeCourse(episode);
  const nextStory = phase === "done" ? academyJourney(state.explorations, episode.id) : undefined;
  const frame = chapterFrame(episode.id);

  useEffect(() => {
    if (previousPhase.current !== phase) {
      previousPhase.current = phase;
      heading.current?.focus();
    }
  }, [phase]);

  // Tekrar dene: yeni dizilişte odak ilk şıkka gelir.
  useEffect(() => {
    if (round > 0) answerGroup.current?.querySelector<HTMLInputElement>("input")?.focus();
  }, [round]);

  function showLine(next: number) {
    setLine(next);
    bubbles.current?.children[next]?.scrollIntoView({ block: "nearest" });
  }

  async function advance(next: Stage) {
    if (lock.current) return;
    lock.current = true;
    setDirection(stageDirection(phase, next));
    setSaving(true);
    setSaveError(false);
    try {
      await commit((current) => ({
        ...current,
        explorations: {
          ...current.explorations,
          [key]: {
            ...current.explorations[key],
            stage: next,
            completed:
              next === "done" || current.explorations[key]?.completed === true,
          },
        },
      }));
      setLine(0);
      setEvidence(undefined);
      setAnswer(undefined);
      setChecked(false);
      setRound(0);
    } catch {
      setSaveError(true);
    } finally {
      lock.current = false;
      setSaving(false);
    }
  }

  const activity = episode.activity;
  const scene = episode.scene;
  const figure = "figureTitle" in activity
    ? activity.figure ?? foundation?.pages.find((page) => page.title === activity.figureTitle)?.figure
    : undefined;
  return (
    <>
      <a href="#/academy" className="back-link academy-back">
        Hikâye haritası
      </a>
      <header className="academy-hero panel">
        <div>
          <p className="small muted">{label} · {episode.place}</p>
          <h1>{episode.title}</h1>
          <p>{episode.hook}</p>
          {episode.scopeNote && <p className="muted">{episode.scopeNote}</p>}
          {frame && phase !== "done" && (
            <p className="academy-aion-line">
              <strong>Aion</strong> {frame.intro}
            </p>
          )}
        </div>
        <div className="academy-mascot">
          <Aion size={112} celebrate={phase === "done"} cue={cue} />
        </div>
      </header>
      <nav aria-label="Klasik çalışma" className="academy-links">
        <a href={href}>
          {foundation ? "Klasik ön ders" : "Konu anlatımı ve videolar"}
        </a>
        {topic && (
          <a href={`#/cheatsheets?topic=${encodeURIComponent(topic)}`}>
            Kopya Kağıtları
          </a>
        )}
        {topic && (
          <a href={`#/topic?id=${encodeURIComponent(topic)}&mode=questions`}>
            Alıştırma çöz
          </a>
        )}
      </nav>
      <section
        className="panel academy-stage"
        key={phase}
        data-direction={direction}
        aria-labelledby="academy-stage"
      >
        <h2 id="academy-stage" ref={heading} tabIndex={-1}>
          {stageLabels[phase]}
        </h2>
        {phase === "intro" && (
          <>
            <details open className="academy-example">
              <summary>Hikâye</summary>
              {typeof scene === "string" ? (
                <p>{scene}</p>
              ) : (
                <>
                  <ol className="academy-dialogue" ref={bubbles}>
                    {scene.map((entry, index) => (
                      <li
                        key={index}
                        className="academy-bubble"
                        data-side={bubbleSide(entry.speaker)}
                        aria-current={index === line ? "step" : undefined}
                        style={{ "--bubble-index": index } as CSSProperties}
                      >
                        <strong>{entry.speaker}</strong> {entry.text}
                      </li>
                    ))}
                  </ol>
                  <div className="academy-actions">
                    <button
                      type="button"
                      className="secondary"
                      disabled={line === 0}
                      onClick={() => showLine(line - 1)}
                    >
                      Önceki söz
                    </button>
                    <span>
                      {line + 1} / {scene.length}
                    </span>
                    <button
                      type="button"
                      className="secondary"
                      disabled={line === scene.length - 1}
                      onClick={() => showLine(line + 1)}
                    >
                      Sonraki söz
                    </button>
                  </div>
                </>
              )}
            </details>
            <button
              type="button"
              className="primary"
              disabled={saving}
              onClick={() => void advance("learn")}
            >
              İncelemeye geç
            </button>
          </>
        )}
        {phase === "learn" && (
          <>
            <p>{episode.method}</p>
            <p>{activity.instructions}</p>
            {"figureTitle" in activity ? (
              figure ? (
                <SectionFigureView def={figure} title={activity.figureTitle} />
              ) : (
                <Suspense fallback={<p role="status">Şekil açılıyor…</p>}>
                  <SectionFigure
                    guideId={episode.lessonId}
                    title={activity.figureTitle}
                  />
                </Suspense>
              )
            ) : (
              <>
                <ol className="academy-evidence">
                  {activity.passage.map((sentence, index) => (
                    <li key={sentence}>
                      <button
                        type="button"
                        aria-pressed={evidence === index}
                        onClick={() => setEvidence(index)}
                      >
                        {sentence}
                      </button>
                    </li>
                  ))}
                </ol>
                <p role="status">
                  {evidence === undefined
                    ? ""
                    : evidence === activity.evidence
                      ? "Bu cümle aslın nerede olduğunu ve fotokopi odasına neyin gittiğini birlikte söylüyor."
                      : "Bu cümle, sayfanın aslının nerede olduğunu söylemiyor. Diğer cümleleri incele."}
                </p>
              </>
            )}
            {episode.relatedActivity && (
              <details className="academy-example">
                <summary>{episode.relatedActivity.figureTitle}</summary>
                <p>{episode.relatedActivity.instructions}</p>
                <Suspense fallback={<p role="status">Şekil açılıyor…</p>}>
                  <SectionFigure guideId={episode.lessonId} title={episode.relatedActivity.figureTitle} />
                </Suspense>
              </details>
            )}
            <details className="academy-example">
              <summary>Çözümlü örnek</summary>
              <p>{episode.example.question}</p>
              <ol>
                {episode.example.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </details>
            <button
              type="button"
              className="primary"
              disabled={saving}
              onClick={() => void advance("challenge")}
            >
              Göreve geç
            </button>
          </>
        )}
        {phase === "challenge" && (
          <>
            <h3>{episode.challenge.title}</h3>
            <fieldset className="academy-answers" ref={answerGroup}>
              <legend>{episode.challenge.question}</legend>
              {episode.challenge.figure && (
                <SectionFigureView
                  def={episode.challenge.figure}
                  title={episode.challenge.title}
                />
              )}
              {table && (
                <div
                  className="academy-table-scroll"
                  role="region"
                  aria-labelledby={tableCaptionId}
                  tabIndex={0}
                >
                  <table className="academy-table">
                    <caption id={tableCaptionId}>{table.caption}</caption>
                    <thead>
                      <tr>
                        {table.columns.map((column) => (
                          <th key={column} scope="col">{column}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {table.rows.map(([header, ...cells]) => (
                        <tr key={header}>
                          <th scope="row">{header}</th>
                          {cells.map((cell, index) => (
                            <td key={table.columns[index + 1]}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {answers.map((option, index) => {
                const state = answerState(option, answer === index, checked);
                return (
                <label key={`${round}-${option.label}`} data-state={state}>
                  <input
                    type="radio"
                    name="academy-answer"
                    checked={answer === index}
                    disabled={saving || checked}
                    onChange={() => {
                      setAnswer(index);
                      setChecked(false);
                    }}
                  />
                  <span className="academy-answer-text">{option.label}</span>
                  {state && (
                    <span className="academy-answer-mark" aria-hidden="true">
                      {state === "correct" ? (
                        <Check size={14} aria-hidden="true" />
                      ) : (
                        <RotateCcw size={14} aria-hidden="true" />
                      )}
                      {state === "correct" ? "Doğru" : "Henüz değil"}
                    </span>
                  )}
                </label>
                );
              })}
            </fieldset>
            <StoryHelp key={round} episode={episode} options={answers} busy={saving} />
            <p role="status">
              {checked && selected && (
                <>
                  <strong>
                    {selected.correct ? "Doğru. " : "Bir daha dene. "}
                  </strong>
                  {selected.feedback}
                  {!selected.correct && " Okuduktan sonra Tekrar dene ile şıklar yeniden dizilir."}
                </>
              )}
            </p>
            {checked && selected?.correct ? (
              <button
                type="button"
                className="primary"
                disabled={saving}
                onClick={() => void advance("done")}
              >
                Bölümü bitir
              </button>
            ) : checked ? (
              <button
                key="retry"
                type="button"
                className="primary"
                ref={actionButton}
                onClick={() => {
                  setRound((value) => value + 1);
                  setAnswer(undefined);
                  setChecked(false);
                }}
              >
                Tekrar dene
              </button>
            ) : (
              <button
                key="check"
                type="button"
                className="primary"
                disabled={!selected}
                onClick={() => {
                  const correct = selected?.correct === true;
                  setChecked(true);
                  setCue((current) => ({
                    action: correct ? "happy" : "think",
                    token: current.token + 1,
                  }));
                  if (correct) {
                    // İlk denemede doğru: yalnız bu oturumda rozet olarak görünür.
                    if (round === 0 && !stored?.assisted) roadMemory.firstTry.add(episode.id);
                    else roadMemory.firstTry.delete(episode.id);
                  } else {
                    // Şıklar kilitlenir; geri bildirim okunduktan sonra odak
                    // Tekrar dene düğmesindedir.
                    requestAnimationFrame(() => actionButton.current?.focus());
                  }
                }}
              >
                Cevabı kontrol et
              </button>
            )}
          </>
        )}
        {phase === "done" && (
          <>
            <p>
              <strong>Hikâye bölümü tamamlandı.</strong>
            </p>
            {!stored?.assisted && roadMemory.firstTry.has(episode.id) && (
              <p className="academy-badge">
                <Target size={16} aria-hidden="true" />
                İlk denemede
              </p>
            )}
            <p>{episode.ending}</p>
            {frame && (
              <p className="academy-aion-line">
                <strong>Aion</strong> {frame.outro}
              </p>
            )}
            <p>
              Konuyu bağımsız çalışmak için klasik alıştırmaları açabilirsin.
            </p>
            <div className="academy-actions">
              {nextStory && (
                <a className="academy-next" href={academyEpisodeHref(nextStory.episode.id)}>
                  Sıradaki hikâye · {nextStory.episode.title}
                </a>
              )}
              <a href="#/academy">Bölüm haritasına dön</a>
              <button
                type="button"
                className="text-button"
                disabled={saving}
                onClick={() => void advance("intro")}
              >
                Baştan izle
              </button>
            </div>
          </>
        )}
        {saving && <p role="status">{t("saving")}</p>}
        {saveError && <p role="alert">{t("saveError")}</p>}
      </section>
    </>
  );
}

export function Academy({ episodeId }: { episodeId: string | null }) {
  const { state } = useApp();
  const [track, setTrack] = useState("all");
  const [subject, setSubject] = useState("all");
  const [search, setSearch] = useState("");
  const [view, setView] = useState<AcademyView>(readAcademyView);
  const finale = regionOfFinale(episodeId);
  const episode = orderedAcademyEpisodes.find((item) => item.id === episodeId);
  const lastOpened = useRef<string | null>(null);
  const openId = episode?.id ?? (finale ? episodeId : undefined);
  // Bölümden haritaya dönünce 535 kartın en başına değil, az önce açılan
  // bölümün kartına (yol görünümünde durağına) dönülür; klavye odağı da o
  // bağlantıya gelir.
  useEffect(() => {
    if (openId) {
      lastOpened.current = openId;
      roadMemory.lastChapter = openId;
      return;
    }
    const id = lastOpened.current;
    lastOpened.current = null;
    roadMemory.lastChapter = undefined;
    if (!id) return;
    const card = document.querySelector<HTMLElement>(
      `:is(.academy-map, .academy-road) [data-episode="${CSS.escape(id)}"]`,
    );
    if (!card) return;
    card.scrollIntoView({ block: "center", behavior: "instant" });
    card.querySelector<HTMLAnchorElement>("h2 a, a[data-roving]")?.focus({ preventScroll: true });
  }, [openId]);
  if (episode) return <AcademyEpisode key={episode.id} episode={episode} />;
  if (finale) return <AcademyFinale key={finale.id} region={finale} />;
  const story = academyJourney(state.explorations);
  const trackEpisodes = academyIndex.filter(
    ({ course }) => track === "all" || course.track === track,
  );
  const subjects = new Map<string, string>();
  for (const { course } of trackEpisodes) {
    if (course.subjectId && course.subjectName) {
      subjects.set(course.subjectId, track === "all" ? course.trackSubjectName : course.subjectName);
    }
  }
  const query = sourceWords(search);
  const visibleEpisodes = trackEpisodes.filter(
    ({ course, searchable }) =>
      (subject === "all" || course.subjectId === subject) &&
      (!query || searchable.includes(query)),
  );
  const completed = orderedAcademyEpisodes.filter(
    (item) => state.explorations[academyRecordKey(item.id)]?.completed === true,
  ).length;
  // Arama ya da filtre açıkken yol yerine düz sonuç listesi görünür.
  const filtering = track !== "all" || subject !== "all" || !!query;
  const road = view === "road" && !filtering;
  const resume = story && (
    <div className={road ? "academy-resume road-resume" : "academy-resume"}>
      <a className="academy-next" href={academyEpisodeHref(story.episode.id)}>
        {story.resumed ? "Hikâyeye devam et" : "Hikâyeye başla"}
        {road && <span className="road-resume-title">: {story.episode.title}</span>}
      </a>
      {!road && <p>{story.episode.title}</p>}
    </div>
  );
  const chooseView = (next: AcademyView) => {
    setView(next);
    writeAcademyView(next);
  };
  return (
    <>
      <header className="academy-hero panel">
        <div>
          <h1>Hikâyeli çalışma</h1>
          <p>
            Aion’la Temel İnşa’dan başla. TYT ve AYT konuları çalışma planındaki sırayla gelir.
          </p>
          <p>
            {completed} / {orderedAcademyEpisodes.length} hikâye bölümü tamamlandı
          </p>
          {road ? (
            <p className="academy-aion-line">
              <strong>Aion</strong> {roadGreeting(localDay(new Date()), greetingState(state.explorations))}
            </p>
          ) : (
            resume
          )}
        </div>
        <div className="academy-mascot">
          <Aion size={152} />
        </div>
      </header>
      {episodeId && (
        <p role="status">
          Bu bölüm bulunamadı. Haritadan bir bölüm seçebilirsin.
        </p>
      )}
      <div className="academy-view" role="group" aria-label="Görünüm">
        <button type="button" aria-pressed={view === "road"} onClick={() => chooseView("road")}>
          <Route size={18} aria-hidden="true" />
          Yol
        </button>
        <button type="button" aria-pressed={view === "list"} onClick={() => chooseView("list")}>
          <List size={18} aria-hidden="true" />
          Liste
        </button>
      </div>
      <div className="academy-filter">
        <div>
          <label htmlFor="academy-track">Bölümleri göster</label>
          <select
            id="academy-track"
            value={track}
            onChange={(event) => {
              setTrack(event.currentTarget.value);
              setSubject("all");
            }}
          >
            <option value="all">Tümü</option>
            <option value="foundation">Temel İnşa</option>
            <option value="TYT">TYT</option>
            <option value="AYT">AYT Sayısal</option>
          </select>
        </div>
        <div>
          <label htmlFor="academy-subject">Ders</label>
          <select id="academy-subject" value={subject} onChange={(event) => setSubject(event.currentTarget.value)}>
            <option value="all">Tüm dersler</option>
            {Array.from(subjects, ([id, name]) => (
              <option key={id} value={id}>{name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="academy-search">Hikâye veya konu ara</label>
          <input id="academy-search" type="search" value={search} onChange={(event) => setSearch(event.currentTarget.value)} />
        </div>
      </div>
      {view === "road" && filtering && (
        <p className="small muted">Arama ya da filtre açıkken bölümler düz liste olarak görünür.</p>
      )}
      {road ? (
        <div className="academy-road-wrap">
          <AcademyRoad explorations={state.explorations} currentId={story?.episode.id} />
          {resume}
        </div>
      ) : (
        <>
          {visibleEpisodes.length === 0 && <p role="status">Bu aramaya uyan bölüm bulunamadı.</p>}
          <ul className="academy-map" aria-label="Bölüm haritası">
            {visibleEpisodes.map(({ item, course }) => {
              const progress = state.explorations[academyRecordKey(item.id)];
              return (
                <li className="panel" key={item.id} data-episode={item.id}>
                  <p className="eyebrow">{course.label}</p>
                  <h2>
                    <a href={academyEpisodeHref(item.id)}>
                      {item.title}
                    </a>
                  </h2>
                  <p>{item.hook}</p>
                  <p className="small muted">
                    {progress?.completed === true
                      ? "Tamamlandı"
                      : progress
                        ? "Devam ediyor"
                        : "Başlanmadı"}
                  </p>
                </li>
              );
            })}
          </ul>
        </>
      )}
      <AcademyLegacyImport />
    </>
  );
}
