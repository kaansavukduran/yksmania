import { useId, useRef, useState } from "react";
import { Lightbulb, RotateCcw } from "lucide-react";
import { formatNumberTr, letter, parseNumberTr, predictCorrect, type NumberSpec } from "./core";
import { Feedback } from "./Feedback";
import "./ix.css";
import "./Predict.css";

export type PredictLabels = {
  kicker: string;
  guessLabel: string;
  numberLabel: string;
  reasonLabel: string;
  reasonHelp: string;
  reasonOptional: string;
  compare: string;
  needGuess: string;
  needReason: string;
  invalidNumber: string;
  yourGuess: string;
  actual: string;
  matched: string;
  missed: string;
  reasonNote: string;
  again: string;
  textLabel: string;
  textOptional: string;
  compared: string;
  whyChosen: string;
  whyAnswer: string;
};

export const predictLabels: PredictLabels = {
  kicker: "Önce tahmin et",
  guessLabel: "Tahminin",
  numberLabel: "Tahminin (sayı)",
  reasonLabel: "Gerekçen",
  reasonOptional: " (isteğe bağlı)",
  reasonHelp: "Bir cümle yeter. Gerekçene puan verilmez; açıklamayla kendin karşılaştırırsın.",
  compare: "Tahminimi karşılaştır",
  needGuess: "Önce bir tahmin seç ya da yaz.",
  needReason: "Karşılaştırmadan önce kısa bir gerekçe yaz.",
  invalidNumber: "Sayı olarak okunamadı. Örnek: 3,5",
  yourGuess: "Tahminin:",
  actual: "Gerçekte:",
  matched: "Tahminin tuttu.",
  missed: "Tahminin tutmadı; nedenini aşağıda karşılaştır.",
  reasonNote: "Senin gerekçen:",
  again: "Yeniden tahmin et",
  textLabel: "Tahminin",
  textOptional: " (isteğe bağlı, puanlanmaz)",
  compared: "Tahminini açıklamayla karşılaştır.",
  whyChosen: "Seçtiğin şık:",
  whyAnswer: "Doğru şık:",
};

export type PredictResult = {
  /** Seçenek kipinde şık dizini, sayı kipinde okunan sayı. */
  guess: number;
  correct: boolean;
  reason?: string;
  /** Kaçıncı karşılaştırma (1'den başlar). */
  attempt: number;
};

/** Serbest metin kipinde sonuç: puan yoktur, yalnız yazılan tahmin. */
export type PredictTextResult = {
  text: string;
  reason?: string;
  attempt: number;
};

type Common = {
  prompt: string;
  /** Açıldıktan sonra gösterilen asıl sonuç (ne oldu). */
  outcome?: string;
  /** Açıklama; serbest metin kipinde karşılaştırılacak asıl cevap. */
  explanation?: string;
  /** Gerekçe alanı: false yok, true isteğe bağlı, "required" zorunlu. Varsayılan true. */
  reason?: boolean | "required";
  labels?: Partial<PredictLabels>;
  id?: string;
  disabled?: boolean;
};
export type PredictChoiceProps = Common & {
  options: string[];
  answer: number;
  /** Şık başına bir satırlık gerekçe; açılınca seçilen ve doğru şıkkınki gösterilir. */
  optionReasons?: string[];
  unit?: never;
  text?: never;
  onResult?: (result: PredictResult) => void;
};
export type PredictNumberProps = Common &
  NumberSpec & { options?: undefined; optionReasons?: never; unit?: string; text?: never; onResult?: (result: PredictResult) => void };
/**
 * Şıksız serbest metin tahmini. Puanlanmaz: açılınca öğrenci kendi
 * tahminini açıklamayla kendisi karşılaştırır.
 */
export type PredictTextProps = Common & {
  text: true;
  /** Boş tahminle karşılaştırmaya izin verme. Varsayılan false (isteğe bağlı). */
  requireGuess?: boolean;
  options?: undefined;
  optionReasons?: never;
  answer?: never;
  unit?: never;
  onResult?: (result: PredictTextResult) => void;
};
export type PredictProps = PredictChoiceProps | PredictNumberProps | PredictTextProps;

/**
 * Tahmin et, gerekçe yaz, karşılaştır. Seçenekli ya da serbest sayısal tahmin.
 * Gerekçe puanlanmaz; sonuç `onResult` ile bildirilir, kayıt çağıranın işidir.
 */
export function Predict(props: PredictProps) {
  const { prompt, outcome, explanation, reason = true, labels, id, disabled } = props;
  const L = { ...predictLabels, ...labels };
  const auto = useId();
  const base = id ?? auto;
  const choice = Array.isArray(props.options);
  const free = props.text === true;
  const [selected, setSelected] = useState<number | null>(null);
  const [raw, setRaw] = useState("");
  const [why, setWhy] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [revealed, setRevealed] = useState<{ guess: number; correct: boolean } | null>(null);
  const [freeShown, setFreeShown] = useState<string | null>(null);
  const attempt = useRef(0);
  const firstControl = useRef<HTMLElement | null>(null);

  function compare() {
    if (free) {
      const text = raw.trim();
      if (props.requireGuess && !text) return setError(L.needGuess);
      if (reason === "required" && !why.trim()) return setError(L.needReason);
      setError(null);
      attempt.current += 1;
      setFreeShown(text);
      props.onResult?.({ text, reason: why.trim() || undefined, attempt: attempt.current });
      return;
    }
    let guess: number;
    if (choice) {
      if (selected === null) return setError(L.needGuess);
      guess = selected;
    } else {
      const parsed = parseNumberTr(raw, props.unit);
      if (!parsed.ok) return setError(parsed.reason === "empty" ? L.needGuess : L.invalidNumber);
      guess = parsed.value;
    }
    if (reason === "required" && !why.trim()) return setError(L.needReason);
    setError(null);
    const correct = choice
      ? predictCorrect({ kind: "choice", answer: (props as PredictChoiceProps).answer }, guess)
      : predictCorrect({ kind: "number", answer: (props as PredictNumberProps).answer, tolerance: (props as PredictNumberProps).tolerance, relativeTolerance: (props as PredictNumberProps).relativeTolerance }, guess);
    attempt.current += 1;
    setRevealed({ guess, correct });
    (props as PredictChoiceProps | PredictNumberProps).onResult?.({ guess, correct, reason: why.trim() || undefined, attempt: attempt.current });
  }

  function again() {
    setRevealed(null);
    setFreeShown(null);
    setSelected(null);
    setRaw("");
    requestAnimationFrame(() => firstControl.current?.focus());
  }

  const unit = !choice && !free ? props.unit : undefined;
  const show = (g: number) => (choice ? `${letter(g)}) ${props.options![g]}` : `${formatNumberTr(g)}${unit ? ` ${unit}` : ""}`);
  // Şık metni zaten noktalama ile bitiyorsa ikinci nokta eklenmez.
  const sentence = (text: string) => (/[.!?…]$/.test(text) ? text : `${text}.`);
  const answer = (props as PredictChoiceProps | PredictNumberProps).answer;
  const reasons = choice ? (props as PredictChoiceProps).optionReasons : undefined;
  const reasonLines = (g: number) => {
    if (!reasons) return [];
    const lines: string[] = [];
    if (reasons[g]) lines.push(`${g === answer ? L.whyAnswer : L.whyChosen} ${letter(g)}) ${reasons[g]}`);
    if (g !== answer && reasons[answer]) lines.push(`${L.whyAnswer} ${letter(answer)}) ${reasons[answer]}`);
    return lines;
  };
  const errorId = `${base}-err`;

  return (
    <section className="ix ix-predict" aria-labelledby={`${base}-p`}>
      <p className="ix-kicker">
        <Lightbulb size={15} aria-hidden="true" /> {L.kicker}
      </p>
      <p id={`${base}-p`} className="ix-prompt">
        {prompt}
      </p>
      {choice ? (
        <div className="ix-predict-options" role="group" aria-label={L.guessLabel}>
          {props.options!.map((o, i) => {
            const isAnswer = revealed && i === props.answer;
            const isGuess = revealed && i === revealed.guess;
            return (
              <button
                key={i}
                type="button"
                ref={i === 0 ? (el) => void (firstControl.current = el) : undefined}
                className={`ix-option${selected === i ? " is-chosen" : ""}${isAnswer ? " is-correct" : ""}${isGuess && !isAnswer ? " is-wrong" : ""}`}
                aria-pressed={selected === i}
                aria-disabled={revealed ? true : undefined}
                disabled={disabled}
                onClick={() => {
                  if (revealed) return;
                  setSelected(i);
                  setError(null);
                }}
              >
                <span className="ix-letter" aria-hidden="true">
                  {letter(i)}
                </span>
                <span className="ix-option-text">
                  <span className="sr-only">{letter(i)}) </span>
                  {o}
                </span>
              </button>
            );
          })}
        </div>
      ) : free ? (
        <div className="ix-field">
          <label htmlFor={`${base}-n`}>
            {L.textLabel}
            {props.requireGuess ? "" : L.textOptional}
          </label>
          <textarea
            id={`${base}-n`}
            ref={(el) => void (firstControl.current = el)}
            rows={2}
            maxLength={400}
            value={raw}
            disabled={disabled}
            readOnly={freeShown !== null}
            aria-describedby={error ? errorId : undefined}
            onChange={(e) => {
              setRaw(e.target.value);
              setError(null);
            }}
          />
        </div>
      ) : (
        <div className="ix-field">
          <label htmlFor={`${base}-n`}>{L.numberLabel}</label>
          <span className="ix-predict-number">
            <input
              id={`${base}-n`}
              ref={(el) => void (firstControl.current = el)}
              inputMode="decimal"
              autoComplete="off"
              value={raw}
              disabled={disabled}
              readOnly={!!revealed}
              aria-invalid={error === L.invalidNumber || undefined}
              aria-describedby={error ? errorId : undefined}
              onChange={(e) => {
                setRaw(e.target.value);
                setError(null);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !revealed) {
                  e.preventDefault();
                  compare();
                }
              }}
            />
            {unit && <span className="ix-unit">{unit}</span>}
          </span>
        </div>
      )}
      {reason && (
        <div className="ix-field">
          <label htmlFor={`${base}-w`}>
            {L.reasonLabel}
            {reason === "required" ? "" : L.reasonOptional}
          </label>
          <textarea
            id={`${base}-w`}
            rows={2}
            maxLength={240}
            value={why}
            disabled={disabled}
            readOnly={!!revealed}
            aria-describedby={`${base}-wh`}
            onChange={(e) => {
              setWhy(e.target.value);
              setError(null);
            }}
          />
          <span id={`${base}-wh`} className="ix-help">
            {L.reasonHelp}
          </span>
        </div>
      )}
      {error && (
        <p id={errorId} className="ix-error" role="alert">
          {error}
        </p>
      )}
      {freeShown !== null ? (
        <Feedback
          focusOnMount
          tone="info"
          title={L.compared}
          body={[
            ...(freeShown ? [`${L.yourGuess} “${freeShown}”`] : []),
            ...(outcome ? [outcome] : []),
            ...(explanation ? [explanation] : []),
            ...(why.trim() ? [`${L.reasonNote} “${why.trim()}”`] : []),
          ]}
        >
          <div className="ix-actions">
            <button type="button" className="secondary" onClick={again}>
              <RotateCcw size={16} aria-hidden="true" />
              {L.again}
            </button>
          </div>
        </Feedback>
      ) : revealed ? (
        <Feedback
          focusOnMount
          tone={revealed.correct ? "correct" : "wrong"}
          title={revealed.correct ? L.matched : L.missed}
          body={[
            `${L.yourGuess} ${sentence(show(revealed.guess))} ${L.actual} ${sentence(show(answer))}`,
            ...(outcome ? [outcome] : []),
            ...reasonLines(revealed.guess),
            ...(explanation ? [explanation] : []),
            ...(why.trim() ? [`${L.reasonNote} “${why.trim()}”`] : []),
          ]}
        >
          <div className="ix-actions">
            <button type="button" className="secondary" onClick={again}>
              <RotateCcw size={16} aria-hidden="true" />
              {L.again}
            </button>
          </div>
        </Feedback>
      ) : (
        <div className="ix-actions">
          <button type="button" className="primary" disabled={disabled} onClick={compare}>
            {L.compare}
          </button>
        </div>
      )}
    </section>
  );
}
