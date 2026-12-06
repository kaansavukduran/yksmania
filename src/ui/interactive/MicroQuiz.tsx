import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import { attemptsLeft, letter, quizPick, quizStart, type AttemptPolicy, type QuizState } from "./core";
import { Feedback } from "./Feedback";
import "./ix.css";
import "./MicroQuiz.css";

export type MicroQuizLabels = {
  kicker: string;
  correct: string;
  /** `{letter}` doğru şıkkın harfiyle değişir. */
  wrongFinal: string;
  wrongRetry: string;
  /** `{n}` kalan hak sayısıyla değişir. */
  attemptsLeft: string;
  yourChoice: string;
  correctTag: string;
  wrongTag: string;
  retry: string;
  keys: string;
};

export const microQuizLabels: MicroQuizLabels = {
  kicker: "Mikro kontrol",
  correct: "Doğru.",
  wrongFinal: "Yanlış: doğru cevap {letter}.",
  wrongRetry: "Bu değil. Gerekçeyi oku, bir daha dene.",
  attemptsLeft: "Kalan hak: {n}",
  yourChoice: "Senin seçimin:",
  correctTag: "Doğru",
  wrongTag: "Yanlış",
  retry: "Baştan dene",
  keys: "Kısayol: 1–{n} veya A–{last} şık seçer.",
};

export type MicroQuizResult = {
  /** Sırayla seçilen şık dizinleri. */
  attempts: number[];
  correct: boolean;
  firstTryCorrect: boolean;
};

export type MicroQuizProps = {
  prompt: string;
  /** 2–5 seçenek. */
  options: string[];
  /** Doğru seçeneğin dizini. */
  answer: number;
  /** Her seçenek için neden doğru ya da yanlış olduğu (seçenekle aynı sırada). */
  reasons?: string[];
  /** Bitişte gösterilen genel açıklama. */
  explanation?: string;
  /** Toplam deneme hakkı. Varsayılan 2; "unlimited" doğruyu bulana kadar. */
  retry?: AttemptPolicy;
  /** Bitince "Baştan dene" düğmesi gösterilsin mi. Yeni denemeler yeni sonuç bildirir. */
  allowRestart?: boolean;
  labels?: Partial<MicroQuizLabels>;
  id?: string;
  disabled?: boolean;
  /** Her seçimde çağrılır. */
  onAttempt?: (choice: number, correct: boolean) => void;
  /** Soru bitince (doğru ya da hak bitti) bir kez çağrılır. */
  onResult?: (result: MicroQuizResult) => void;
};

/**
 * Hemen geri bildirimli kısa çoktan seçmeli kontrol. Doğru seçim "pop",
 * yanlış seçim küçük bir salınım alır; bitişte doğru şık vurgulanır. Durum
 * yalnız bu bileşende tutulur, hiçbir şey kaydedilmez.
 */
export function MicroQuiz({
  prompt,
  options,
  answer,
  reasons,
  explanation,
  retry = 2,
  allowRestart = true,
  labels,
  id,
  disabled,
  onAttempt,
  onResult,
}: MicroQuizProps) {
  const L = { ...microQuizLabels, ...labels };
  const auto = useId();
  const base = id ?? auto;
  const [state, setState] = useState<QuizState>(quizStart);
  const last = state.attempts.at(-1);
  const root = useRef<HTMLFieldSetElement>(null);

  function pick(i: number) {
    if (disabled || state.done || state.attempts.includes(i) || i < 0 || i >= options.length) return;
    const next = quizPick(state, i, answer, retry);
    setState(next);
    onAttempt?.(i, i === answer);
    if (next.done) onResult?.({ attempts: next.attempts, correct: next.correct, firstTryCorrect: next.attempts[0] === answer });
  }

  function onKeyDown(event: KeyboardEvent<HTMLFieldSetElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if ((event.target as HTMLElement).closest("input, textarea")) return;
    const digit = Number(event.key);
    const key = event.key.toLocaleUpperCase("tr-TR");
    const index =
      Number.isInteger(digit) && digit >= 1 && digit <= options.length
        ? digit - 1
        : key.length === 1 && key >= "A" && key <= letter(options.length - 1)
          ? key.charCodeAt(0) - 65
          : -1;
    if (index >= 0) {
      event.preventDefault();
      pick(index);
    }
  }

  const left = attemptsLeft(state, retry);
  return (
    <fieldset ref={root} className="ix ix-quiz" aria-describedby={`${base}-keys`} onKeyDown={onKeyDown}>
      <legend>
        <span className="ix-kicker">{L.kicker}</span>
        <span className="ix-prompt">{prompt}</span>
      </legend>
      <div className="ix-quiz-options">
        {options.map((option, i) => {
          const tried = state.attempts.includes(i);
          const isAnswer = i === answer;
          const showCorrect = isAnswer && (state.done || tried);
          const showWrong = tried && !isAnswer;
          const cls = [
            "ix-option",
            showCorrect ? "is-correct" : "",
            showWrong ? "is-wrong" : "",
            tried && i === last ? (isAnswer ? "ix-pop" : "ix-shake") : "",
            showCorrect && !tried ? "ix-lead" : "",
          ].join(" ");
          return (
            <div className="ix-quiz-row" key={i}>
              <button
                type="button"
                className={cls}
                disabled={disabled}
                aria-disabled={state.done || tried || undefined}
                aria-pressed={tried}
                aria-keyshortcuts={`${i + 1} ${letter(i)}`}
                aria-describedby={tried || state.done ? `${base}-r${i}` : undefined}
                onClick={() => pick(i)}
              >
                <span className="ix-letter" aria-hidden="true">
                  {letter(i)}
                </span>
                <span className="ix-option-text">
                  <span className="sr-only">{letter(i)}) </span>
                  {option}
                </span>
                {showCorrect && (
                  <span className="ix-state">
                    <Check size={16} aria-hidden="true" />
                    {L.correctTag}
                  </span>
                )}
                {showWrong && (
                  <span className="ix-state">
                    <X size={16} aria-hidden="true" />
                    {L.wrongTag}
                  </span>
                )}
              </button>
              {reasons?.[i] && (tried || state.done) && (
                <p id={`${base}-r${i}`} className="ix-quiz-reason ix-reveal">
                  {reasons[i]}
                </p>
              )}
            </div>
          );
        })}
      </div>
      {last !== undefined && (
        <Feedback
          key={state.attempts.length}
          tone={state.correct ? "correct" : state.done ? "wrong" : "partial"}
          title={state.correct ? L.correct : state.done ? L.wrongFinal.replace("{letter}", letter(answer)) : L.wrongRetry}
          body={[
            ...(!state.correct && reasons?.[last] ? [`${L.yourChoice} ${reasons[last]}`] : []),
            ...(state.done && explanation ? [explanation] : []),
            ...(!state.done && Number.isFinite(left) ? [L.attemptsLeft.replace("{n}", String(left))] : []),
          ]}
        />
      )}
      <div className="ix-actions">
        <p id={`${base}-keys`} className="ix-note">
          {L.keys.replace("{n}", String(options.length)).replace("{last}", letter(options.length - 1))}
        </p>
        {state.done && allowRestart && (
          <button type="button" className="secondary" onClick={() => {
              setState(quizStart());
              requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(".ix-option")?.focus());
            }}>
            <RotateCcw size={16} aria-hidden="true" />
            {L.retry}
          </button>
        )}
      </div>
    </fieldset>
  );
}
