import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, X } from "lucide-react";
import { letter, seedFrom, shuffle, stepAdvance, stepKey, stepBack, stepNeedsChoice, stepPick, stepStart, stepSummary, type StepDef, type StepState, type StepSummary } from "./core";
import { Feedback } from "./Feedback";
import "./ix.css";
import "./StepPlayer.css";

export type { StepDef, StepChoice } from "./core";

export type StepPlayerLabels = {
  kicker: string;
  given: string;
  first: string;
  next: string;
  back: string;
  restart: string;
  /** `{i}` ve `{n}` ile. */
  progress: string;
  choose: string;
  chooseHelp: string;
  wrongPick: string;
  result: string;
  done: string;
  correctTag: string;
  wrongTag: string;
  keys: string;
};

export const stepPlayerLabels: StepPlayerLabels = {
  kicker: "Çözümlü örnek",
  given: "Verilen:",
  first: "İlk adımı göster",
  next: "Sıradaki adım",
  back: "Son adımı gizle",
  restart: "Baştan başla",
  progress: "Adım {i} / {n}",
  choose: "Sıradaki adımı sen seç",
  chooseHelp: "Doğru adımı seçince çözüm devam eder.",
  wrongPick: "Bu adım şimdi işe yaramaz.",
  result: "Sonuç:",
  done: "Çözüm tamamlandı.",
  correctTag: "Doğru",
  wrongTag: "Olmaz",
  keys: "Kısayol: sağ ok sıradaki adımı açar, sol ok son adımı gizler.",
};

export type StepPlayerResult = {
  /** Seçim istenen her adım için sırayla yapılan seçimler. */
  choices: StepSummary[];
  /** Seçim istenen adımların hepsi ilk denemede doğru mu. */
  allFirstTry: boolean;
};

export type StepPlayerProps = {
  title?: string;
  given?: string;
  steps: StepDef[];
  /** Son adımdan sonra gösterilen sonuç cümlesi. */
  answer?: string;
  /** "choose": seçenekli adımlarda öğrenci sıradakini seçer. Varsayılan "reveal". */
  mode?: "reveal" | "choose";
  /** Adayları adım metninden türeyen kararlı sırayla karıştır. Varsayılan true. */
  shuffleChoices?: boolean;
  /** Adım dizinine göre figür (o adım açıkken gösterilir). Veri değil, isteğe bağlı görünüm. */
  figures?: (ReactNode | undefined)[];
  labels?: Partial<StepPlayerLabels>;
  id?: string;
  /** Açık adım sayısı değişince. */
  onStep?: (revealed: number) => void;
  /** Son adım açıldığında bir kez (her baştan başlatmada yeniden). */
  onResult?: (result: StepPlayerResult) => void;
};

/**
 * Çözümü adım adım açar. "Sen seç" kipinde seçenekli adımlarda öğrenci önce
 * sıradaki adımı 2–3 aday arasından seçer; yanlış aday gerekçesiyle elenir.
 */
export function StepPlayer({ title, given, steps, answer, mode = "reveal", shuffleChoices = true, figures, labels, id, onStep, onResult }: StepPlayerProps) {
  const L = { ...stepPlayerLabels, ...labels };
  const auto = useId();
  const base = id ?? auto;
  const [state, setState] = useState<StepState>(stepStart);
  const [lastPick, setLastPick] = useState<number | null>(null);
  const reported = useRef(false);
  const root = useRef<HTMLElement>(null);
  const pendingFocus = useRef(false);
  const choose = mode === "choose";
  const needs = stepNeedsChoice(steps, state, choose);
  const done = state.revealed >= steps.length;

  function commit(next: StepState) {
    if (next === state) return;
    setState(next);
    setLastPick(null);
    onStep?.(next.revealed);
    if (next.revealed >= steps.length && !reported.current) {
      reported.current = true;
      const choices = stepSummary(steps, next);
      onResult?.({ choices, allFirstTry: choices.every((c) => c.firstTryCorrect) });
    }
    pendingFocus.current = true;
  }

  // Odak, yeni durumda hâlâ var olan anlamlı denetime aynı çizimde gider.
  useLayoutEffect(() => {
    if (!pendingFocus.current) return;
    pendingFocus.current = false;
    const el = root.current;
    if (!el) return;
    const target =
      el.querySelector<HTMLElement>(".ix-step-choice:not([aria-disabled='true'])") ??
      el.querySelector<HTMLElement>(".ix-step-next") ??
      el.querySelector<HTMLElement>(".ix-step-restart");
    const active = document.activeElement;
    if (target && (!active || active === document.body || !el.contains(active))) target.focus();
  });

  function pick(i: number) {
    const { state: next, correct } = stepPick(steps, state, i);
    if (correct) commit(next);
    else {
      setState(next);
      setLastPick(i);
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if ((event.target as HTMLElement).closest("input, textarea, select")) return;
    if (event.key === "ArrowRight" && !needs && !done) {
      event.preventDefault();
      commit(stepAdvance(steps, state, choose));
    } else if (event.key === "ArrowLeft" && state.revealed > 0) {
      event.preventDefault();
      commit(stepBack(state));
    }
  }

  const current = steps[state.revealed];
  const picks = state.picks[state.revealed] ?? [];
  const figure = figures?.[Math.max(0, state.revealed - 1)];

  return (
    <section ref={root} className="ix ix-steps" aria-labelledby={`${base}-t`} aria-describedby={`${base}-k`} onKeyDown={onKeyDown}>
      <p className="ix-kicker">{L.kicker}</p>
      <h3 id={`${base}-t`} className="ix-prompt">
        {title ?? L.kicker}
      </h3>
      {given && (
        <p className="ix-steps-given">
          <strong>{L.given}</strong> {given}
        </p>
      )}
      <div className="ix-steps-progress">
        <ol className="ix-dots" aria-hidden="true">
          {steps.map((_, i) => (
            <li key={i} className={i < state.revealed ? "is-done" : i === state.revealed ? "is-current" : ""} />
          ))}
        </ol>
        <span className="ix-steps-count" aria-live="polite">
          {L.progress.replace("{i}", String(state.revealed)).replace("{n}", String(steps.length))}
        </span>
      </div>
      {state.revealed > 0 && (
        <ol className="ix-steps-list">
          {steps.slice(0, state.revealed).map((s, i) => (
            <li key={i} className={i === state.revealed - 1 ? "ix-reveal" : ""}>
              {s.title && <strong className="ix-step-title">{s.title}</strong>}
              <span>{s.text}</span>
            </li>
          ))}
        </ol>
      )}
      {figure && <div className="ix-steps-figure">{figure}</div>}
      {needs && current?.choices && (
        <fieldset className="ix-step-choose">
          <legend>
            <span className="ix-prompt">{L.choose}</span>
            <span className="ix-help">{L.chooseHelp}</span>
          </legend>
          <div className="ix-step-choices">
            {(shuffleChoices
              ? shuffle(
                  current.choices.map((_, i) => i),
                  seedFrom(`${stepKey(current, state.revealed)}#${state.revealed}`),
                )
              : current.choices.map((_, i) => i)
            ).map((i, shown) => {
              const c = current.choices![i];
              const tried = picks.includes(i);
              return (
                <div key={`${state.revealed}-${i}`} className="ix-quiz-row">
                  <button
                    type="button"
                    className={`ix-option ix-step-choice${tried ? " is-wrong" : ""}${tried && lastPick === i ? " ix-shake" : ""}`}
                    aria-disabled={tried || undefined}
                    aria-describedby={tried && c.reason ? `${base}-c${i}` : undefined}
                    onClick={() => !tried && pick(i)}
                  >
                    <span className="ix-letter" aria-hidden="true">
                      {letter(shown)}
                    </span>
                    <span className="ix-option-text">{c.text}</span>
                    {tried && (
                      <span className="ix-state">
                        <X size={16} aria-hidden="true" />
                        {L.wrongTag}
                      </span>
                    )}
                  </button>
                  {tried && (
                    <p id={`${base}-c${i}`} className="ix-quiz-reason ix-reveal">
                      {c.reason ?? L.wrongPick}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </fieldset>
      )}
      {done && (
        <Feedback tone="correct" title={L.done} body={answer ? `${L.result} ${answer}` : undefined} />
      )}
      <div className="ix-actions">
        {!done && !needs && (
          <button type="button" className="primary ix-step-next" onClick={() => commit(stepAdvance(steps, state, choose))}>
            {state.revealed === 0 ? L.first : L.next}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        )}
        {state.revealed > 0 && !done && (
          <button type="button" className="secondary" onClick={() => commit(stepBack(state))}>
            <ArrowLeft size={16} aria-hidden="true" />
            {L.back}
          </button>
        )}
        {done && (
          <button
            type="button"
            className="secondary ix-step-restart"
            onClick={() => {
              reported.current = false;
              commit(stepStart());
            }}
          >
            <RotateCcw size={16} aria-hidden="true" />
            {L.restart}
          </button>
        )}
        <p id={`${base}-k`} className="ix-note">
          {L.keys}
        </p>
      </div>
    </section>
  );
}
