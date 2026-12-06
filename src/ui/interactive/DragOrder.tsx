import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowDown, ArrowUp, Check, GripVertical, RotateCcw, X } from "lucide-react";
import { animate, duration, easing } from "../../motion/motion";
import { checkOrder, moveItem, seedFrom, shuffleNotIdentity, type OrderCheck } from "./core";
import { Feedback } from "./Feedback";
import { useFlip } from "./useFlip";
import { startDragSession } from "./dragSession";
import "./ix.css";
import "./DragOrder.css";

export type OrderItem = { id: string; text: string };

export type DragOrderLabels = {
  kicker: string;
  help: string;
  up: string;
  down: string;
  check: string;
  reset: string;
  showAnswer: string;
  /** `{item}`, `{pos}`, `{n}` ile. */
  moved: string;
  inPlace: string;
  misplaced: string;
  /** `{pos}` doğru sırayla. */
  belongs: string;
  correct: string;
  /** `{k}` ve `{n}` ile. */
  partial: string;
  answerShown: string;
};

export const dragOrderLabels: DragOrderLabels = {
  kicker: "Sırala",
  help: "Tutamaçtan sürükle ya da oklarla taşı. Bitince denetle.",
  up: "Yukarı taşı",
  down: "Aşağı taşı",
  check: "Sırayı denetle",
  reset: "Karıştır, baştan",
  showAnswer: "Doğru sırayı göster",
  moved: "{item}: {pos}. sıraya taşındı, toplam {n}.",
  inPlace: "Doğru yerde",
  misplaced: "Yeri yanlış",
  belongs: "Doğru sıra: {pos}",
  correct: "Sıra doğru.",
  partial: "{n} öğeden {k} tanesi doğru yerde.",
  answerShown: "Doğru sıra gösterildi.",
};

export type DragOrderResult = {
  order: string[];
  correct: boolean;
  correctCount: number;
  /** Kaçıncı denetim. */
  attempts: number;
};

export type DragOrderProps = {
  prompt: string;
  /** Öğeler DOĞRU sırada verilir; ekranda karışık başlar. */
  items: OrderItem[];
  /** Başlangıç sırası (kimlikler). Verilmezse `seed` ile karıştırılır. */
  initialOrder?: string[];
  /** Karışım tohumu. Varsayılan istemden türetilir, her açılışta aynıdır. */
  seed?: number;
  explanation?: string;
  /** Kaç yanlış denetimden sonra "Doğru sırayı göster" çıkar. Varsayılan 2. */
  revealAfter?: number;
  labels?: Partial<DragOrderLabels>;
  id?: string;
  onResult?: (result: DragOrderResult) => void;
};

type Drag = { id: string; startTop: number; dy: number; moved: boolean; el: HTMLElement; stop: () => void };

/**
 * Öğeleri doğru sıraya diz. İşaretçiyle sürükleme (FLIP ile kayan komşular)
 * ve tamamen eşdeğer klavye yolu: her öğede yukarı/aşağı düğmeleri, ok
 * tuşları ve aria-live duyurusu.
 */
export function DragOrder({ prompt, items, initialOrder, seed, explanation, revealAfter = 2, labels, id, onResult }: DragOrderProps) {
  const L = { ...dragOrderLabels, ...labels };
  const auto = useId();
  const base = id ?? auto;
  const correctOrder = useMemo(() => items.map((i) => i.id), [items]);
  const start = useMemo(
    () => initialOrder ?? shuffleNotIdentity(correctOrder, seed ?? seedFrom(prompt)),
    [initialOrder, correctOrder, seed, prompt],
  );
  const byId = useMemo(() => Object.fromEntries(items.map((i) => [i.id, i])), [items]);
  const [order, setOrder] = useState<string[]>(start);
  const [result, setResult] = useState<OrderCheck | null>(null);
  const [misses, setMisses] = useState(0);
  const [shown, setShown] = useState(false);
  const [announce, setAnnounce] = useState("");
  const [dragId, setDragId] = useState<string | null>(null);
  const attempts = useRef(0);
  const list = useRef<HTMLOListElement>(null);
  const drag = useRef<Drag | null>(null);
  const refocus = useRef<{ id: string; dir: "up" | "down" } | null>(null);
  const { capture } = useFlip(list);

  function place(next: string[], skip: string[] = []) {
    capture(skip);
    setOrder(next);
    setResult(null);
    setShown(false);
  }

  function move(itemId: string, delta: number, dir: "up" | "down") {
    const from = order.indexOf(itemId);
    const to = from + delta;
    if (to < 0 || to >= order.length) return;
    refocus.current = { id: itemId, dir };
    place(moveItem(order, from, to));
    setAnnounce(L.moved.replace("{item}", byId[itemId].text).replace("{pos}", String(to + 1)).replace("{n}", String(order.length)));
  }

  // Klavyeyle taşınan öğede odak aynı düğmede kalır.
  useLayoutEffect(() => {
    const r = refocus.current;
    if (!r) return;
    refocus.current = null;
    const row = list.current?.querySelector<HTMLElement>(`[data-flip="${CSS.escape(r.id)}"]`);
    row?.querySelector<HTMLElement>(`[data-dir="${r.dir}"]`)?.focus();
  });

  // Sürüklenen öğe, yeniden sıralamadan sonra parmağın altında kalır.
  function positionDragged() {
    const d = drag.current;
    if (!d) return;
    d.el.style.transform = `translateY(${d.startTop + d.dy - d.el.offsetTop}px)`;
  }
  useLayoutEffect(positionDragged);
  const orderRef = useRef(order);
  orderRef.current = order;
  useEffect(() => () => drag.current?.stop(), []);

  function onPointerDown(event: ReactPointerEvent<HTMLLIElement>, itemId: string) {
    const target = event.target as HTMLElement;
    if (target.closest("button") || event.button !== 0 || drag.current) return;
    const onHandle = !!target.closest(".ix-order-grip");
    if (!onHandle && event.pointerType !== "mouse") return;
    event.preventDefault();
    const el = event.currentTarget;
    const d: Drag = { id: itemId, startTop: el.offsetTop, dy: 0, moved: false, el, stop: () => {} };
    drag.current = d;
    setDragId(itemId);
    d.stop = startDragSession(event, {
      move: (m) => {
        d.dy = m.dy;
        if (Math.abs(m.dy) > 3) d.moved = true;
        positionDragged();
        const rows = Array.from(list.current?.children ?? []) as HTMLElement[];
        const center = d.startTop + d.dy + d.el.offsetHeight / 2;
        const index = rows.filter((r) => r !== d.el && r.offsetTop + r.offsetHeight / 2 < center).length;
        const current = orderRef.current;
        const from = current.indexOf(d.id);
        if (index !== from) {
          const next = moveItem(current, from, index);
          orderRef.current = next;
          place(next, [d.id]);
        }
      },
      end: () => {
        drag.current = null;
        setDragId(null);
        const offset = d.startTop + d.dy - d.el.offsetTop;
        d.el.style.transform = "";
        animate(d.el, [{ transform: `translateY(${offset}px)` }, { transform: "none" }], { duration: duration.base, easing: easing.settle });
        if (d.moved) {
          const list = orderRef.current;
          setAnnounce(L.moved.replace("{item}", byId[d.id].text).replace("{pos}", String(list.indexOf(d.id) + 1)).replace("{n}", String(list.length)));
        }
      },
    });
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, itemId: string) {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      const up = event.key === "ArrowUp";
      move(itemId, up ? -1 : 1, (event.currentTarget.dataset.dir as "up" | "down") ?? (up ? "up" : "down"));
    }
  }

  function check() {
    const r = checkOrder(order, correctOrder);
    attempts.current += 1;
    setResult(r);
    if (!r.correct) setMisses((m) => m + 1);
    onResult?.({ order, correct: r.correct, correctCount: r.correctCount, attempts: attempts.current });
  }

  return (
    <section className="ix ix-order" aria-labelledby={`${base}-p`}>
      <p className="ix-kicker">{L.kicker}</p>
      <p id={`${base}-p`} className="ix-prompt">
        {prompt}
      </p>
      <p id={`${base}-h`} className="ix-help">
        {L.help}
      </p>
      <ol ref={list} className={`ix-order-list${dragId ? " is-sorting" : ""}`} aria-describedby={`${base}-h`}>
        {order.map((itemId, i) => {
          const item = byId[itemId];
          const state = result ? (result.perItem[i] ? "ok" : "no") : null;
          return (
            <li
              key={itemId}
              data-flip={itemId}
              className={`ix-order-item${dragId === itemId ? " is-dragging" : ""}${state === "ok" ? " is-correct" : state === "no" ? " is-wrong" : ""}`}
              onPointerDown={(e) => onPointerDown(e, itemId)}
            >
              <span className="ix-order-grip" aria-hidden="true">
                <GripVertical size={20} />
              </span>
              <span className="ix-order-pos" aria-hidden="true">
                {i + 1}
              </span>
              <span className="ix-order-text">
                <span className="sr-only">{i + 1}. </span>
                {item.text}
                {state && (
                  <span className="ix-state ix-order-state">
                    {state === "ok" ? <Check size={15} aria-hidden="true" /> : <X size={15} aria-hidden="true" />}
                    {state === "ok" ? L.inPlace : L.misplaced}
                  </span>
                )}
                {shown && state === "no" && (
                  <span className="ix-order-belongs">{L.belongs.replace("{pos}", String(result!.expectedIndex[itemId] + 1))}</span>
                )}
              </span>
              <span className="ix-order-moves">
                <button
                  type="button"
                  className="icon-button ix-order-move"
                  data-dir="up"
                  aria-label={`${L.up}: ${item.text}`}
                  aria-disabled={i === 0 || undefined}
                  onClick={() => move(itemId, -1, "up")}
                  onKeyDown={(e) => onKeyDown(e, itemId)}
                >
                  <ArrowUp aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="icon-button ix-order-move"
                  data-dir="down"
                  aria-label={`${L.down}: ${item.text}`}
                  aria-disabled={i === order.length - 1 || undefined}
                  onClick={() => move(itemId, 1, "down")}
                  onKeyDown={(e) => onKeyDown(e, itemId)}
                >
                  <ArrowDown aria-hidden="true" />
                </button>
              </span>
            </li>
          );
        })}
      </ol>
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
      {result && (
        <Feedback
          key={attempts.current}
          tone={result.correct ? "correct" : "partial"}
          title={result.correct ? L.correct : L.partial.replace("{k}", String(result.correctCount)).replace("{n}", String(order.length))}
          body={[...(result.correct && explanation ? [explanation] : []), ...(shown ? [L.answerShown] : [])]}
        />
      )}
      <div className="ix-actions">
        <button type="button" className="primary" onClick={check}>
          {L.check}
        </button>
        {result && !result.correct && misses >= revealAfter && !shown && (
          <button type="button" className="secondary" onClick={() => setShown(true)}>
            {L.showAnswer}
          </button>
        )}
        <button
          type="button"
          className="secondary"
          onClick={() => {
            place(shuffleNotIdentity(correctOrder, (seed ?? seedFrom(prompt)) + attempts.current + 1));
            setMisses(0);
          }}
        >
          <RotateCcw size={16} aria-hidden="true" />
          {L.reset}
        </button>
      </div>
    </section>
  );
}
