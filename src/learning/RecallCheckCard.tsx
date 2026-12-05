import { useEffect, useRef, useState } from "react";
import { typeset } from "../domain/typeset";
import type { RecallCheck } from "./recallChecks";
import { animate, duration, easing } from "../motion/motion";
import "./recallCheck.css";

/**
 * A revealed answer or step fades in where it already stands. No fill after
 * the end, so the element keeps its normal static box; motion gates apply.
 */
export function revealIn(element: Element | null | undefined, delay = 0) {
  animate(
    element,
    [
      { opacity: 0, transform: "translateY(-4px)" },
      { opacity: 1, transform: "none" },
    ],
    { duration: duration.base, easing: easing.out, delay, fill: "backwards" },
  );
}

/**
 * One-tap recall between sections: say it in your own words, then reveal.
 * It records nothing: no XP, no mastery, no saved state.
 */
export function RecallCheckCard({ check }: { check: RecallCheck }) {
  const [open, setOpen] = useState(false);
  const answer = useRef<HTMLParagraphElement>(null);
  const opened = useRef(false);
  useEffect(() => {
    if (open && opened.current) revealIn(answer.current);
  }, [open]);
  return (
    <aside className="recall-check" aria-label="Ara hatırlama">
      <p className="recall-check-label small muted">Okuduğunu hatırla</p>
      <p className="recall-check-prompt">{typeset(check.prompt)}</p>
      {open ? (
        <p className="recall-check-answer" role="status" ref={answer}>
          {typeset(check.answer)}
        </p>
      ) : (
        <button
          type="button"
          className="secondary"
          aria-expanded={false}
          onClick={() => {
            opened.current = true;
            setOpen(true);
          }}
        >
          Cevabı göster
        </button>
      )}
      {open && (
        <button type="button" className="text-button" onClick={() => setOpen(false)}>
          Gizle, yeniden dene
        </button>
      )}
    </aside>
  );
}
