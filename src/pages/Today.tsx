import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown, Search, Sprout } from "lucide-react";
import { useApp } from "../store";
import { contentCounts } from "../domain/counts";
import { lessonById, subjects } from "../domain/content";
import { weeklyReport } from "../domain/weeklyReport";
import { WeeklyReportCard } from "../components/WeeklyReport";
import { SmartSession } from "../components/SmartSession";
import { addDays, formatDate, independentCorrect, isBlocked, xp } from "../domain/scheduler";
import { Aion, type AionCue } from "../components/Aion";
import { SectionLink } from "../components/Shared";
import type { Lesson } from "../domain/model";
import { performanceReviewPlan } from "../domain/learningReviews";
import { TodayReviewQueue } from "../components/LearningReviews";
import { DailyStudyPlans } from "../components/StudyPlanning";
import { completionDates, studyTopics } from "../domain/studyPlan";
import { academyEpisodeHref, academyJourney } from "../learning/academyJourney";
import { streak as deriveStreak } from "../domain/streak";
import { aionLine, aionSituation, todayPlan, tomorrowPack } from "../domain/todayPack";
import { DailyPackCard } from "../components/DailyPack";
import { LevelMeter, StreakBadge } from "../components/StreakBadge";
import { useContentReady } from "../domain/contentSplit/loader";

export function Today({
  offlineAvailable,
  start,
  navigate,
}: {
  offlineAvailable: boolean;
  start: (lesson: Lesson, reviewId?: string) => void;
  navigate: (route: string) => void;
}) {
  const { state, today, t } = useApp();
  // F7b: the smart session builds its set from question text; it waits for the full content.
  const contentReady = useContentReady();
  const closed = isBlocked(today, state.settings);
  const reviews = useMemo(() => performanceReviewPlan(state, today), [state, today]);
  const due = reviews.filter((p) => p.scheduled === today);
  const plan = useMemo(() => todayPlan(state, today), [state, today]);
  const tomorrow = useMemo(() => (plan.complete ? tomorrowPack(state, today) : undefined), [plan.complete, state, today]);
  const streak = useMemo(() => deriveStreak(state, today), [state.sessions, state.examSessions, state.settings, today]);
  const story = academyJourney(state.explorations);
  const correct = state.sessions.reduce((n, s) => n + independentCorrect(s), 0);
  const dates = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
  const theoryDone = completionDates(state, "theory").size;
  const report = weeklyReport(state, today, (id) => lessonById(id)?.subjectId);
  const first = !state.sessions.length && !Object.keys(state.topicProgress).length;
  const total = xp(state);
  const game = state.settings.gamification;
  const situation = aionSituation(state, plan, streak, today);
  const line = aionLine(situation, today);
  // Aion reacts once per situation: a wave when a streak continues or the
  // student comes back after a break, joy when the pack is finished.
  const cueToken = useRef(0);
  const reaction: AionCue["action"] | undefined =
    situation === "done"
      ? "happy"
      : situation === "returning" || (streak.current > 0 && !closed)
        ? "wave"
        : undefined;
  const [cue, setCue] = useState<AionCue | undefined>();
  useEffect(() => {
    if (reaction) setCue({ action: reaction, token: ++cueToken.current });
  }, [reaction]);
  return (
    <>
      <header className="page-heading">
        <div>
          <p className="eyebrow">
            {formatDate(today, state.settings.locale, {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </p>
          <h1>{t("today")}</h1>
        </div>
        <span className="quiet-chip">
          <Sprout size={16} />
          {game ? `${total} XP` : t("localFirst")}
        </span>
      </header>
      <section className="hero today-pack" aria-labelledby="today-pack-heading">
        <div className="hero-content">
          {closed ? (
            <div className="pack">
              <h2 id="today-pack-heading">{t("blockedToday")}</h2>
              <p>{t(state.draft ? "resumeBody" : "blockedBody")}</p>
              <button className="primary" onClick={() => navigate(state.draft ? "/study" : "/courses")}>
                <span>{t(state.draft ? "continue" : "freeStudy")}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <DailyPackCard
              plan={plan}
              tomorrow={tomorrow}
              draft={!!state.draft}
              first={first}
              start={start}
              navigate={navigate}
            />
          )}
          <div className="today-alternatives">
            {story && (
              <p className="hero-story">
                <a href={academyEpisodeHref(story.episode.id)}>
                  {story.resumed ? "Aion’la hikâyeye devam et" : "Aion’la hikâyeye başla"}
                </a>
                <span>{story.episode.title}</span>
              </p>
            )}
            <a className="today-workshops" href="#/courses?workshops=1">
              <Search size={18} aria-hidden="true" />{t("findWorkshop")}
            </a>
          </div>
          <p className="hero-foot small">
            {contentCounts.readyLessons} {t("readyLessonCount")} · {contentCounts.originalQuestions} {t("originalQuestions")} · {t(offlineAvailable ? "available" : "offlinePending")}
          </p>
        </div>
        <div className="hero-art">
          <div
            className="study-landscape"
            aria-hidden="true"
            style={{
              filter: `grayscale(${1 - theoryDone / studyTopics.length})`,
            }}
          />
          {/* The landscape gains colour only from topics you marked as studied. */}
          <span className="hero-progress-chip" title="Çalıştığın konular manzarayı renklendirir.">
            {theoryDone.toLocaleString(state.settings.locale)} / {studyTopics.length.toLocaleString(state.settings.locale)} konu çalışıldı
          </span>
          <div className="companion-row">
            <Aion size={240} facing="left" cue={cue} />
            <div className="companion-talk">
              <p className="aion-speech">
                <span className="sr-only">Aion: </span>
                {line}
              </p>
              {game && <StreakBadge streak={streak} />}
              {game && <LevelMeter xp={total} />}
            </div>
          </div>
        </div>
      </section>
      <div className="today-flow">
        {reviews.length > 0 && (
          <TodayReviewQueue items={reviews} closed={closed} start={start} navigate={navigate} />
        )}
        <DailyStudyPlans navigate={navigate} />
      </div>
      <details className="today-more">
        <summary>
          <span>Başka yollar ve son 7 gün</span>
          <small className="muted">Akıllı oturum, sayılar, haftalık özet</small>
          <ChevronDown size={18} aria-hidden="true" className="today-more-chevron" />
        </summary>
        <div className="today-more-body">
          {contentReady ? (
            <SmartSession navigate={navigate} />
          ) : (
            <p className="muted small" role="status">Akıllı oturum hazırlanıyor…</p>
          )}
          <div className="stats-strip">
            <div>
              <span className="stat-number">{state.sessions.length.toLocaleString(state.settings.locale)}</span>
              <span>{t("sessions")}</span>
            </div>
            <div>
              <span className="stat-number">{correct.toLocaleString(state.settings.locale)}</span>
              <span>{t("independent")}</span>
            </div>
            <div>
              <span className="stat-number">{due.length}</span>
              <span>{t("reviewsDue")}</span>
            </div>
          </div>
          {report && <WeeklyReportCard report={report} subjectName={subjectName} />}
          <aside className="panel weekly-panel" aria-label={t("weekly")}>
            <div className="section-heading">
              <h2>{t("weekly")}</h2>
              <span className="small muted">
                {state.settings.dailyMinutes} {t("minutes")}/{t("day").toLowerCase()}
              </span>
            </div>
            <div className="week-days">
              {dates.map((day) => {
                const count =
                  state.sessions.filter((s) => s.date === day).length +
                  state.theoryReviewCompletions.filter((r) => r.completedDate === day).length;
                return (
                  <div key={day} className={day === today ? "week-day current" : "week-day"}>
                    <span>
                      {formatDate(day, state.settings.locale, {
                        weekday: "short",
                      })}
                    </span>
                    <div className={count ? "day-orb active" : "day-orb"}>
                      {count ? <Check size={19} /> : new Date(day + "T12:00:00").getDate()}
                    </div>
                    <span className="small">{count || "·"}</span>
                  </div>
                );
              })}
            </div>
            <p className="muted small">{t("weeklyBody")}</p>
            <div className="weekly-note">
              <Sprout size={22} />
              <p>{state.sessions.length ? t("mascotText") : t("noData")}</p>
            </div>
            <SectionLink onClick={() => navigate("/calendar")}>{t("seeCalendar")}</SectionLink>
          </aside>
          <p className="scope-note">{t("scopeNote")}</p>
        </div>
      </details>
    </>
  );
}

function subjectName(id: string) {
  const subject = subjects.find((s) => s.id === id);
  return subject ? `${subject.exam} ${subject.name.tr}` : id;
}
