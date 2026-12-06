import { typeset } from "../domain/typeset";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { CheckCircle2, Flame, X } from "lucide-react";
import { SourceQuestionFigure, type SourceQuestionFigureSpec } from "../learning/SourceQuestionFigure";
import { animate, duration, easing } from "../motion/motion";
import "./answerFeedback.css";

/*
 * Answer choices with exam-paper habits: strike through options you have
 * ruled out, and keyboard shortcuts (1–5 or A–E select, H opens the next hint
 * step, Enter checks / moves on). Strikes are a pencil mark: they are kept only
 * while this question is on screen, never saved and never scored.
 */
export function AnswerOptions({
  options,
  optionFigures,
  selected,
  checked,
  answer,
  busy,
  label,
  onSelect,
  onEnter,
  onHint,
  variant = "practice",
  questionKey,
}: {
  options: ReactNode[];
  optionFigures?: readonly SourceQuestionFigureSpec[];
  selected: number | null;
  checked: boolean;
  answer: number;
  busy: boolean;
  label: string;
  onSelect: (i: number) => void;
  onEnter: () => void;
  onHint?: () => void;
  /** Exams keep their own option styling (`exam-answer`, `selected`). */
  variant?: "practice" | "exam";
  /**
   * Identity of the question on screen. Strikes reset when it changes, even if
   * a caller reuses this component instead of keying it per question.
   */
  questionKey?: string | number;
}) {
  const figureDescriptionId = useId();
  const [struck, setStruck] = useState<number[]>([]);
  const [strikeKey, setStrikeKey] = useState(questionKey);
  if (strikeKey !== questionKey) {
    setStrikeKey(questionKey);
    setStruck([]);
  }
  const letter = (i: number) => String.fromCharCode(65 + i);
  // The window listener is attached once; it reads the latest props here.
  const latest = useRef({ count: options.length, checked, busy, onSelect, onEnter, onHint });
  latest.current = { count: options.length, checked, busy, onSelect, onEnter, onHint };

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const { count, checked, busy, onSelect, onEnter, onHint } = latest.current;
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      const el = event.target as HTMLElement | null;
      if (el?.closest("input, textarea, select, [contenteditable='true'], canvas, .answer-option-figure")) return;
      const key = event.key.toLocaleUpperCase("tr-TR");
      const digit = Number(event.key);
      const index =
        Number.isInteger(digit) && digit >= 1 && digit <= count
          ? digit - 1
          : key.length === 1 && key >= "A" && key < String.fromCharCode(65 + count)
            ? key.charCodeAt(0) - 65
            : -1;
      if (index >= 0 && key !== "H") {
        if (checked || busy) return;
        event.preventDefault();
        onSelect(index);
        return;
      }
      if (key === "H" && onHint) {
        event.preventDefault();
        onHint();
        return;
      }
      if (event.key === "Enter") {
        // A focused button already reacts to Enter natively.
        if (el?.closest("button, a, summary")) return;
        event.preventDefault();
        onEnter();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function toggleStrike(i: number) {
    setStruck((list) => (list.includes(i) ? list.filter((x) => x !== i) : [...list, i]));
  }

  return (
    <div className={variant === "exam" ? "exam-answers answer-options-exam" : "answer-options"} role="group" aria-label={label}>
      {options.map((option, i) => {
        const isStruck = struck.includes(i) && !checked;
        const figure = optionFigures?.[i];
        const descriptionId = figure ? `${figureDescriptionId}-${i}` : undefined;
        return (
          <div className={figure ? "answer-row has-option-figure" : "answer-row"} key={i}>
            <button
              type="button"
              className={
                variant === "exam"
                  ? `exam-answer ${selected === i ? "selected" : ""} ${isStruck ? "answer-struck" : ""}`
                  : `answer ${selected === i ? "chosen" : ""} ${checked && i === answer ? "answer-correct" : ""} ${checked && selected === i && i !== answer ? "answer-wrong" : ""} ${isStruck ? "answer-struck" : ""}`
              }
              disabled={checked || busy}
              aria-pressed={selected === i}
              aria-keyshortcuts={`${i + 1} ${letter(i)}`}
              aria-describedby={descriptionId}
              onClick={() => {
                if (struck.includes(i)) toggleStrike(i);
                onSelect(i);
              }}
            >
              <span className={variant === "exam" ? "exam-option-letter" : "answer-letter"}>{letter(i)}</span>
              <span>{typeof option === "string" ? typeset(option) : option}</span>
              {checked && i === answer && <CheckCircle2 size={19} className="answer-check" />}
            </button>
            {!checked && (
              <button
                type="button"
                className="answer-strike"
                aria-pressed={struck.includes(i)}
                aria-label={`${letter(i)} şıkkını ${struck.includes(i) ? "geri al" : "ele"}`}
                title={struck.includes(i) ? "Elemeyi geri al" : "Bu şıkkı ele (üstünü çiz)"}
                disabled={busy}
                onClick={() => toggleStrike(i)}
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
            {figure && (
              <div className="answer-option-figure">
                <span id={descriptionId} className="sr-only">{figure.alt}</span>
                <SourceQuestionFigure figure={figure} />
              </div>
            )}
          </div>
        );
      })}
      <p className="small muted answer-keys">
        Kısayollar: 1–{options.length} veya A–{letter(options.length - 1)} şık seçer, H ipucunu açar, Enter onaylar. Şıkkın yanındaki çarpı düğmesiyle elediğin şıkkın üstünü çiz; elemeler kaydedilmez.
      </p>
    </div>
  );
}

/*
 * Answer choreography helpers (Study screen). Everything here is derived from
 * responses already in the draft: nothing is stored, scored or written.
 */
type AnsweredResponse = { correct: boolean; assisted: boolean };

/**
 * Consecutive unaided-correct answers at the end of the list: the same notion
 * the correct-answer sound uses for its combo pitch (an assisted or wrong
 * answer ends the run).
 */
export function unaidedStreak(responses: readonly AnsweredResponse[]): number {
  let run = 0;
  for (let i = responses.length - 1; i >= 0; i--) {
    const r = responses[i];
    if (!r.correct || r.assisted) break;
    run++;
  }
  return run;
}

/** The streak is shown from two in a row. */
export const STREAK_VISIBLE_FROM = 2;

/**
 * Screen-reader line for the streak, only right after the answer that grew it
 * and only at 2, then every fifth, so the polite region is not chatty. The
 * feedback box already announces "Doğru".
 */
export function streakAnnouncement(streak: number, justAnswered: boolean): string {
  if (!justAnswered || streak < STREAK_VISIBLE_FROM) return "";
  if (streak !== STREAK_VISIBLE_FROM && streak % 5 !== 0) return "";
  return `Üst üste ${streak} yardımsız doğru.`;
}

export type SegmentState = "correct" | "assisted" | "wrong" | "current" | "todo";

/** One state per question of the set, for the segmented progress bar. */
export function questionSegments(
  responses: readonly AnsweredResponse[],
  count: number,
  index: number,
): SegmentState[] {
  return Array.from({ length: Math.max(0, count) }, (_, i) => {
    const r = responses[i];
    if (r) return !r.correct ? "wrong" : r.assisted ? "assisted" : "correct";
    return i === index ? "current" : "todo";
  });
}

/** More segments than this would be slivers; the plain bar stays alone then. */
export const MAX_SEGMENTS = 40;

/**
 * Segmented overlay drawn exactly over the native <progress> (which stays in
 * place for assistive technology and existing layouts). Decorative only: the
 * "Soru n / m" counter and the feedback text carry the meaning.
 */
export function ProgressSegments({ states, fresh }: { states: SegmentState[]; fresh?: number }) {
  if (states.length < 2 || states.length > MAX_SEGMENTS) return null;
  return (
    <ol className="study-segments" aria-hidden="true">
      {states.map((state, i) => (
        <li key={i} className={`study-segment is-${state}${i === fresh ? " is-fresh" : ""}`} />
      ))}
    </ol>
  );
}

/**
 * Visible streak counter. It enters when the run reaches two, bumps when it
 * grows, and simply leaves when the run ends (no sound, no animation, no
 * judgement on the wrong answer).
 */
export function StreakBadge({ streak, announcement }: { streak: number; announcement: string }) {
  const badge = useRef<HTMLSpanElement>(null);
  const previous = useRef(streak);
  useEffect(() => {
    const before = previous.current;
    previous.current = streak;
    if (streak < STREAK_VISIBLE_FROM || streak <= before) return;
    if (before < STREAK_VISIBLE_FROM)
      animate(
        badge.current,
        [
          { opacity: 0, transform: "translateY(4px) scale(0.85)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: duration.base, easing: easing.spring },
      );
    else
      animate(
        badge.current,
        [{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }],
        { duration: duration.slow, easing: easing.spring },
      );
  }, [streak]);
  return (
    <>
      {streak >= STREAK_VISIBLE_FROM && (
        <span
          ref={badge}
          className="study-streak"
          role="img"
          aria-label={`Üst üste ${streak} yardımsız doğru`}
          title="Üst üste yardımsız doğru cevap serisi"
        >
          <Flame size={15} aria-hidden="true" />
          <span aria-hidden="true">Seri {streak}</span>
        </span>
      )}
      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
    </>
  );
}

type ScrollTarget = Pick<HTMLElement, "getBoundingClientRect">;
type ScrollWindow = { innerHeight: number; scrollY: number; scrollTo: (options: ScrollToOptions) => void };

/**
 * Where to scroll so a new question is readable: the top of the question card,
 * unless a long passage would push the stem below the fold, then the stem.
 * Returns undefined when the stem is already comfortably on screen.
 */
export function questionScrollTop(
  card: DOMRect | { top: number },
  stem: DOMRect | { top: number; bottom: number },
  viewportHeight: number,
  scrollY: number,
  margin = 12,
): number | undefined {
  const stemOnScreen = stem.top >= margin && stem.top <= viewportHeight * 0.6;
  const cardOnScreen = card.top >= -1;
  if (stemOnScreen && cardOnScreen) return undefined;
  const cardTop = card.top + scrollY - margin;
  const stemTop = stem.top + scrollY - margin;
  // The stem should start in the upper part of the screen.
  const target = stemTop - cardTop > viewportHeight * 0.5 ? stemTop : cardTop;
  return Math.max(0, Math.round(target));
}

/**
 * After "Sonraki soru": bring the new question into view instantly (the card's
 * own entrance animation is the transition) and move focus to its stem so
 * screen readers land on it and Enter / 1–5 / H keep working.
 */
export function bringQuestionIntoView(
  card: ScrollTarget | null | undefined,
  stem: (ScrollTarget & Pick<HTMLElement, "focus">) | null | undefined,
  win: ScrollWindow = window,
): void {
  if (!card || !stem) return;
  const top = questionScrollTop(card.getBoundingClientRect(), stem.getBoundingClientRect(), win.innerHeight, win.scrollY);
  if (top !== undefined) win.scrollTo({ top, behavior: "instant" });
  stem.focus({ preventScroll: true });
}
