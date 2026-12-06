import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { Check, RotateCcw, Undo2, X } from "lucide-react";
import { checkMatch, placeMatch, seedFrom, shuffle, type MatchCheck, type MatchPair, type MatchState } from "./core";
import { Feedback } from "./Feedback";
import { useFlip } from "./useFlip";
import { startDragSession } from "./dragSession";
import "./ix.css";
import "./DragMatch.css";

export type { MatchPair } from "./core";
export type MatchDistractor = { id: string; text: string };

export type DragMatchLabels = {
  kicker: string;
  help: string;
  pool: string;
  targets: string;
  empty: string;
  poolEmpty: string;
  returnToPool: string;
  check: string;
  reset: string;
  /** `{item}` ile. */
  selected: string;
  /** `{item}` ve `{target}` ile. */
  placed: string;
  /** `{item}` ile. */
  returned: string;
  pickFirst: string;
  correctTag: string;
  wrongTag: string;
  correct: string;
  /** `{k}`, `{n}` ile. */
  partial: string;
  /** `{m}` ile. */
  missing: string;
};

export const dragMatchLabels: DragMatchLabels = {
  kicker: "Eşleştir",
  help: "Kartı hedefe sürükle ya da önce karta, sonra hedefe dokun.",
  pool: "Kartlar",
  targets: "Hedefler",
  empty: "Boş",
  poolEmpty: "Bütün kartlar yerleşti.",
  returnToPool: "Seçili kartı geri al",
  check: "Eşleşmeleri denetle",
  reset: "Baştan",
  selected: "{item} seçildi. Şimdi bir hedef seç.",
  placed: "{item}, {target} hedefine yerleşti.",
  returned: "{item} kartlara geri döndü.",
  pickFirst: "Önce bir kart seç.",
  correctTag: "Doğru",
  wrongTag: "Yanlış",
  correct: "Bütün eşleşmeler doğru.",
  partial: "{n} eşleşmeden {k} tanesi doğru.",
  missing: "{m} kart henüz yerleşmedi.",
};

export type DragMatchResult = {
  /** Sol kimlik → hedef kimliği (ya da null). */
  matches: MatchState;
  correct: boolean;
  correctCount: number;
  attempts: number;
};

export type DragMatchProps = {
  prompt: string;
  /** Her eşte `left` taşınan kart, `right` hedef metnidir. Hedef kimliği eşin kimliğidir. */
  pairs: MatchPair[];
  /** Eşi olmayan ek hedefler. */
  distractors?: MatchDistractor[];
  seed?: number;
  explanation?: string;
  labels?: Partial<DragMatchLabels>;
  id?: string;
  onResult?: (result: DragMatchResult) => void;
};

type Drag = { id: string; active: boolean; el: HTMLElement; stop: () => void };

/**
 * Sol kartları sağ hedeflerle eşleştir. Sürükle bırak, dokun-seç-dokun-yerleştir
 * ve aynı akışın klavye karşılığı (Enter/Boşluk seçer, Esc vazgeçer).
 */
export function DragMatch({ prompt, pairs, distractors = [], seed, explanation, labels, id, onResult }: DragMatchProps) {
  const L = { ...dragMatchLabels, ...labels };
  const auto = useId();
  const base = id ?? auto;
  const s = seed ?? seedFrom(prompt);
  const cards = useMemo(() => shuffle(pairs.map((p) => ({ id: p.id, text: p.left })), s), [pairs, s]);
  const targets = useMemo(
    () => shuffle([...pairs.map((p) => ({ id: p.id, text: p.right })), ...distractors], s + 1),
    [pairs, distractors, s],
  );
  const cardText = useMemo(() => Object.fromEntries(cards.map((c) => [c.id, c.text])), [cards]);
  const targetText = useMemo(() => Object.fromEntries(targets.map((t) => [t.id, t.text])), [targets]);
  const empty = useMemo(() => Object.fromEntries(pairs.map((p) => [p.id, null])) as MatchState, [pairs]);
  const [matches, setMatches] = useState<MatchState>(empty);
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<MatchCheck | null>(null);
  const [announce, setAnnounce] = useState("");
  const [dragging, setDragging] = useState<string | null>(null);
  const attempts = useRef(0);
  const root = useRef<HTMLElement>(null);
  const drag = useRef<Drag | null>(null);
  const suppressClick = useRef(false);
  const { capture } = useFlip(root);

  const occupant = (targetId: string) => Object.keys(matches).find((k) => matches[k] === targetId) ?? null;
  const pool = cards.filter((c) => matches[c.id] == null);

  function commit(leftId: string, targetId: string | null) {
    capture();
    setMatches((m) => placeMatch(m, leftId, targetId));
    setSelected(null);
    setResult(null);
    setAnnounce(
      targetId === null
        ? L.returned.replace("{item}", cardText[leftId])
        : L.placed.replace("{item}", cardText[leftId]).replace("{target}", targetText[targetId]),
    );
    // Odak, kart yer değiştirince kaybolmasın: hedefe yerleşince o hedefte kalır.
    requestAnimationFrame(() => {
      const sel = targetId === null ? `[data-card="${CSS.escape(leftId)}"]` : `[data-ix-target="${CSS.escape(targetId)}"]`;
      const el = root.current?.querySelector<HTMLElement>(sel) ?? root.current?.querySelector<HTMLElement>("[data-card], [data-ix-target]");
      if (document.activeElement === document.body || !root.current?.contains(document.activeElement)) el?.focus();
    });
  }

  function selectCard(leftId: string) {
    if (suppressClick.current) return;
    const next = selected === leftId ? null : leftId;
    setSelected(next);
    if (next) setAnnounce(L.selected.replace("{item}", cardText[next]));
  }

  function clickTarget(targetId: string) {
    if (suppressClick.current) return;
    const here = occupant(targetId);
    if (selected && selected !== here) commit(selected, targetId);
    else if (here) selectCard(here);
    else setAnnounce(L.pickFirst);
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && selected) {
      event.preventDefault();
      setSelected(null);
    }
  }

  /* ---- İşaretçiyle sürükleme ---- */
  const matchesRef = useRef(matches);
  matchesRef.current = matches;
  useEffect(() => () => drag.current?.stop(), []);
  function onPointerDown(event: ReactPointerEvent<HTMLElement>, leftId: string) {
    if (event.button !== 0 || drag.current) return;
    if (event.pointerType === "mouse") event.preventDefault();
    // Hedefte kartın yüzü taşınır, hedef düğmesinin tamamı değil.
    const el = event.currentTarget.querySelector<HTMLElement>("[data-flip]") ?? event.currentTarget;
    const d: Drag = { id: leftId, active: false, el, stop: () => {} };
    drag.current = d;
    d.stop = startDragSession(event, {
      move: (m) => {
        if (!d.active && Math.hypot(m.dx, m.dy) > 6) {
          d.active = true;
          setDragging(d.id);
        }
        if (d.active) d.el.style.transform = `translate(${m.dx}px, ${m.dy}px)`;
      },
      end: (m, cancelled) => {
        drag.current = null;
        if (!d.active) return;
        setDragging(null);
        suppressClick.current = true;
        setTimeout(() => (suppressClick.current = false), 0);
        d.el.style.pointerEvents = "none";
        const under = cancelled ? null : (document.elementFromPoint(m.clientX, m.clientY) as HTMLElement | null);
        d.el.style.pointerEvents = "";
        const target = under?.closest<HTMLElement>("[data-ix-target]")?.dataset.ixTarget;
        const toPool = !!under?.closest("[data-ix-pool]");
        const current = matchesRef.current;
        capture();
        d.el.style.transform = "";
        if (target && target !== current[d.id]) {
          setMatches((x) => placeMatch(x, d.id, target));
          setResult(null);
          setAnnounce(L.placed.replace("{item}", cardText[d.id]).replace("{target}", targetText[target]));
        } else if (toPool && current[d.id] != null) {
          setMatches((x) => placeMatch(x, d.id, null));
          setResult(null);
          setAnnounce(L.returned.replace("{item}", cardText[d.id]));
        } else {
          // Geçersiz bırakma: kart yerine geri kayar.
          setMatches((x) => ({ ...x }));
        }
        setSelected(null);
      },
    });
  }
  const dragHandlers = (leftId: string) => ({
    onPointerDown: (e: ReactPointerEvent<HTMLElement>) => onPointerDown(e, leftId),
  });

  function check() {
    const r = checkMatch(matches, pairs);
    attempts.current += 1;
    setResult(r);
    onResult?.({ matches, correct: r.correct, correctCount: r.correctCount, attempts: attempts.current });
  }

  const missing = pool.length;
  return (
    <section ref={root} className="ix ix-match" aria-labelledby={`${base}-p`} onKeyDown={onKeyDown}>
      <p className="ix-kicker">{L.kicker}</p>
      <p id={`${base}-p`} className="ix-prompt">
        {prompt}
      </p>
      <p className="ix-help">{L.help}</p>
      <div className="ix-match-grid">
        <div className={`ix-match-pool${selected && matches[selected] != null ? " is-drop" : ""}`} data-ix-pool="">
          <p className="ix-match-heading" id={`${base}-pool`}>
            {L.pool}
          </p>
          <ul className="ix-match-cards" aria-labelledby={`${base}-pool`}>
            {pool.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  data-card={c.id}
                  data-flip={c.id}
                  className={`ix-chip${selected === c.id ? " is-selected" : ""}${dragging === c.id ? " is-dragging" : ""}`}
                  aria-pressed={selected === c.id}
                  onClick={() => selectCard(c.id)}
                  {...dragHandlers(c.id)}
                >
                  {c.text}
                </button>
              </li>
            ))}
          </ul>
          {pool.length === 0 && <p className="ix-help">{L.poolEmpty}</p>}
          {selected && matches[selected] != null && (
            <button type="button" className="secondary ix-match-return" onClick={() => commit(selected, null)}>
              <Undo2 size={16} aria-hidden="true" />
              {L.returnToPool}
            </button>
          )}
        </div>
        <div className="ix-match-targets">
          <p className="ix-match-heading" id={`${base}-tg`}>
            {L.targets}
          </p>
          <ul aria-labelledby={`${base}-tg`}>
            {targets.map((t) => {
              const here = occupant(t.id);
              const ok = result && here ? result.perItem[here] : null;
              return (
                <li key={t.id} className="ix-match-target">
                  <span className="ix-match-label" id={`${base}-t-${t.id}`}>
                    {t.text}
                  </span>
                  <button
                    type="button"
                    data-ix-target={t.id}
                    className={`ix-slot${here ? " is-filled" : ""}${selected && selected !== here ? " is-armed" : ""}${here && selected === here ? " is-selected" : ""}${ok === true ? " is-correct" : ok === false ? " is-wrong" : ""}`}
                    aria-pressed={here ? selected === here : undefined}
                    onClick={() => clickTarget(t.id)}
                    {...(here ? dragHandlers(here) : {})}
                  >
                    <span className="sr-only">{t.text}: </span>
                    {here ? (
                      <span className={`ix-chip-face${dragging === here ? " is-dragging" : ""}`} data-flip={here}>
                        {cardText[here]}
                      </span>
                    ) : (
                      <span className="ix-slot-empty">{L.empty}</span>
                    )}
                    {ok !== null && (
                      <span className="ix-state">
                        {ok ? <Check size={15} aria-hidden="true" /> : <X size={15} aria-hidden="true" />}
                        {ok ? L.correctTag : L.wrongTag}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
      {result && (
        <Feedback
          key={attempts.current}
          tone={result.correct ? "correct" : "partial"}
          title={result.correct ? L.correct : L.partial.replace("{k}", String(result.correctCount)).replace("{n}", String(result.total))}
          body={[...(missing ? [L.missing.replace("{m}", String(missing))] : []), ...(result.correct && explanation ? [explanation] : [])]}
        />
      )}
      <div className="ix-actions">
        <button type="button" className="primary" onClick={check}>
          {L.check}
        </button>
        <button
          type="button"
          className="secondary"
          onClick={() => {
            capture();
            setMatches(empty);
            setResult(null);
            setSelected(null);
          }}
        >
          <RotateCcw size={16} aria-hidden="true" />
          {L.reset}
        </button>
      </div>
    </section>
  );
}
