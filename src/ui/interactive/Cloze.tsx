import { Fragment, useId, useMemo, useRef, useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import { checkCloze, clozeBank, parseCloze, seedFrom, type ClozeCheck } from "./core";
import { Feedback } from "./Feedback";
import { useFlip } from "./useFlip";
import "./ix.css";
import "./Cloze.css";

export type ClozeLabels = {
  kicker: string;
  help: string;
  bank: string;
  bankEmpty: string;
  /** `{n}` ile. */
  blank: string;
  empty: string;
  check: string;
  reset: string;
  /** `{word}`, `{n}` ile. */
  placed: string;
  /** `{word}` ile. */
  removed: string;
  correct: string;
  /** `{k}`, `{n}` ile. */
  partial: string;
  incomplete: string;
  correctTag: string;
  wrongTag: string;
};

export const clozeLabels: ClozeLabels = {
  kicker: "Boşluğu doldur",
  help: "Bir boşluk seç, sonra bankadan sözcüğe dokun. Dolu boşluğa dokunursan sözcük bankaya döner.",
  bank: "Sözcük bankası",
  bankEmpty: "Bankada sözcük kalmadı.",
  blank: "Boşluk {n}",
  empty: "boş",
  check: "Cümleyi denetle",
  reset: "Boşlukları temizle",
  placed: "{word}, {n}. boşluğa yerleşti.",
  removed: "{word} bankaya döndü.",
  correct: "Bütün boşluklar doğru.",
  partial: "{n} boşluktan {k} tanesi doğru.",
  incomplete: "Boş kalan boşluklar yanlış sayıldı.",
  correctTag: "doğru",
  wrongTag: "yanlış",
};

export type ClozeResult = { filled: (string | null)[]; correct: boolean; correctCount: number; attempts: number };

export type ClozeProps = {
  /** Üstte kısa yönerge ya da soru. */
  prompt?: string;
  /** Boşluklar [[yanıt]] ya da [[yanıt|eş anlamlı yanıt]] biçiminde. */
  text: string;
  distractors?: string[];
  seed?: number;
  explanation?: string;
  labels?: Partial<ClozeLabels>;
  id?: string;
  onResult?: (result: ClozeResult) => void;
};

/** Sözcük bankasından boşluk doldurma; dokun-yerleştir ve klavye eşdeğeri. */
export function Cloze({ prompt, text, distractors = [], seed, explanation, labels, id, onResult }: ClozeProps) {
  const L = { ...clozeLabels, ...labels };
  const auto = useId();
  const base = id ?? auto;
  const model = useMemo(() => parseCloze(text), [text]);
  const bank = useMemo(() => clozeBank(model.blanks, distractors, seed ?? seedFrom(text)), [model, distractors, seed, text]);
  const chipText = useMemo(() => Object.fromEntries(bank.map((c) => [c.id, c.text])), [bank]);
  const [filled, setFilled] = useState<(string | null)[]>(() => model.blanks.map(() => null));
  const [active, setActive] = useState<number | null>(0);
  const [result, setResult] = useState<ClozeCheck | null>(null);
  const [announce, setAnnounce] = useState("");
  const attempts = useRef(0);
  const root = useRef<HTMLElement>(null);
  const { capture } = useFlip(root);
  const used = new Set(filled.filter(Boolean) as string[]);

  const nextEmpty = (from: number, f: (string | null)[]) => {
    for (let k = 1; k <= f.length; k++) {
      const j = (from + k) % f.length;
      if (f[j] === null) return j;
    }
    return null;
  };

  function focusSoon(selector: string) {
    requestAnimationFrame(() => {
      const r = root.current;
      const active = document.activeElement;
      if (r && (!active || active === document.body || !r.contains(active))) r.querySelector<HTMLElement>(selector)?.focus();
    });
  }

  function clickBlank(i: number) {
    const word = filled[i];
    if (word) {
      capture();
      const f = filled.slice();
      f[i] = null;
      setFilled(f);
      setResult(null);
      setAnnounce(L.removed.replace("{word}", chipText[word]));
    }
    setActive(i);
  }

  function clickChip(chipId: string) {
    const target = active !== null && filled[active] === null ? active : nextEmpty(-1, filled);
    if (target === null) return;
    capture();
    const f = filled.slice();
    f[target] = chipId;
    setFilled(f);
    setResult(null);
    setActive(nextEmpty(target, f));
    setAnnounce(L.placed.replace("{word}", chipText[chipId]).replace("{n}", String(target + 1)));
    focusSoon(".ix-cloze-bank .ix-chip, .ix-cloze-check");
  }

  function check() {
    const words = filled.map((c) => (c ? chipText[c] : null));
    const r = checkCloze(words, model.blanks);
    attempts.current += 1;
    setResult(r);
    onResult?.({ filled: words, correct: r.correct, correctCount: r.correctCount, attempts: attempts.current });
  }

  return (
    <section ref={root} className="ix ix-cloze" aria-labelledby={prompt ? `${base}-p` : undefined} aria-label={prompt ? undefined : L.kicker}>
      <p className="ix-kicker">{L.kicker}</p>
      {prompt && (
        <p id={`${base}-p`} className="ix-prompt">
          {prompt}
        </p>
      )}
      <p className="ix-help">{L.help}</p>
      <p className="ix-cloze-text">
        {model.parts.map((part, k) => {
          if (part.kind === "text") return <Fragment key={k}>{part.text}</Fragment>;
          const i = part.blank;
          const word = filled[i];
          const ok = result ? result.perBlank[i] : null;
          return (
            <button
              key={k}
              type="button"
              className={`ix-blank${word ? " is-filled" : ""}${active === i ? " is-active" : ""}${ok === true ? " is-correct" : ok === false ? " is-wrong" : ""}`}
              aria-pressed={active === i}
              aria-label={`${L.blank.replace("{n}", String(i + 1))}: ${word ? chipText[word] : L.empty}${ok === null ? "" : `, ${ok ? L.correctTag : L.wrongTag}`}`}
              onClick={() => clickBlank(i)}
            >
              {word ? (
                <span data-flip={word}>{chipText[word]}</span>
              ) : (
                <span className="ix-blank-n" aria-hidden="true">
                  {i + 1}
                </span>
              )}
              {ok !== null &&
                (ok ? <Check size={15} aria-hidden="true" className="ix-blank-icon" /> : <X size={15} aria-hidden="true" className="ix-blank-icon" />)}
            </button>
          );
        })}
      </p>
      <div className="ix-cloze-bank">
        <p className="ix-match-heading" id={`${base}-b`}>
          {L.bank}
        </p>
        <ul aria-labelledby={`${base}-b`}>
          {bank
            .filter((c) => !used.has(c.id))
            .map((c) => (
              <li key={c.id}>
                <button type="button" className="ix-chip" data-flip={c.id} onClick={() => clickChip(c.id)}>
                  {c.text}
                </button>
              </li>
            ))}
        </ul>
        {used.size === bank.length && <p className="ix-help">{L.bankEmpty}</p>}
      </div>
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
      {result && (
        <Feedback
          key={attempts.current}
          tone={result.correct ? "correct" : "partial"}
          title={result.correct ? L.correct : L.partial.replace("{k}", String(result.correctCount)).replace("{n}", String(model.blanks.length))}
          body={[...(!result.complete ? [L.incomplete] : []), ...(result.correct && explanation ? [explanation] : [])]}
        />
      )}
      <div className="ix-actions">
        <button type="button" className="primary ix-cloze-check" onClick={check}>
          {L.check}
        </button>
        <button
          type="button"
          className="secondary"
          onClick={() => {
            capture();
            setFilled(model.blanks.map(() => null));
            setActive(0);
            setResult(null);
          }}
        >
          <RotateCcw size={16} aria-hidden="true" />
          {L.reset}
        </button>
      </div>
    </section>
  );
}
