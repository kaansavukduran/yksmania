import { ReaderFigure as SectionFigure } from "./sectionFigures/ReaderFigure";
import { typeset } from "../domain/typeset";
import { lessonTopic } from "../domain/studyPlan";
import { translate } from "../i18n";
import { GuideTable } from "./GuideTable";
import { geometryExpansion032Ids } from "../data/supplementalTopics032";
import { geometryCircle040Ids } from "./geometryCircle040";
import { lazy, Suspense, useId, useMemo, useRef, useState, useEffect, type ReactNode } from "react";
import { useExploration } from "./useExploration";
import "./guidedJourney.css";
import { ArrowLeft, ArrowRight, Info, PanelTopOpen, RotateCcw } from "lucide-react";
import { VisualLab } from "./VisualLab";
import { sectionFigureGuideIds } from "./sectionFigures/figureGuideIds";
import { placesIn } from "./geo/gazetteer";
const PlaceMap = lazy(() => import("./geo/PlaceMap"));
import type { LessonGuide, WorkedExample } from "./guides/types";
import { resolveGuideStep } from "./guides/position";
import { geometryFoundation031Ids } from "../data/supplementalTopics031";
import { recallChecksFor } from "./recallChecks";
import { RecallCheckCard, revealIn } from "./RecallCheckCard";
import { ReadingPrediction, RecallGroups } from "./RecallGroups";
import { animate, duration, easing } from "../motion/motion";
import { readGuideMode, writeGuideMode, type GuideMode } from "./player/mode";
import { workshopPages } from "./player/workshops";
import { authoredPrediction, buildScenes, ratingCounts, recallCards, weakCards } from "./player/adapters";
import { RecallDeck, RetrievalCard, RoundSummary } from "./player/Retrieval";
import { ExamplePlayer } from "./player/ExamplePlayer";
import { AuthoredSectionPrediction, FigurePrompt, SectionPrediction } from "./player/Prediction";
import { useAuthoredLesson } from "./authored";
import type { RecallRating } from "../ui/interactive";
import "./player/player.css";

const visualFirstLessonIds = new Set<string>([
  "tyt-mat-mutlak-deger-kaynak-038",
  "tyt-mat-uslu-sayilar-kaynak-039",
  "tyt-mat-dogrusal-denklemler-kaynak-036",
  "tyt-mat-basit-esitsizlikler-kaynak-037",
  "tyt-mat-ebob-ekok-kaynak-034",
  "tyt-mat-rasyonel-kaynak-035",
  "tyt-mat-faktoriyel-kaynak-033",
  "tyt-mat-asal-kaynak-032",
  ...geometryFoundation031Ids,
  ...geometryExpansion032Ids,
  "alan-donusumleri",
  "noktanin-analitigi",
  "dogrunun-analitigi",
  "donusum-oteleme-donme",
  "donusum-yansima-simetri",
  "cemberin-analitigi",
]);

/** Meta notlar: oynatıcıda tek bilgi düğmesinde, “tümünü gör”de eski yerlerinde. */
export const pageNumberNotice = "Sayfa numarası yalnız yerini gösterir; öğrenme veya tamamlanma puanı değildir.";
export const recallNotice = "Cevabı açmadan kendi cümlelerinle söyle. Puan veya ustalık kaydı oluşturmaz.";
export const ratingNotice = "Hatırlama kartlarındaki değerlendirmen yalnız bu oturumda kalır; puan, XP veya ustalık kaydı oluşturmaz.";

function moveToSection(id: string) {
  const heading = document.getElementById(id)?.querySelector("h2");
  heading?.focus({ preventScroll: true });
  heading?.scrollIntoView({ behavior: "instant", block: "start" });
}

/**
 * A turned page arrives from the direction of travel: from below for the next
 * page, from above for the previous one. Vertical on purpose, so a narrow
 * screen never gains horizontal overflow. Web Animations without fill: the
 * page ends in its normal static box.
 */
function animatePageTurn(id: string, direction: 1 | -1) {
  return animate(
    document.getElementById(id),
    [
      { opacity: 0, transform: `translateY(${direction * 12}px)` },
      { opacity: 1, transform: "none" },
    ],
    { duration: duration.base, easing: easing.out },
  );
}

function Example({ example, guideId }: { example: WorkedExample; guideId: string }) {
  const [count, setCount] = useState(0);
  const stepsRef = useRef<HTMLOListElement>(null);
  const shownCount = useRef(count);
  useEffect(() => {
    const before = shownCount.current;
    shownCount.current = count;
    if (count <= before) return;
    const items = stepsRef.current?.children;
    if (!items) return;
    // Only the newly revealed steps move; “Çözümün tamamını göster” lets
    // them arrive one after another.
    for (let i = before; i < count && i < items.length; i++)
      revealIn(items[i], Math.min(i - before, 6) * 45);
  }, [count]);
  return (
    <details className="worked-example">
      <summary>{typeset(example.title)}</summary>
      {example.scopeNote && <p className="muted small">{example.scopeNote}</p>}
      <p className="example-prompt">{typeset(example.prompt)}</p>
      <p>
        <strong>Nasıl başlayalım?</strong> {example.strategy}
      </p>
      <ol className="worked-steps" ref={stepsRef}>
        {example.steps.slice(0, count).map((step, i) => (
          <li key={i}>
            <strong>{step.label}</strong>
            {step.expression && (
              <p className="math-expression">{step.expression}</p>
            )}
            <p>{typeset(step.explanation)}</p>
            {step.figureTitle && (
              <Suspense fallback={null}>
                <SectionFigure guideId={guideId} title={step.figureTitle} />
              </Suspense>
            )}
          </li>
        ))}
      </ol>
      <div className="example-actions">
        {count < example.steps.length && (
          <button
            className="secondary"
            onClick={() => setCount((value) => value + 1)}
          >
            {count === 0 ? "İlk adımı göster" : "Sonraki adım"}
            <ArrowRight size={17} />
          </button>
        )}
        {count < example.steps.length && (
          <button
            className="text-button"
            onClick={() => setCount(example.steps.length)}
          >
            Çözümün tamamını göster
          </button>
        )}
        {count > 0 && (
          <button className="text-button" onClick={() => setCount(0)}>
            <RotateCcw size={16} />
            Baştan izle
          </button>
        )}
      </div>
      {count === example.steps.length && (
        <div className="worked-conclusion" aria-live="polite">
          <p>
            <strong>Sonuç:</strong> {typeset(example.answer)}
          </p>
          <p>
            <strong>Kontrol:</strong> {typeset(example.check)}
          </p>
          <p>
            <strong>Dikkat:</strong> {typeset(example.pitfall)}
          </p>
        </div>
      )}
    </details>
  );
}
function PageTurn({ next, title, onTurn }: { next: number; title: string; onTurn: (i: number) => void }) {
  return (
    <p className="page-turn">
      <button className="text-button" onClick={() => onTurn(next)}>
        Sonraki sayfa: {title} <ArrowRight size={16} aria-hidden="true" />
      </button>
    </p>
  );
}

function WorkshopComparison({ id, title }: { id: string; title: string }) {
  const [open, setOpen] = useState(false);
  return (
    <details className="workshop-compare" onToggle={e => setOpen(e.currentTarget.open)}>
      <summary>{translate("compareWorkshop")}</summary>
      {open && (
        <Suspense fallback={<p role="status">{translate("loading")}</p>}>
          <SectionFigure reference guideId={id} title={title} />
          <a className="workshop-jump" href={`#/cheatsheets?topic=${encodeURIComponent(lessonTopic[id])}`}>
            {translate("openFullSheet")} <ArrowRight size={17} aria-hidden="true" />
          </a>
        </Suspense>
      )}
    </details>
  );
}

export function GuidedReading({
  guide,
  recallSupplement,
  sectionActivity,
  mode: controlledMode,
  onModeChange,
  heading,
  tools,
  endSlot,
  onAtEndChange,
  workshop,
  notices = [],
}: {
  guide: LessonGuide;
  workshop?: string;
  recallSupplement?: ReactNode;
  sectionActivity?: { title: string; content: ReactNode };
  /** Okuma biçimini Theory tutar; verilmezse bileşen kendi durumunu kullanır. */
  mode?: GuideMode;
  onModeChange?: (mode: GuideMode) => void;
  /** Oynatıcının yapışkan çubuğundaki kısa ders adı. */
  heading?: string;
  /** Oynatıcıda çekmeceye taşınan araçlar (kum saati, hedefler). */
  tools?: ReactNode;
  /** Ders sonu: hatırlama turundan sonra gösterilen tek sonraki adım. */
  endSlot?: ReactNode;
  /** Son sahne açık mı (oynatıcı ders sonu ekini buna göre gösterir). */
  onAtEndChange?: (atEnd: boolean) => void;
  /** Oynatıcıdaki tek bilgi düğmesine eklenecek meta notlar. */
  notices?: readonly string[];
}) {
  const prefix = useId();
  const [journey, persistJourney] = useExploration(`guide:${guide.id}`, {
    step: 0,
    guided: false,
    sectionCount: 0,
  });
  const stages = guide.sections.length + 2;
  const workshops = workshopPages(guide);
  const comparison = (index: number) => {
    const page = workshops.find(item => item.index === index);
    return page && <WorkshopComparison key={page.title} id={guide.id} title={page.title} />;
  };
  const step = resolveGuideStep(
    guide.id,
    journey.step,
    journey.sectionCount,
    guide.sections.length,
  );
  // One reading mode: every section is a numbered page in one continuous
  // reader. The page bar follows scrolling, the buttons and arrow keys turn
  // pages, and the last turned page is reopened next time.
  // Geometry starts with the manipulable figure, so the first page explains
  // the shape the learner is looking at; other models follow the first page.
  const visualSection = visualFirstLessonIds.has(guide.id) ? 0 : 1;
  // A separately loaded section figure must not move the geometry controls.
  const labBeforeSectionFigure = geometryFoundation031Ids.some((id) => id === guide.id);
  // Reveal a following lab with its section figure so a late figure cannot move a live tap target.
  const visualLab = !geometryCircle040Ids.includes(guide.id) && <VisualLab id={guide.id} />;
  const pageId = (i: number) =>
    i < guide.sections.length
      ? `${prefix}-${i}`
      : i === guide.sections.length
        ? `${prefix}-examples`
        : `${prefix}-recall`;
  // The page position belongs to one guide. Theory remounts this reader per
  // lesson; the id check also keeps a reused instance from carrying one
  // lesson's page number into another.
  // A shared workshop link is a temporary view. Only an explicit page
  // turn may replace the student's saved place in the lesson.
  const entry = workshops.find(item => item.title === workshop)?.index ?? step;
  const [position, setPosition] = useState({ id: guide.id, page: entry });
  const current = position.id === guide.id ? position.page : step;
  const setCurrent = (page: number) =>
    setPosition((cur) =>
      cur.id === guide.id && cur.page === page ? cur : { id: guide.id, page },
    );
  const [ownMode, setModeState] = useState<GuideMode>(readGuideMode);
  const mode = controlledMode ?? ownMode;
  const paged = mode === "page";
  const checks = recallChecksFor(guide.id);
  const shown = (i: number) => !paged || current === i;
  function setMode(next: GuideMode) {
    setModeState(next);
    writeGuideMode(next);
    onModeChange?.(next);
    requestAnimationFrame(() => moveToSection(pageId(current)));
  }
  // Player state lives only in this session: ratings are not evidence.
  const cards = useMemo(() => recallCards(guide, checks), [guide, checks]);
  // Yazılmış etkileşimler yalnız sayfa sayfa oynatıcıda kullanılır; “Tümünü gör” değişmez.
  const authored = useAuthoredLesson(guide.id);
  const scenes = useMemo(() => buildScenes(guide, checks, authored), [guide, checks, authored]);
  const [ratings, setRatings] = useState<Record<string, RecallRating>>({});
  const rate = (key: string, rating: RecallRating) => setRatings((value) => ({ ...value, [key]: rating }));
  const [phase, setPhase] = useState<"deck" | "round" | "end">(guide.recall.length ? "deck" : "end");
  const [round, setRound] = useState<ReturnType<typeof weakCards>>([]);
  const [announcement, setAnnouncement] = useState("");
  const endBox = useRef<HTMLDivElement>(null);
  function finishRecall() {
    setPhase("end");
    requestAnimationFrame(() => endBox.current?.focus({ preventScroll: false }));
  }
  function finishDeck() {
    const weak = weakCards([...cards.mid, ...cards.end], ratings);
    if (!weak.length) return finishRecall();
    setRound(weak);
    setPhase("round");
  }
  const atEnd = current === stages - 1;
  useEffect(() => {
    onAtEndChange?.(atEnd);
  }, [atEnd, onAtEndChange]);
  // A page opened or turned stays aligned (even while lazy figures load)
  // until the learner scrolls, touches or clicks.
  const pinned = useRef<number | null>(entry > 0 ? entry : null);
  function setJourney(changes: Partial<typeof journey>) {
    persistJourney({
      ...changes,
      step: changes.step ?? step,
      sectionCount: guide.sections.length,
    });
  }
  function goTo(i: number) {
    if (i < 0 || i > stages - 1) return;
    const direction = i >= current ? 1 : -1;
    setJourney({ step: i });
    setCurrent(i);
    pinned.current = i;
    if (paged) setAnnouncement(`Sayfa ${i + 1} / ${stages}: ${pageTitle(i)}`);
    if (paged)
      requestAnimationFrame(() => {
        const id = pageId(i);
        moveToSection(id);
        if (i === current) return;
        // Align again once the page has settled, so the top of the new page
        // is in view even if a lazy figure resized the page mid-animation.
        void animatePageTurn(id, direction)?.finished.then(() => {
          if (pinned.current === i)
            document.getElementById(id)?.scrollIntoView({ block: "start" });
        }, () => undefined);
      });
    else moveToSection(pageId(i));
  }
  // Reopen the last turned page without moving keyboard focus, and keep the
  // pinned page aligned while content above it finishes loading.
  useEffect(() => {
    pinned.current = entry > 0 ? entry : null;
    const align = () => {
      if (pinned.current === null) return;
      document.getElementById(pageId(pinned.current))?.scrollIntoView({ block: "start" });
    };
    const frame = requestAnimationFrame(align);
    const release = () => {
      pinned.current = null;
    };
    const releaseKeys = (event: KeyboardEvent) => {
      if (["PageDown", "PageUp", "Home", "End", "ArrowDown", "ArrowUp", " "].includes(event.key)) release();
    };
    window.addEventListener("keydown", releaseKeys);
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(align);
    resize?.observe(document.body);
    for (const type of ["wheel", "touchstart", "pointerdown"] as const)
      window.addEventListener(type, release, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize?.disconnect();
      for (const type of ["wheel", "touchstart", "pointerdown"] as const)
        window.removeEventListener(type, release);
      window.removeEventListener("keydown", releaseKeys);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [guide.id]);
  // The page bar shows the page whose top is nearest the reading line.
  useEffect(() => {
    if (paged || typeof IntersectionObserver === "undefined") return;
    const ids = Array.from({ length: stages }, (_, i) => pageId(i));
    const observer = new IntersectionObserver(
      () => {
        if (pinned.current !== null) {
          setCurrent(pinned.current);
          return;
        }
        let best = 0;
        ids.forEach((id, i) => {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) best = i;
        });
        setCurrent(best);
      },
      { rootMargin: "0px 0px -60% 0px", threshold: [0, 1] },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefix, stages, paged]);
  // Arrow keys turn pages unless the learner is using a control.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      const pageKey = paged && (event.key === "PageDown" || event.key === "PageUp");
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && !pageKey) return;
      const el = event.target as HTMLElement | null;
      if (el?.closest("dialog, [role='dialog'], input, textarea, select, [contenteditable='true'], [role='slider'], [role='tablist'], [role='radiogroup'], [role='radio'], [role='listbox'], [role='menu'], [role='grid'], svg, .visual-lab, .ix")) return;
      const scroller = el?.closest("[role='region'][tabindex='0']");
      if (scroller && scroller.scrollWidth > scroller.clientWidth) return;
      const next = event.key === "ArrowRight" || event.key === "PageDown" ? current + 1 : current - 1;
      if (next < 0 || next > stages - 1) return;
      event.preventDefault();
      goTo(next);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  function jump(i: number) {
    goTo(i);
  }
  const pageTitle = (i: number) =>
    i < guide.sections.length
      ? typeset(guide.sections[i].title)
      : i === guide.sections.length
        ? "Birlikte çöz"
        : "Bakmadan hatırla";

  const workshopNav = workshops.length > 0 && (
    <details className="workshop-nav">
      <summary>{workshops.length === 1 ? "Atölye" : `Atölyeler (${workshops.length})`}</summary>
      {workshops.map(({ title, index }) => (
        <button key={title} type="button" className="text-button" aria-current={current === index ? "page" : undefined}
          onClick={(event) => {
            const list = event.currentTarget.closest("details");
            if (list) list.open = false;
            jump(index);
          }}>
          {typeset(title)}
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      ))}
    </details>
  );

  const modeSwitch = (
    <div className="segmented guide-modes" role="group" aria-label="Okuma biçimi">
      <button type="button" className={paged ? "active" : ""} aria-pressed={paged} onClick={() => setMode("page")}>
        Sayfa sayfa ({current + 1}/{stages})
      </button>
      <button type="button" className={!paged ? "active" : ""} aria-pressed={!paged} onClick={() => setMode("all")}>
        Tümünü gör
      </button>
    </div>
  );
  const contents = (
    <nav className="guide-contents" aria-label="Anlatım içeriği">
      <p className="small muted">
        Yaklaşık {guide.minutes} dk · Anlatım, etkileşim ve örneklerle çalışma
      </p>
      <details>
        <summary>İçindekiler</summary>
        <div>
          {guide.sections.map(
            (section, i) => (
              <button
                className="text-button"
                key={section.title}
                aria-current={i === (paged ? current : step) ? "page" : undefined}
                onClick={() => jump(i)}
              >
                {typeset(section.title)}
              </button>
            ),
          )}
          <button
            className="text-button"
            onClick={() => jump(guide.sections.length)}
          >
            Çözümlü örnekler
          </button>
          <button
            className="text-button"
            onClick={() => jump(guide.sections.length + 1)}
          >
            Bakmadan hatırla
          </button>
        </div>
      </details>
    </nav>
  );

  if (paged) {
    const counts = ratingCounts(ratings, [...cards.mid, ...cards.end].map((card) => card.key));
    return (
      <div className="guided-reader is-player">
        <div className="learning-journey player-modes" role="group" aria-label="Anlatım düzeni">
          {modeSwitch}
          <details className="player-drawer">
            <summary>
              <PanelTopOpen size={17} aria-hidden="true" />
              Araçlar ve içindekiler
            </summary>
            <div className="player-drawer-body">
              {tools}
              {contents}
              <details className="player-info">
                <summary>
                  <Info size={16} aria-hidden="true" />
                  Bu çalışma kayda nasıl geçer?
                </summary>
                <p className="small muted">{pageNumberNotice}</p>
                <p className="small muted">{recallNotice}</p>
                <p className="small muted">{ratingNotice}</p>
                {notices.map((notice) => (
                  <p className="small muted" key={notice}>{notice}</p>
                ))}
              </details>
            </div>
          </details>
          {workshopNav}
        </div>
        <div className="player-bar journey-sticky">
          <div
            className="guide-progress player-progress"
            role="progressbar"
            aria-label="Anlatımda konum"
            aria-valuemin={1}
            aria-valuemax={stages}
            aria-valuenow={current + 1}
            aria-valuetext={`Sayfa ${current + 1} / ${stages}`}
            data-dense={stages > 24 || undefined}
          >
            {scenes.map((scene) => (
              <span
                key={scene.index}
                className={scene.index < current ? "is-done" : scene.index === current ? "is-current" : undefined}
              />
            ))}
          </div>
          <nav className="journey-actions" aria-label="Anlatım sayfaları">
            <button
              className="secondary"
              aria-label="Önceki sayfa"
              disabled={current === 0}
              onClick={() => goTo(current - 1)}
            >
              <ArrowLeft size={17} aria-hidden="true" />
              <span className="journey-action-label">Önceki sayfa</span>
            </button>
            <span className="player-bar-title small">
              {heading && <span className="player-bar-topic">{heading}</span>}
              <span className="muted">{current + 1} / {stages}</span>
            </span>
            <button
              className="primary"
              aria-label="Sonraki sayfa"
              disabled={current === stages - 1}
              onClick={() => goTo(current + 1)}
            >
              <span className="journey-action-label">Sonraki sayfa</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </nav>
        </div>
        <p className="sr-only" aria-live="polite">{announcement}</p>
        {current === 0 && guide.quickReference && (
          <section className="guide-section player-scene">
            <h2>{typeset(guide.quickReference.title)}</h2>
            {guide.quickReference.prediction && <SectionPrediction prediction={guide.quickReference.prediction} />}
            {guide.quickReference.paragraphs.map((paragraph) => <p key={paragraph}>{typeset(paragraph)}</p>)}
            {guide.quickReference.table && (
              <GuideTable title={guide.quickReference.title} table={guide.quickReference.table} idPrefix={`${prefix}-quick-reference`} />
            )}
          </section>
        )}
        {current < guide.sections.length && (() => {
          const i = current;
          const section = guide.sections[i];
          return (
            <section className="guide-section player-scene" key={section.title} id={`${prefix}-${i}`}>
              <h2 tabIndex={-1}>{typeset(section.title)}</h2>
              {authoredPrediction(authored, section.title) ? (
                <AuthoredSectionPrediction
                  key={`${guide.id}-${i}`}
                  prediction={authoredPrediction(authored, section.title)!}
                />
              ) : section.prediction ? (
                <SectionPrediction prediction={section.prediction} />
              ) : (
                sectionFigureGuideIds.has(guide.id) && !workshops.some(page => page.index === i) && (
                  <FigurePrompt guideId={guide.id} title={section.figureTitle ?? section.title} />
                )
              )}
              {section.paragraphs.length > 0 && <p>{typeset(section.paragraphs[0])}</p>}
              {section.paragraphs.length > 1 && (
                <div className="player-detail">
                  {section.paragraphs.slice(1).map((paragraph, j) => (
                    <p key={j}>{typeset(paragraph)}</p>
                  ))}
                </div>
              )}
              {section.table && (
                <GuideTable title={section.title} table={section.table} idPrefix={`${prefix}-table-${i}`} />
              )}
              {i === visualSection && labBeforeSectionFigure && visualLab}
              <Suspense fallback={null}>
                {sectionFigureGuideIds.has(guide.id) && (
                  <SectionFigure guideId={guide.id} title={section.figureTitle ?? section.title} />
                )}
                <SectionPlaces text={[section.title, ...section.paragraphs].join(" ")} />
                {sectionActivity?.title === section.title && sectionActivity.content}
                {i === visualSection && !labBeforeSectionFigure && visualLab}
              </Suspense>
              {comparison(i)}
              {checks.map((check, order) =>
                check.after === i ? (
                  <RetrievalCard key={cards.mid[order].key} card={cards.mid[order]} onRate={rate} />
                ) : null,
              )}
              <PageTurn next={i + 1} title={pageTitle(i + 1)} onTurn={goTo} />
            </section>
          );
        })()}
        {current === guide.sections.length && (
          <section className="guide-examples player-scene" id={`${prefix}-examples`}>
            <h2 tabIndex={-1}>Çözümlü örnekler</h2>
            <ExamplePlayer guide={guide} authored={authored} />
            <PageTurn next={guide.sections.length + 1} title={pageTitle(guide.sections.length + 1)} onTurn={goTo} />
          </section>
        )}
        {current === guide.sections.length + 1 && (
          <section className="guide-recall player-scene" id={`${prefix}-recall`}>
            <h2 tabIndex={-1}>Anlatmadan önce hatırla</h2>
            {phase === "deck" && (
              <>
                <p className="small muted">
                  Önce kendin hatırla, sonra kartı çevir ve ne kadar bildiğini işaretle.
                </p>
                <RecallDeck cards={cards.end} label="Ders sonu" onRate={rate} onDone={finishDeck} />
              </>
            )}
            {phase === "round" && (
              <>
                <h3>Bakmadan hatırla: bir tur daha</h3>
                <p className="small muted">
                  Emin olmadığın ya da bilemediğin {round.length} kart bir kez daha soruluyor.
                </p>
                <RecallDeck key="round" cards={round} label="Bakmadan hatırla" onRate={rate} onDone={finishRecall} />
              </>
            )}
            {phase !== "end" && (
              <p>
                <button type="button" className="text-button" onClick={finishRecall}>
                  Kartları atla, dersi bitir
                </button>
              </p>
            )}
            {recallSupplement}
            {phase === "end" && (
              <div className="player-end" ref={endBox} tabIndex={-1}>
                <RoundSummary {...counts} />
                {endSlot}
              </div>
            )}
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="guided-reader">
      <div
        className="learning-journey"
        role="group"
        aria-label="Anlatım düzeni"
      >
        {modeSwitch}
        <p className="small muted">
          Sayfa {current + 1} / {stages} · {pageTitle(current)}
        </p>
        <p className="small muted">
          Sayfa numarası yalnız yerini gösterir; öğrenme veya tamamlanma puanı
          değildir.
        </p>
      </div>
      <nav className="journey-actions journey-sticky" aria-label="Anlatım sayfaları">
        <div
          className="guide-progress"
          role="progressbar"
          aria-label="Anlatımda konum"
          aria-valuemin={1}
          aria-valuemax={stages}
          aria-valuenow={current + 1}
          aria-valuetext={`Sayfa ${current + 1} / ${stages}`}
        >
          <span style={{ width: `${((current + 1) / stages) * 100}%` }} />
        </div>
        <button
          className="secondary"
          aria-label="Önceki sayfa"
          disabled={current === 0}
          onClick={() => goTo(current - 1)}
        >
          <ArrowLeft size={17} aria-hidden="true" />
          <span className="journey-action-label">Önceki sayfa</span>
        </button>
        <span className="small muted">{current + 1} / {stages}</span>
        <button
          className="primary"
          aria-label="Sonraki sayfa"
          disabled={current === stages - 1}
          onClick={() => goTo(current + 1)}
        >
          <span className="journey-action-label">Sonraki sayfa</span>
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </nav>
      {workshopNav}
      {contents}
      {shown(0) && guide.quickReference && (
        <section className="guide-section">
          <h2>{typeset(guide.quickReference.title)}</h2>
          {guide.quickReference.prediction && <ReadingPrediction {...guide.quickReference.prediction} />}
          {guide.quickReference.paragraphs.map((paragraph) => <p key={paragraph}>{typeset(paragraph)}</p>)}
          {guide.quickReference.table && (
            <GuideTable title={guide.quickReference.title} table={guide.quickReference.table} idPrefix={`${prefix}-quick-reference`} />
          )}
        </section>
      )}
      {guide.sections.map(
        (section, i) =>
          shown(i) && (
            <section
              className="guide-section"
              key={section.title}
              id={`${prefix}-${i}`}
            >
              <p className="page-label small muted">
                Sayfa {i + 1} / {stages}
              </p>
              <h2 tabIndex={-1}>{typeset(section.title)}</h2>
              {section.paragraphs.map((paragraph, j) => (
                <p key={j}>{typeset(paragraph)}</p>
              ))}
              {section.table && (
                <GuideTable title={section.title} table={section.table} idPrefix={`${prefix}-table-${i}`} />
              )}
              {i === visualSection && labBeforeSectionFigure && visualLab}
              <Suspense fallback={null}>
                {sectionFigureGuideIds.has(guide.id) && (
                  <SectionFigure guideId={guide.id} title={section.figureTitle ?? section.title} />
                )}
                <SectionPlaces text={[section.title, ...section.paragraphs].join(" ")} />
                {sectionActivity?.title === section.title && sectionActivity.content}
                {i === visualSection && !labBeforeSectionFigure && visualLab}
              </Suspense>
              {comparison(i)}
              {checks
                .filter((check) => check.after === i)
                .map((check) => (
                  <RecallCheckCard key={`${guide.id}-${i}-${check.prompt}`} check={check} />
                ))}
              {/* “Tümünü gör” shows every page at once: no page-turn links. */}
              {paged && <PageTurn next={i + 1} title={pageTitle(i + 1)} onTurn={goTo} />}
            </section>
          ),
      )}
      {shown(guide.sections.length) && (
        <section className="guide-examples" id={`${prefix}-examples`}>
          <h2 tabIndex={-1}>Çözümlü örnekler</h2>
          <p className="small muted">
            Önce kendin düşün; gerekçeleri adım adım aç ve sonucu kontrol et.
            Bunlar özgün öğretim örnekleridir.
          </p>
          {guide.examples.map((example) => (
            <Example key={example.title} example={example} guideId={guide.id} />
          ))}
          {paged && (
            <PageTurn
              next={guide.sections.length + 1}
              title={pageTitle(guide.sections.length + 1)}
              onTurn={goTo}
            />
          )}
        </section>
      )}
      {shown(guide.sections.length + 1) && (
        <section className="guide-recall" id={`${prefix}-recall`}>
          <h2 tabIndex={-1}>Anlatmadan önce hatırla</h2>
          <p className="small muted">
            Cevabı açmadan kendi cümlelerinle söyle. Puan veya ustalık kaydı
            oluşturmaz.
          </p>
          <RecallGroups items={guide.recall} renderItem={(item) => (
            <details
              key={item.prompt}
              onToggle={(event) => {
                if (event.currentTarget.open)
                  revealIn(event.currentTarget.querySelector(":scope > p"));
              }}
            >
              <summary>{typeset(item.prompt)}</summary>
              <p>{typeset(item.answer)}</p>
            </details>
          )} />
          {recallSupplement}
        </section>
      )}
    </div>
  );
}

/** World + regional map for places named on this page (lazy, offline). */
function SectionPlaces({ text }: { text: string }) {
  const found = useMemo(() => placesIn(text), [text]);
  if (!found.length) return null;
  return (
    <Suspense fallback={null}>
      <PlaceMap places={found} />
    </Suspense>
  );
}
