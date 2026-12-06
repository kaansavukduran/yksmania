import { useId, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { formatNumberTr, parseNumberTr, withinTolerance, type AttemptPolicy, type NumberSpec } from "./core";
import { Feedback } from "./Feedback";
import "./ix.css";
import "./NumberInput.css";

export type NumberInputLabels = {
  kicker: string;
  inputLabel: string;
  help: string;
  check: string;
  empty: string;
  invalid: string;
  correct: string;
  wrong: string;
  /** `{answer}` ile. */
  reveal: string;
  /** `{n}` ile. */
  attemptsLeft: string;
  /** `{tol}` ile. */
  tolerance: string;
  retry: string;
};

export const numberInputLabels: NumberInputLabels = {
  kicker: "Sayısal cevap",
  inputLabel: "Cevabın",
  help: "Ondalık için virgül ya da nokta kullanabilirsin: 3,5",
  check: "Cevabı denetle",
  empty: "Önce bir sayı yaz.",
  invalid: "Sayı olarak okunamadı. Örnek: 3,5 ya da 12",
  correct: "Doğru.",
  wrong: "Bu değer tutmuyor.",
  reveal: "Doğru cevap: {answer}.",
  attemptsLeft: "Kalan hak: {n}",
  tolerance: "Kabul aralığı: ± {tol}",
  retry: "Baştan dene",
};

export type NumberInputResult = { value: number; raw: string; correct: boolean; attempts: number; done: boolean };

export type NumberInputProps = NumberSpec & {
  prompt: string;
  /** Birim kutunun yanında yazılır; öğrenci sonuna yazarsa da kabul edilir. */
  unit?: string;
  explanation?: string;
  /** Toplam deneme hakkı. Varsayılan 2. */
  retry?: AttemptPolicy;
  /** Kabul aralığı öğrenciye gösterilsin mi. Varsayılan false. */
  showTolerance?: boolean;
  placeholder?: string;
  labels?: Partial<NumberInputLabels>;
  id?: string;
  disabled?: boolean;
  /** Her geçerli denetimde. `done` son denetimde true olur. */
  onResult?: (result: NumberInputResult) => void;
};

/**
 * Sayısal cevap: birim, tolerans, Türkçe ondalık virgül. Geçersiz girdi
 * deneme sayılmaz; doğrulama mesajı alanın altında okunur.
 */
export function NumberInput({
  prompt,
  answer,
  tolerance,
  relativeTolerance,
  unit,
  explanation,
  retry = 2,
  showTolerance = false,
  placeholder,
  labels,
  id,
  disabled,
  onResult,
}: NumberInputProps) {
  const L = { ...numberInputLabels, ...labels };
  const auto = useId();
  const base = id ?? auto;
  const [raw, setRaw] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [state, setState] = useState<{ attempts: number; last: number | null; correct: boolean; done: boolean }>({
    attempts: 0,
    last: null,
    correct: false,
    done: false,
  });
  const input = useRef<HTMLInputElement>(null);
  const limit = retry === "unlimited" ? Infinity : Math.max(1, Math.floor(retry));

  function check() {
    if (state.done) return;
    const parsed = parseNumberTr(raw, unit);
    if (!parsed.ok) {
      setError(parsed.reason === "empty" ? L.empty : L.invalid);
      input.current?.focus();
      return;
    }
    setError(null);
    const correct = withinTolerance(parsed.value, { answer, tolerance, relativeTolerance });
    const attempts = state.attempts + 1;
    const done = correct || attempts >= limit;
    setState({ attempts, last: parsed.value, correct, done });
    onResult?.({ value: parsed.value, raw, correct, attempts, done });
  }

  const shownAnswer = `${formatNumberTr(answer)}${unit ? ` ${unit}` : ""}`;
  const tolText = tolerance ? `${formatNumberTr(tolerance)}${unit ? ` ${unit}` : ""}` : relativeTolerance ? `%${formatNumberTr(relativeTolerance * 100)}` : "";
  const describedBy = [`${base}-h`, error ? `${base}-e` : ""].filter(Boolean).join(" ");
  const left = limit - state.attempts;
  return (
    <section className="ix ix-num" aria-labelledby={`${base}-p`}>
      <p className="ix-kicker">{L.kicker}</p>
      <p id={`${base}-p`} className="ix-prompt">
        {prompt}
      </p>
      <div className="ix-field">
        <label htmlFor={`${base}-i`}>{L.inputLabel}</label>
        <span className={`ix-num-row${state.last !== null ? (state.correct ? " is-correct" : " is-wrong") : ""}`}>
          <input
            ref={input}
            id={`${base}-i`}
            inputMode="decimal"
            autoComplete="off"
            spellCheck={false}
            placeholder={placeholder}
            value={raw}
            disabled={disabled}
            readOnly={state.done}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            onChange={(e) => {
              setRaw(e.target.value);
              setError(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                check();
              }
            }}
          />
          {unit && <span className="ix-unit">{unit}</span>}
        </span>
        <span id={`${base}-h`} className="ix-help">
          {L.help}
          {showTolerance && tolText ? ` ${L.tolerance.replace("{tol}", tolText)}` : ""}
        </span>
        {error && (
          <p id={`${base}-e`} className="ix-error" role="alert">
            {error}
          </p>
        )}
      </div>
      {state.last !== null && (
        <Feedback
          key={state.attempts}
          tone={state.correct ? "correct" : state.done ? "wrong" : "partial"}
          title={state.correct ? L.correct : L.wrong}
          body={[
            ...(state.done && !state.correct ? [L.reveal.replace("{answer}", shownAnswer)] : []),
            ...(state.done && explanation ? [explanation] : []),
            ...(!state.done && Number.isFinite(left) ? [L.attemptsLeft.replace("{n}", String(left))] : []),
          ]}
        />
      )}
      <div className="ix-actions">
        {!state.done ? (
          <button type="button" className="primary" disabled={disabled} onClick={check}>
            {L.check}
          </button>
        ) : (
          <button
            type="button"
            className="secondary"
            onClick={() => {
              setState({ attempts: 0, last: null, correct: false, done: false });
              setRaw("");
              requestAnimationFrame(() => input.current?.focus());
            }}
          >
            <RotateCcw size={16} aria-hidden="true" />
            {L.retry}
          </button>
        )}
      </div>
    </section>
  );
}
