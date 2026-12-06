import { useEffect, useRef } from "react";
import { ArrowRight, Check, Circle } from "lucide-react";
import type { Lesson } from "../domain/model";
import type { DailyPack as Pack } from "../domain/planCapacity";
import type { TodayItem, TodayPlan } from "../domain/todayPack";
import type { LearningReview } from "../domain/learningReviews";
import { repeatName } from "../domain/learningReviews";
import { lessonById } from "../domain/content";
import { studyTopicById } from "../domain/studyPlan";
import { theoryReviewRoute } from "./LearningReviews";
import { dateTR } from "./DateInput";
import { animate, duration, easing } from "../motion/motion";
import "./dailyPack.css";

function itemTitle(item: TodayItem) {
  if (item.kind === "mistakes") return item.done ? item.title : "Açık hatalar";
  return item.title;
}
function itemDetail(item: TodayItem) {
  switch (item.kind) {
    case "review":
      return `${item.reviewKind === "theory" ? "Konu tekrarı" : "Soru tekrarı"}${item.stage ? ` · ${repeatName(item.stage)}` : ""}`;
    case "repair":
      return item.done ? "Kısa onarım" : `Kısa onarım · ${item.questionIds?.length ?? 0} soru`;
    case "mistakes":
      return item.done ? "Yardımsız doğruyla" : `${item.questionIds?.length ?? 0} soruyu yeniden dene`;
    case "topic":
      return item.part === "theory" ? "Konu anlatımı" : item.part === "questions" ? "Sorular" : "Yeni konu · anlatım ve sorular";
  }
}

/** Bir sonraki işi başlatan tek düğmenin yazısı. */
export function nextLabel(item: TodayItem | undefined) {
  if (!item) return "Çalışmaya başla";
  return item.kind === "review"
    ? "Tekrara başla"
    : item.kind === "repair"
      ? "Onarıma başla"
      : item.kind === "mistakes"
        ? "Hataları onar"
        : "Çalışmaya başla";
}

/** Bir sonraki işi açar: Bugün'ün zaten kullandığı start ve navigate ile. */
export function openItem(
  item: TodayItem,
  start: (lesson: Lesson, reviewId?: string) => void,
  navigate: (route: string) => void,
) {
  if (item.kind === "review" && item.reviewKind === "theory" && item.topicId && item.stage) {
    navigate(theoryReviewRoute({ topicId: item.topicId, stage: item.stage } as LearningReview));
    return;
  }
  if (item.kind === "review" || item.kind === "repair") {
    const lesson = lessonById(item.lessonId ?? "");
    if (lesson) start(lesson, item.reviewId);
    else navigate("/calendar");
    return;
  }
  if (item.kind === "mistakes") {
    navigate("/mistakes");
    return;
  }
  navigate(`/topic?id=${item.topicId}&mode=${item.part === "questions" ? "questions" : "theory"}`);
}

function tomorrowText(pack: Pack) {
  if (pack.blocked) return "Yarın dinlenme günün.";
  const reviews = pack.items.filter((i) => i.kind === "review" || i.kind === "repair").length;
  const topics = pack.items.filter((i) => i.kind === "topic");
  const parts = [
    reviews ? `${reviews} tekrar` : "",
    pack.items.some((i) => i.kind === "mistakes") ? "açık hatalar" : "",
    topics.length ? `“${topics[0].title}”${topics.length > 1 ? ` ve ${topics.length - 1} konu daha` : ""}` : "",
  ].filter(Boolean);
  if (!parts.length) return "Yarın için bekleyen iş yok.";
  return `Yarın açılacak: ${parts.join(", ")} · yaklaşık ${pack.minutes} dk.`;
}

const RING = 2 * Math.PI * 22;
// Last ring value on screen (memory only), so the ring animates only when the
// share of finished items really changed.
let lastShownShare: number | undefined;

function ProgressRing({ done, total }: { done: number; total: number }) {
  const share = total ? done / total : 0;
  const arc = useRef<SVGCircleElement>(null);
  useEffect(() => {
    const previous = lastShownShare;
    lastShownShare = share;
    if (previous === undefined || previous === share) return;
    animate(arc.current, [{ strokeDashoffset: RING * (1 - previous) }, { strokeDashoffset: RING * (1 - share) }], {
      duration: duration.slow,
      easing: easing.out,
    });
  }, [share]);
  return (
    <span
      className="pack-ring"
      role="progressbar"
      aria-label="Bugünün paketi"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={done}
      aria-valuetext={`${total} işten ${done} tanesi tamam`}
    >
      <svg viewBox="0 0 52 52" aria-hidden="true" focusable="false">
        <circle className="pack-ring-track" cx="26" cy="26" r="22" />
        <circle
          ref={arc}
          className="pack-ring-fill"
          cx="26"
          cy="26"
          r="22"
          strokeDasharray={RING}
          strokeDashoffset={RING * (1 - share)}
        />
      </svg>
      <span className="pack-ring-count" aria-hidden="true">
        {done}/{total}
      </span>
    </span>
  );
}

export function DailyPackCard({
  plan,
  tomorrow,
  draft,
  first,
  start,
  navigate,
}: {
  plan: TodayPlan;
  tomorrow?: Pack;
  draft: boolean;
  /** Hiç çalışma kaydı olmayan yeni öğrenci. */
  first: boolean;
  start: (lesson: Lesson, reviewId?: string) => void;
  navigate: (route: string) => void;
}) {
  const next = plan.next;
  const topic = next?.kind === "topic" && next.topicId ? studyTopicById(next.topicId) : undefined;
  return (
    <div className="pack">
      <h2 id="today-pack-heading">Bugünün paketi</h2>
      {plan.items.length > 0 && (
        <div className="pack-summary">
          <ProgressRing done={plan.doneCount} total={plan.items.length} />
          <p>
            <strong>Bugün yaklaşık {plan.minutes} dk</strong>
            <span>
              {plan.items.length} iş · {plan.doneCount} tamam
            </span>
          </p>
        </div>
      )}
      {plan.items.length > 0 && (
        <ol className="pack-list" aria-label="Bugünün işleri">
          {plan.items.map((item, i) => (
            <li
              key={`${item.id}:${item.done}`}
              className={item.done ? "pack-item is-done" : item === next ? "pack-item is-next" : "pack-item"}
              style={{ animationDelay: `calc(var(--stagger) * ${i})` }}
            >
              {item.done ? (
                <Check size={18} aria-hidden="true" className="pack-mark" />
              ) : (
                <Circle size={18} aria-hidden="true" className="pack-mark" />
              )}
              <span className="pack-text">
                <strong>{itemTitle(item)}</strong>
                <small>
                  {itemDetail(item)}
                  {!item.done && item.overdue && item.originalDueDate
                    ? ` · özgün tarih ${dateTR(item.originalDueDate)}`
                    : ""}
                </small>
              </span>
              <span className="pack-minutes">
                {item.minutes} dk
                <span className="sr-only">{item.done ? ", tamamlandı" : item === next ? ", sıradaki" : ""}</span>
              </span>
            </li>
          ))}
        </ol>
      )}
      {draft && <p className="pack-note">Yarım kalan çalışman ve notların burada.</p>}
      {!draft && first && topic && (
        <p className="pack-note">İlk adım: “{topic.title}”. Kısa bir anlatım, sonra birkaç soru.</p>
      )}
      {draft ? (
        <button className="primary" onClick={() => navigate("/study")}>
          <span>Kaldığın yerden devam et</span>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      ) : next ? (
        <button className="primary" onClick={() => openItem(next, start, navigate)}>
          <span>{nextLabel(next)}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      ) : (
        <div className="pack-complete" role="status">
          <p>
            <strong>
              {plan.doneCount ? "Bugünün paketi tamam." : "Bugün için planlı iş kalmadı."}
            </strong>{" "}
            {tomorrow ? tomorrowText(tomorrow) : ""}
          </p>
          <button className="text-button" onClick={() => navigate("/courses")}>
            İstersen serbest çalış
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}
      {!draft && first && (
        <button className="text-button pack-foundations" onClick={() => navigate("/foundations")}>
          Sıfırdan başlıyorsan: Temel İnşa’yı aç
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
