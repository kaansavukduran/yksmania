import { useId, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { MapPin, RotateCcw } from "lucide-react";
import { nearestIndex, placementHint } from "./core";
import { Feedback } from "./Feedback";
import { Slider } from "./Slider";
import "./ix.css";
import "./Timeline.css";

export type TimelineEvent = { id: string; date: string; title: string; detail: string };

export type TimelineLabels = {
  kicker: string;
  scrub: string;
  listLabel: string;
  placeKicker: string;
  /** `{title}` ile. */
  placePrompt: string;
  /** `{n}` ile: yuva düğmesinin adı, `{before}` / `{after}` komşu olaylar. */
  slotFirst: string;
  slotBetween: string;
  slotLast: string;
  slotShort: string;
  placed: string;
  earlier: string;
  later: string;
  allPlaced: string;
  restart: string;
  /** `{k}`, `{n}` ile. */
  placeProgress: string;
};

export const timelineLabels: TimelineLabels = {
  kicker: "Zaman şeridi",
  scrub: "Zamanda gez",
  listLabel: "Olaylar",
  placeKicker: "Olayı yerleştir",
  placePrompt: "{title} şeridin neresine gelir?",
  slotFirst: "en başa, {after} öncesine",
  slotBetween: "{before} ile {after} arasına",
  slotLast: "en sona, {before} sonrasına",
  slotShort: "Buraya",
  placed: "Doğru yer.",
  earlier: "Bu olay daha önce oldu.",
  later: "Bu olay daha sonra oldu.",
  allPlaced: "Bütün olaylar yerinde.",
  restart: "Yerleştirmeyi baştan al",
  placeProgress: "{n} olaydan {k} tanesi yerleşti.",
};

export type TimelinePlaceResult = {
  eventId: string;
  /** İlk denemede doğru yuva mı. */
  firstTryCorrect: boolean;
  /** Bu olay için yapılan seçim sayısı (doğru dahil). */
  attempts: number;
};

export type TimelineProps = {
  title: string;
  /** Kronolojik sırada olaylar. */
  events: TimelineEvent[];
  /** Yerleştirme sınavı: sırayla yerleştirilecek olay kimlikleri. Boşsa yalnız keşif. */
  place?: string[];
  /** Başta seçili olay. */
  initialId?: string;
  labels?: Partial<TimelineLabels>;
  id?: string;
  onSelect?: (eventId: string) => void;
  /** Her olay yerleşince. */
  onResult?: (result: TimelinePlaceResult) => void;
};

/**
 * Sıralı olaylar şeridi: geniş alanda yatay, ~520 px altında dikey. Sürgüyle
 * ya da ok tuşlarıyla gezilir; seçilen olayın ayrıntısı okunur. İsteğe bağlı
 * "olayı yerleştir" sınavı yuvaları dikey listede gösterir.
 */
export function Timeline({ title, events, place = [], initialId, labels, id, onSelect, onResult }: TimelineProps) {
  const L = { ...timelineLabels, ...labels };
  const auto = useId();
  const base = id ?? auto;
  const order = useMemo(() => events.map((e) => e.id), [events]);
  const byId = useMemo(() => Object.fromEntries(events.map((e) => [e.id, e])), [events]);
  const [placedCount, setPlacedCount] = useState(0);
  const [tries, setTries] = useState<number[]>([]);
  const [hint, setHint] = useState<{ slot: number; kind: "earlier" | "later" } | null>(null);
  const [lastPlaced, setLastPlaced] = useState<string | null>(null);
  const placing = placedCount < place.length ? place[placedCount] : null;
  const hidden = new Set(place.slice(placedCount));
  const visible = order.filter((x) => !hidden.has(x));
  const [selected, setSelected] = useState<string>(() => (initialId && visible.includes(initialId) ? initialId : visible[0]));
  const sel = visible.includes(selected) ? selected : visible[0];
  const index = visible.indexOf(sel);
  const track = useRef<HTMLOListElement>(null);
  const scrubbing = useRef<{ id: number; x: number; y: number; active: boolean } | null>(null);
  const root = useRef<HTMLElement>(null);

  function choose(eventId: string, focus = false) {
    setSelected(eventId);
    onSelect?.(eventId);
    if (focus) requestAnimationFrame(() => track.current?.querySelector<HTMLElement>(`[data-ev="${CSS.escape(eventId)}"]`)?.focus());
  }

  function onTrackKey(event: KeyboardEvent<HTMLOListElement>) {
    const map: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = index;
    if (event.key in map) next = index + map[event.key];
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = visible.length - 1;
    else return;
    event.preventDefault();
    next = Math.max(0, Math.min(visible.length - 1, next));
    choose(visible[next], true);
  }

  // Fare ya da kalemle şerit boyunca sürükleyerek gezinme (dokunmada sayfa kayar; sürgü vardır).
  function scrubAt(event: ReactPointerEvent<HTMLOListElement>) {
    const el = track.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vertical = r.height > r.width * 1.2;
    const f = vertical ? (event.clientY - r.top) / r.height : (event.clientX - r.left) / r.width;
    const i = nearestIndex(Math.max(0, Math.min(1, f)), visible.length);
    if (visible[i] !== sel) choose(visible[i]);
  }

  function pickSlot(slot: number) {
    if (!placing) return;
    const kind = placementHint(order, visible, placing, slot);
    const n = (tries[placedCount] ?? 0) + 1;
    const nextTries = tries.slice();
    nextTries[placedCount] = n;
    setTries(nextTries);
    if (kind === "correct") {
      setHint(null);
      setLastPlaced(placing);
      setPlacedCount(placedCount + 1);
      setSelected(placing);
      onResult?.({ eventId: placing, firstTryCorrect: n === 1, attempts: n });
      const placedId = placing;
      requestAnimationFrame(() =>
        (
          root.current?.querySelector<HTMLElement>(".ix-tl-slot") ??
          root.current?.querySelector<HTMLElement>(`[data-ev="${CSS.escape(placedId)}"]`)
        )?.focus(),
      );
    } else setHint({ slot, kind });
  }

  const current = byId[sel];
  const quiz = placing !== null;
  return (
    <section ref={root} className={`ix ix-tl${quiz ? " is-placing" : ""}`} aria-labelledby={`${base}-t`}>
      <p className="ix-kicker">{quiz ? L.placeKicker : L.kicker}</p>
      <h3 id={`${base}-t`} className="ix-prompt ix-tl-title">
        {title}
      </h3>

      {quiz ? (
        <>
          <div className="ix-tl-card ix-reveal" key={placing}>
            <MapPin size={18} aria-hidden="true" />
            <div>
              <p className="ix-prompt">{L.placePrompt.replace("{title}", byId[placing].title)}</p>
              <p className="ix-help">{L.placeProgress.replace("{k}", String(placedCount)).replace("{n}", String(place.length))}</p>
            </div>
          </div>
          <ol className="ix-tl-place" aria-label={L.listLabel}>
            {visible.map((evId, j) => (
              <PlaceRow key={evId}>
                <SlotButton
                  slot={j}
                  hint={hint}
                  label={
                    j === 0
                      ? L.slotFirst.replace("{after}", byId[evId].title)
                      : L.slotBetween.replace("{before}", byId[visible[j - 1]].title).replace("{after}", byId[evId].title)
                  }
                  short={L.slotShort}
                  onPick={pickSlot}
                />
                <div className={`ix-tl-row${lastPlaced === evId ? " ix-pop" : ""}`}>
                  <span className="ix-tl-dot" aria-hidden="true" />
                  <span className="ix-tl-date">{byId[evId].date}</span>
                  <span className="ix-tl-name">{byId[evId].title}</span>
                </div>
              </PlaceRow>
            ))}
            <PlaceRow>
              <SlotButton
                slot={visible.length}
                hint={hint}
                label={L.slotLast.replace("{before}", byId[visible[visible.length - 1]]?.title ?? "")}
                short={L.slotShort}
                onPick={pickSlot}
              />
            </PlaceRow>
          </ol>
          {hint && <Feedback key={`${placedCount}-${tries[placedCount]}`} tone="partial" title={hint.kind === "earlier" ? L.earlier : L.later} />}
          {lastPlaced && !hint && <Feedback key={lastPlaced} tone="correct" title={L.placed} body={`${byId[lastPlaced].date}: ${byId[lastPlaced].title}`} />}
        </>
      ) : (
        <>
          <ol
            ref={track}
            className="ix-tl-track"
            aria-label={L.listLabel}
            onKeyDown={onTrackKey}
            onPointerDown={(e) => {
              if (e.pointerType === "touch" || e.button !== 0) return;
              scrubbing.current = { id: e.pointerId, x: e.clientX, y: e.clientY, active: false };
            }}
            onPointerMove={(e) => {
              const sc = scrubbing.current;
              if (!sc || sc.id !== e.pointerId) return;
              if (!sc.active && Math.hypot(e.clientX - sc.x, e.clientY - sc.y) > 4) {
                sc.active = true;
                e.currentTarget.setPointerCapture(e.pointerId);
              }
              if (sc.active) scrubAt(e);
            }}
            onPointerUp={() => (scrubbing.current = null)}
            onPointerCancel={() => (scrubbing.current = null)}
          >
            {visible.map((evId, i) => {
              const ev = byId[evId];
              const on = evId === sel;
              return (
                <li key={evId} className={`ix-tl-ev${on ? " is-on" : ""}${i < index ? " is-past" : ""}${lastPlaced === evId ? " ix-pop" : ""}`}>
                  <button
                    type="button"
                    data-ev={evId}
                    tabIndex={on ? 0 : -1}
                    aria-pressed={on}
                    onClick={() => choose(evId)}
                  >
                    <span className="ix-tl-dot" aria-hidden="true" />
                    <span className="ix-tl-date">{ev.date}</span>
                    <span className="sr-only">: </span>
                    <span className="ix-tl-name">{ev.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="ix-tl-scrub">
            <Slider
              label={L.scrub}
              min={0}
              max={Math.max(0, visible.length - 1)}
              step={1}
              value={index}
              decimals={0}
              valueText={current ? `${current.date}: ${current.title}` : ""}
              onChange={(v) => choose(visible[v])}
            />
          </div>
          {current && (
            <div className="ix-tl-detail" aria-live="polite">
              <div className="ix-reveal" key={sel}>
                <p className="ix-tl-detail-date">{current.date}</p>
                <p className="ix-prompt">{current.title}</p>
                <p className="ix-tl-detail-text">{current.detail}</p>
              </div>
            </div>
          )}
          {place.length > 0 && (
            <>
              <Feedback tone="correct" title={L.allPlaced} />
              <div className="ix-actions">
                <button
                  type="button"
                  className="secondary"
                  onClick={() => {
                    setPlacedCount(0);
                    setTries([]);
                    setHint(null);
                    setLastPlaced(null);
                    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(".ix-tl-slot")?.focus());
                  }}
                >
                  <RotateCcw size={16} aria-hidden="true" />
                  {L.restart}
                </button>
              </div>
            </>
          )}
        </>
      )}
    </section>
  );
}

function PlaceRow({ children }: { children: ReactNode }) {
  return <li className="ix-tl-prow">{children}</li>;
}

function SlotButton({
  slot,
  hint,
  label,
  short,
  onPick,
}: {
  slot: number;
  hint: { slot: number; kind: string } | null;
  label: string;
  short: string;
  onPick: (slot: number) => void;
}) {
  const wrong = hint?.slot === slot;
  return (
    <button type="button" className={`ix-tl-slot${wrong ? " is-wrong ix-shake" : ""}`} onClick={() => onPick(slot)}>
      {short}
      <span className="sr-only">: {label}</span>
    </button>
  );
}
