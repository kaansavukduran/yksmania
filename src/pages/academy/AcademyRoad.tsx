import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type RefObject,
} from "react";
import { Check, ChevronDown, Flag, Lock, MapPin, Play } from "lucide-react";
import { Aion, type AionCue } from "../../components/Aion";
import type { AppState } from "../../domain/model";
import { academyEpisodeHref } from "../../learning/academyJourney";
import {
  academyRoad,
  finaleId,
  regionOfFinale,
  regionProgress,
  roadRegionOf,
  stopOffset,
  stopState,
  type RoadRegion,
  type StopState,
} from "../../learning/academyRoad";
import { animate, duration, easing } from "../../motion/motion";
import { roadMemory } from "./memory";
import "./road.css";

const stateLabels: Record<StopState, string> = {
  done: "Tamamlandı",
  current: "Sıradaki durak",
  started: "Devam ediyor",
  new: "Başlanmadı",
};

const stateIcons: Record<StopState, typeof Check> = {
  done: Check,
  current: MapPin,
  started: Play,
  new: Flag,
};

type Explorations = AppState["explorations"];

/** Bölgedeki yuvarlanan sekme durağı: şimdiki durak, yoksa ilk bitmemiş, yoksa ilk durak. */
function defaultActive(region: RoadRegion, explorations: Explorations, currentId?: string) {
  if (currentId && region.episodes.some(({ id }) => id === currentId)) return currentId;
  return (
    region.episodes.find(({ id }) => stopState(explorations, id, currentId) !== "done")?.id ??
    region.episodes[0]?.id
  );
}

function RoadRegionSection({
  region,
  explorations,
  currentId,
  open,
  onToggle,
  marker,
}: {
  region: RoadRegion;
  explorations: Explorations;
  currentId?: string;
  open: boolean;
  onToggle: (open: boolean) => void;
  marker?: { ref: RefObject<HTMLSpanElement | null>; cue?: AionCue };
}) {
  const progress = regionProgress(region, explorations);
  const finale = finaleId(region.id);
  const [active, setActive] = useState(() => defaultActive(region, explorations, currentId));
  const track = useRef<HTMLDivElement>(null);
  const [path, setPath] = useState<{ d: string; width: number; height: number }>();

  // Yol çizgisi durakların gerçek konumlarından çizilir; yazı büyüyüp
  // satırlar uzayınca da yeniden ölçülür. Kapalı bölge ölçülmez.
  useLayoutEffect(() => {
    const root = track.current;
    if (!open || !root) return;
    const measure = () => {
      const box = root.getBoundingClientRect();
      if (!box.width) return;
      const points = [...root.querySelectorAll<HTMLElement>(".road-node")].map((node) => {
        const rect = node.getBoundingClientRect();
        return [rect.left - box.left + rect.width / 2, rect.top - box.top + rect.height / 2] as const;
      });
      if (points.length < 2) return setPath(undefined);
      let d = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
      for (let i = 1; i < points.length; i++) {
        const [x0, y0] = points[i - 1];
        const [x1, y1] = points[i];
        const mid = ((y0 + y1) / 2).toFixed(1);
        d += ` C${x0.toFixed(1)} ${mid} ${x1.toFixed(1)} ${mid} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
      }
      setPath({ d, width: box.width, height: box.height });
    };
    measure();
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : undefined;
    observer?.observe(root);
    return () => observer?.disconnect();
  }, [open, explorations, currentId]);

  const stops = [...region.episodes.map(({ id }) => id), finale];

  function onKeyDown(event: KeyboardEvent<HTMLOListElement>) {
    const links = [...event.currentTarget.querySelectorAll<HTMLAnchorElement>("a[data-roving]")];
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (index < 0) return;
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? Math.min(links.length - 1, index + 1)
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? Math.max(0, index - 1)
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? links.length - 1
              : -1;
    if (next < 0) return;
    event.preventDefault();
    links[next].focus();
    links[next].scrollIntoView({ block: "nearest" });
  }

  const focusable = stops.includes(active ?? "") ? active : stops[0];
  const percent = Math.round((progress.done / progress.total) * 100);
  return (
    <li className="road-region" data-region={region.id} data-complete={progress.complete || undefined}>
      <details open={open} onToggle={(event) => onToggle(event.currentTarget.open)}>
        <summary>
          <span className="road-region-head">
            <span className="road-region-title">
              <ChevronDown className="road-chevron" size={18} aria-hidden="true" />
              {region.title}
            </span>
            <span className="road-region-place">
              {region.place} · Yanılgı: {region.rival}
            </span>
          </span>
          <span className="road-region-progress">
            <span className="road-meter" aria-hidden="true">
              <span style={{ inlineSize: `${percent}%` }} />
            </span>
            <span>
              {progress.done}/{progress.total}
              {progress.complete ? " · tamamlandı" : ""}
            </span>
          </span>
        </summary>
        <p className="road-stake">{region.stake}</p>
        <div className="road-track" ref={track}>
          {path && (
            <svg
              className="road-path"
              aria-hidden="true"
              width={path.width}
              height={path.height}
              viewBox={`0 0 ${path.width} ${path.height}`}
            >
              <path d={path.d} />
            </svg>
          )}
          <ol
            className="road-stops"
            aria-label={`${region.title} durakları`}
            onKeyDown={onKeyDown}
          >
            {region.episodes.map((episode, index) => {
              const state = stopState(explorations, episode.id, currentId);
              const Icon = stateIcons[state];
              return (
                <li
                  key={episode.id}
                  className="road-stop"
                  data-state={state}
                  data-episode={episode.id}
                  style={{ "--x": stopOffset(index) } as CSSProperties}
                >
                  <span className="road-node" aria-hidden="true">
                    <Icon size={state === "current" ? 20 : 16} strokeWidth={2.4} />
                  </span>
                  <span className="road-label">
                    <a
                      href={academyEpisodeHref(episode.id)}
                      data-roving=""
                      tabIndex={focusable === episode.id ? 0 : -1}
                      onFocus={() => setActive(episode.id)}
                    >
                      {episode.title}
                    </a>
                    <span className="road-state">{stateLabels[state]}</span>
                  </span>
                  {state === "current" && marker && (
                    <span className="road-marker" ref={marker.ref} inert aria-hidden="true">
                      <Aion size={52} cue={marker.cue} />
                    </span>
                  )}
                </li>
              );
            })}
            <li
              className="road-stop road-finale"
              data-episode={finale}
              data-state={progress.complete ? "finale" : "locked"}
              style={{ "--x": stopOffset(region.episodes.length) } as CSSProperties}
            >
              <span className="road-node" aria-hidden="true">
                {progress.complete ? <Flag size={18} strokeWidth={2.4} /> : <Lock size={16} strokeWidth={2.4} />}
              </span>
              <span className="road-label">
                {progress.complete ? (
                  <a
                    href={academyEpisodeHref(finale)}
                    data-roving=""
                    tabIndex={focusable === finale ? 0 : -1}
                    onFocus={() => setActive(finale)}
                  >
                    Bölge sınavı · {region.place}
                  </a>
                ) : (
                  <span className="road-finale-name">Bölge sınavı · {region.place}</span>
                )}
                <span className="road-state">
                  {progress.complete
                    ? "İsteğe bağlı hikâye alıştırması"
                    : `${progress.total - progress.done} durak bitince açılır`}
                </span>
              </span>
            </li>
          </ol>
        </div>
      </details>
    </li>
  );
}

/**
 * Yol görünümü: bölgeler açılır-kapanır bölümlerdir, duraklar yolculuk
 * sırasıyla kıvrımlı bir yolda durur. Her bölgede tek sekme durağı vardır;
 * oklar, Home ve End duraklar arasında gezdirir.
 */
export function AcademyRoad({
  explorations,
  currentId,
}: {
  explorations: Explorations;
  currentId?: string;
}) {
  const currentRegion = roadRegionOf(currentId)?.id;
  const completeNow = academyRoad
    .filter((region) => regionProgress(region, explorations).complete)
    .map(({ id }) => id);
  // Yeni biten bölgeler: önceki ziyaretle karşılaştırılır (yalnız oturum belleği).
  const [fresh] = useState(() => {
    const seen = roadMemory.doneRegions;
    return seen ? completeNow.filter((id) => !seen.has(id)) : [];
  });
  const [open, setOpen] = useState(() => {
    const result = new Set<string>();
    if (currentRegion) result.add(currentRegion);
    const last = (roadRegionOf(roadMemory.lastChapter) ?? regionOfFinale(roadMemory.lastChapter))?.id;
    if (last) result.add(last);
    for (const id of fresh) result.add(id);
    for (const [id, value] of roadMemory.open) {
      if (value) result.add(id);
      else if (id !== last && !fresh.includes(id)) result.delete(id);
    }
    return result;
  });
  const marker = useRef<HTMLSpanElement>(null);
  const [cue, setCue] = useState<AionCue>();
  const [news, setNews] = useState("");
  // Girişte okunur; StrictMode'un çift efekti de aynı değeri görür.
  const [entry] = useState(() => ({ from: roadMemory.markerAt, returning: !!roadMemory.lastChapter }));

  useEffect(() => {
    roadMemory.doneRegions = new Set(completeNow);
    if (fresh.length) {
      setCue({ action: "wave", token: Date.now() });
      const places = academyRoad.filter(({ id }) => fresh.includes(id)).map(({ place }) => place);
      setNews(`${places.join(", ")} toparlandı. Bölge sınavı açıldı; istersen yola devam.`);
    }
  }, []); // Yalnız yola girişte.

  // Açılışta sıradaki durağa kaydırılır (bölümden dönüşte o bölümün durağına
  // dönmeyi Academy yapar). Bölüm bitince Aion işareti önceki duraktan
  // yeni durağa yürür; animasyon bitince yerleşik konumdadır.
  useEffect(() => {
    const { from, returning } = entry;
    roadMemory.markerAt = currentId;
    const host = marker.current;
    if (!returning && currentId) {
      document
        .querySelector<HTMLElement>(`.academy-road [data-episode="${CSS.escape(currentId)}"]`)
        ?.scrollIntoView({ block: "center", behavior: "instant" });
    }
    if (!host || !from || from === currentId) return;
    const fromNode = document.querySelector<HTMLElement>(
      `.academy-road [data-episode="${CSS.escape(from)}"] .road-node`,
    );
    const toNode = host.closest(".road-stop")?.querySelector<HTMLElement>(".road-node");
    if (!fromNode || !toNode) return;
    const a = fromNode.getBoundingClientRect();
    const b = toNode.getBoundingClientRect();
    if (!a.width || !b.width) return;
    const dx = a.left + a.width / 2 - (b.left + b.width / 2);
    const dy = a.top + a.height / 2 - (b.top + b.height / 2);
    animate(host, [
      { translate: `${dx}px ${dy}px` },
      { translate: `${dx / 2}px ${dy / 2 - 10}px`, offset: 0.5 },
      { translate: "0 0" },
    ], { duration: duration.scene, easing: easing.inOut });
  }, []); // Yalnız yola girişte.

  return (
    <>
    <p role="status" className="road-news">
      {news}
    </p>
    <ol className="academy-road" aria-label="Hikâye yolu">
      {academyRoad.map((region) => (
        <RoadRegionSection
          key={region.id}
          region={region}
          explorations={explorations}
          currentId={currentId}
          open={open.has(region.id)}
          onToggle={(value) => {
            if (value === open.has(region.id)) return;
            roadMemory.open.set(region.id, value);
            setOpen((current) => {
              const next = new Set(current);
              if (value) next.add(region.id);
              else next.delete(region.id);
              return next;
            });
          }}
          marker={region.id === currentRegion ? { ref: marker, cue } : undefined}
        />
      ))}
    </ol>
    </>
  );
}
