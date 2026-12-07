import { memo, useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, X } from "lucide-react";
import { useApp } from "../store";
import type { TopicAnswer, TopicMastery } from "../domain/mastery";
import { completionDate, topicLessons } from "../domain/studyPlan";
import { addDays } from "../domain/scheduler";
import { reviewStages } from "../domain/model";
import { animate, duration, easing } from "../motion/motion";
import { SubjectIcon } from "./SubjectIcon";
import {
  NODE_VISUALS,
  VISUAL_HINT,
  VISUAL_LABEL,
  dayLabel,
  evidenceShare,
  moveIndex,
  nextStepText,
  nodeAriaLabel,
  nodeVisual,
  regionSummary,
  sittingEvidence,
  sittingText,
  type Exam,
  type MapContinent,
  type MapNode,
  type MapRegion,
} from "./masteryMapModel";
import "./masteryMap.css";

/*
 * F6 · Ustalık haritası. Çalışma konuları, sınav başına bir kıta, ders başına bir
 * bölge. Düğüm durumu yalnız masteryMap() çıktısından gelir ve şekil (dolu
 * yükseklik, çizgi türü) ile renk birlikte taşır. Klavye: Sekme bölgeler
 * arasında, ok tuşları bölge içinde gezer (her bölgede tek sekme durağı).
 * Ayrıntı paneli dokunma, tıklama ya da Enter ile açılır; üzerine gelmek gerekmez.
 */

export const nodeDomId = (topicId: string) => `mm-node-${topicId}`;
const panelId = (subjectId: string) => `mm-detail-${subjectId}`;

const Node = memo(function Node({
  node,
  m,
  selected,
  tabbable,
  fresh,
  subjectId,
  onPick,
}: {
  node: MapNode;
  m: TopicMastery | undefined;
  selected: boolean;
  tabbable: boolean;
  fresh: boolean;
  subjectId: string;
  onPick: (topicId: string) => void;
}) {
  return (
    <button
      id={nodeDomId(node.topicId)}
      type="button"
      className="mm-node"
      data-index={node.index}
      data-stage={nodeVisual(m)}
      data-fading={m?.fading ? "" : undefined}
      data-fresh={fresh ? "" : undefined}
      style={{ gridRow: node.row + 1, gridColumn: node.col + 1 }}
      tabIndex={tabbable ? 0 : -1}
      aria-label={nodeAriaLabel(m, node.title, node.order, fresh)}
      aria-expanded={selected}
      aria-controls={selected ? panelId(subjectId) : undefined}
      onClick={() => onPick(node.topicId)}
    >
      <span className="mm-tile" aria-hidden="true" />
    </button>
  );
});

function theoryReviewDue(
  state: ReturnType<typeof useApp>["state"],
  topicId: string,
  today: string,
): number | undefined {
  const anchor = completionDate(state, topicId, "theory");
  if (!anchor) return undefined;
  return reviewStages.find(
    (stage) =>
      addDays(anchor, stage - 1) < today &&
      !state.theoryReviewCompletions.some((r) => r.topicId === topicId && r.anchorDate === anchor && r.stage === stage),
  );
}

function Detail({
  node,
  m,
  answers,
  subjectId,
  navigate,
  onClose,
}: {
  node: MapNode;
  m: TopicMastery | undefined;
  answers: readonly TopicAnswer[];
  subjectId: string;
  navigate: (route: string) => void;
  onClose: () => void;
}) {
  const { state, today } = useApp();
  const ref = useRef<HTMLElement>(null);
  const v = nodeVisual(m);
  useEffect(() => {
    animate(ref.current, [
      { opacity: 0, transform: "translateY(-0.4rem)" },
      { opacity: 1, transform: "none" },
    ], { duration: duration.fast, easing: easing.out });
  }, [node.topicId]);
  const lessons = topicLessons(node.topicId);
  const hasQuestions = lessons.some((l) => l.questions.length > 0);
  const sittings = sittingEvidence(answers).slice(0, 5);
  const manualDay = m?.manualOnly ? m.dates.explained : undefined;
  const reviewStage = m?.fading ? theoryReviewDue(state, node.topicId, today) : undefined;
  const action: { label: string; route: string } = m?.fading
    ? reviewStage
      ? { label: "Tekrarı başlat", route: `/topic?id=${node.topicId}&mode=theory&review=${reviewStage}` }
      : { label: "Tekrarı Bugün'de başlat", route: "/today" }
    : v !== "none" && hasQuestions
      ? { label: "Soruları başlat", route: `/topic?id=${node.topicId}&mode=questions` }
      : { label: "Konu anlatımını aç", route: `/topic?id=${node.topicId}&mode=theory` };
  const stageLines: [string, string][] = [];
  if (m)
    for (const [label, day] of [
      ["Anlatıldı", m.manualOnly ? undefined : m.dates.explained],
      ["Bağımsız", m.dates.independent],
      ["Kalıcı", m.dates.delayed],
      ["Transfer", m.dates.transfer],
    ] as [string, string | undefined][])
      if (day) stageLines.push([label, day]);
  return (
    <section
      ref={ref}
      className="mm-detail"
      id={panelId(subjectId)}
      aria-labelledby={`${panelId(subjectId)}-title`}
      data-stage={v}
    >
      <div className="mm-detail-head">
        <span className="mm-node mm-sample" data-stage={v} data-fading={m?.fading ? "" : undefined} aria-hidden="true">
          <span className="mm-tile" />
        </span>
        <h4 id={`${panelId(subjectId)}-title`}>
          {node.order}. {node.title}
        </h4>
        <button type="button" className="icon-button mm-close" aria-label="Ayrıntıyı kapat" onClick={onClose}>
          <X size={18} aria-hidden="true" />
        </button>
      </div>
      <p className="mm-detail-stage">
        <strong>{VISUAL_LABEL[v]}</strong>
        {" · "}
        {VISUAL_HINT[v]}
        {m?.fading && <span className="mm-fading-note"> Tekrar zamanı geldi.</span>}
      </p>
      <div className="mm-detail-body">
        <div>
          <p className="mm-detail-label">Kanıt</p>
          {stageLines.length || sittings.length || manualDay ? (
            <ul className="mm-evidence">
              {stageLines.map(([label, day]) => (
                <li key={label}>
                  {label}: {dayLabel(day)}
                </li>
              ))}
              {sittings.map((s) => (
                <li key={s.sitting}>{sittingText(s)}</li>
              ))}
              {manualDay && <li>{dayLabel(manualDay)}: elle işaretledin; kanıt sayılmaz.</li>}
            </ul>
          ) : (
            <p className="small muted">Bu konuda kayıtlı cevap ya da oturum yok.</p>
          )}
        </div>
        <div>
          <p className="mm-detail-label">Sonraki basamak</p>
          <p className="small">{nextStepText(m, hasQuestions)}</p>
        </div>
      </div>
      <button type="button" className="primary mm-action" onClick={() => navigate(action.route)}>
        {action.label}
        <ArrowRight size={18} aria-hidden="true" />
      </button>
    </section>
  );
}

const Region = memo(function Region({
  region,
  map,
  answersByTopic,
  selectedId,
  fresh,
  onSelect,
  navigate,
}: {
  region: MapRegion;
  map: ReadonlyMap<string, TopicMastery>;
  answersByTopic: ReadonlyMap<string, TopicAnswer[]>;
  selectedId: string | null;
  fresh: ReadonlySet<string>;
  onSelect: (topicId: string | null) => void;
  navigate: (route: string) => void;
}) {
  const field = useRef<HTMLDivElement>(null);
  const selectedIndex = selectedId ? region.nodes.findIndex((n) => n.topicId === selectedId) : -1;
  const [active, setActive] = useState(0);
  const current = selectedIndex >= 0 ? selectedIndex : active;
  const share = useMemo(
    () => evidenceShare(region.nodes.map((n) => map.get(n.topicId)!).filter(Boolean)),
    [region, map],
  );
  // Stable callback (selection read through a ref) so a tap re-renders only
  // the two nodes whose state changes, not the whole region.
  const selectedRef = useRef(selectedId);
  selectedRef.current = selectedId;
  const onPick = useCallback(
    (topicId: string) => {
      const index = region.nodes.findIndex((n) => n.topicId === topicId);
      setActive(index);
      onSelect(selectedRef.current === topicId ? null : topicId);
    },
    [region, onSelect],
  );
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (!target.classList.contains("mm-node")) return;
    const index = Number(target.dataset.index);
    if (e.key === "Escape" && selectedIndex >= 0) {
      e.preventDefault();
      onSelect(null);
      return;
    }
    const next = moveIndex(region, index, e.key);
    if (next === index && !["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    setActive(next);
    if (selectedIndex >= 0 && next !== index) onSelect(region.nodes[next].topicId);
    field.current?.querySelector<HTMLElement>(`[data-index="${next}"]`)?.focus();
  };
  const selectedNode = selectedIndex >= 0 ? region.nodes[selectedIndex] : undefined;
  const fills = (["transfer", "delayed", "independent", "explained", "manual"] as const).map((v) => ({
    v,
    pct: share.total ? (100 * share.counts[v]) / share.total : 0,
  }));
  return (
    <section
      className="mm-region"
      style={{ "--region": region.color } as React.CSSProperties}
      aria-labelledby={`mm-region-${region.subjectId}`}
    >
      <div className="mm-region-head">
        <h3 id={`mm-region-${region.subjectId}`}>
          <SubjectIcon id={region.subjectId} width={20} height={20} />
          {region.name}
        </h3>
        <span className="mm-region-count">
          {share.mastered}/{share.total}
        </span>
      </div>
      <div className="mm-stagebar" aria-hidden="true">
        {fills
          .filter((f) => f.pct > 0)
          .map((f) => (
            <span key={f.v} data-stage={f.v} style={{ width: `${f.pct}%` }} />
          ))}
      </div>
      <div
        ref={field}
        role="group"
        aria-label={regionSummary(`${region.exam} ${region.name}`, share)}
        aria-describedby="mm-keys"
        className="mm-field"
        style={{ gridTemplateColumns: `repeat(${region.cols}, minmax(0, 2.6rem))` }}
        onKeyDown={onKeyDown}
      >
        {region.nodes.map((node) => (
          <Node
            key={node.topicId}
            node={node}
            m={map.get(node.topicId)}
            selected={node.index === selectedIndex}
            tabbable={node.index === current}
            fresh={fresh.has(node.topicId)}
            subjectId={region.subjectId}
            onPick={onPick}
          />
        ))}
      </div>
      {selectedNode && (
        <Detail
          node={selectedNode}
          m={map.get(selectedNode.topicId)}
          answers={answersByTopic.get(selectedNode.topicId) ?? []}
          subjectId={region.subjectId}
          navigate={navigate}
          onClose={() => {
            onSelect(null);
            document.getElementById(nodeDomId(selectedNode.topicId))?.focus();
          }}
        />
      )}
    </section>
  );
});

export function MasteryMap({
  continents,
  map,
  answersByTopic,
  focusRequest,
  fresh,
  celebrate,
  navigate,
}: {
  celebrate: boolean;
  continents: MapContinent[];
  map: ReadonlyMap<string, TopicMastery>;
  answersByTopic: ReadonlyMap<string, TopicAnswer[]>;
  /** Haritanın dışından (ör. odak listesi) bir konuyu seçip odağa getirme isteği. */
  focusRequest: { topicId: string; seq: number } | null;
  fresh: ReadonlySet<string>;
  navigate: (route: string) => void;
}) {
  // Seçim ve kıta yalnız burada tutulur: bir kareye dokunmak sayfanın geri
  // kalanını (liste, kupalar, özet) yeniden çizmez.
  const [exam, onExam] = useState<Exam>("TYT");
  const [selectedId, setSelected] = useState<string | null>(null);
  const onSelect = useCallback((id: string | null) => setSelected(id), []);
  const pendingFocus = useRef<string | null>(null);
  useEffect(() => {
    if (!focusRequest) return;
    const region = continents.flatMap((c) => c.regions).find((r) => r.nodes.some((n) => n.topicId === focusRequest.topicId));
    if (!region) return;
    pendingFocus.current = focusRequest.topicId;
    onExam(region.exam);
    setSelected(focusRequest.topicId);
  }, [focusRequest, continents]);
  useEffect(() => {
    const id = pendingFocus.current;
    if (!id) return;
    pendingFocus.current = null;
    const node = document.getElementById(nodeDomId(id));
    node?.focus({ preventScroll: true });
    node?.scrollIntoView({ block: "center" });
  }, [selectedId, exam]);
  const continent = continents.find((c) => c.exam === exam)!;
  const tabs = useRef<HTMLDivElement>(null);
  const shares = useMemo(
    () =>
      Object.fromEntries(
        continents.map((c) => [c.exam, evidenceShare(c.regions.flatMap((r) => r.nodes.map((n) => map.get(n.topicId)!)))]),
      ) as Record<Exam, ReturnType<typeof evidenceShare>>,
    [continents, map],
  );
  const share = shares[exam];
  const selectedVisual = selectedId ? nodeVisual(map.get(selectedId)) : null;
  const freshHere = continent.regions.some((r) => r.nodes.some((n) => fresh.has(n.topicId)));
  // "Yeni kazanılan": son ziyaretten beri kanıtla yükselen kareler kısa,
  // sıralı bir nabızla belirir. Hareket kapalıysa animate() hiçbir şey yapmaz;
  // aynı bilgi çerçeve, açıklama ve ekran okuyucu etiketinde de vardır.
  useEffect(() => {
    if (!celebrate) return;
    continent.regions
      .flatMap((r) => r.nodes)
      .filter((n) => fresh.has(n.topicId))
      .slice(0, 24)
      .forEach((n, i) =>
        animate(
          document.getElementById(nodeDomId(n.topicId))?.firstElementChild,
          [
            { opacity: 0.2, transform: "translateY(0.3rem) scale(0.6)" },
            { opacity: 1, transform: "translateY(-0.15rem) scale(1.25)", offset: 0.6 },
            { opacity: 1, transform: "none" },
          ],
          { duration: duration.slow, delay: i * 45, easing: easing.out, fill: "backwards" },
        ),
      );
    // Kıta değişince yalnız görünen yeni kareler oynar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exam]);
  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const next: Exam = e.key === "Home" ? "TYT" : e.key === "End" ? "AYT" : exam === "TYT" ? "AYT" : "TYT";
    onExam(next);
    tabs.current?.querySelector<HTMLElement>(`[data-exam="${next}"]`)?.focus();
  };
  return (
    <section className="panel mastery-map" aria-labelledby="mastery-map-title">
      <div className="mm-head">
        <h2 id="mastery-map-title">Ustalık haritası</h2>
        <div className="mm-tabs" role="tablist" aria-label="Sınav" ref={tabs} onKeyDown={onTabKey}>
          {continents.map((c) => (
            <button
              key={c.exam}
              type="button"
              role="tab"
              id={`mm-tab-${c.exam}`}
              data-exam={c.exam}
              aria-selected={c.exam === exam}
              aria-controls="mm-continent"
              tabIndex={c.exam === exam ? 0 : -1}
              onClick={() => onExam(c.exam)}
            >
              {c.label}
              <span className="mm-tab-count">
                {shares[c.exam].mastered}/{c.total}
              </span>
            </button>
          ))}
        </div>
      </div>
      <p id="mm-keys" className="small muted">
        Her kare bir konu. Bir kareye dokun ya da Enter'a bas; ok tuşları bölge içinde, Sekme bölgeler arasında gezer.
      </p>
      <ul className="mm-legend" aria-label="Kare anlamları">
        {NODE_VISUALS.map((v) => (
          <li key={v} data-active={selectedVisual === v ? "" : undefined}>
            <span className="mm-node mm-sample" data-stage={v} aria-hidden="true">
              <span className="mm-tile" />
            </span>
            <span>
              <strong>{VISUAL_LABEL[v]}</strong> <span className="mm-legend-count">{share.counts[v]}</span>
              <small>{VISUAL_HINT[v]}</small>
            </span>
          </li>
        ))}
        <li data-active={selectedId && map.get(selectedId)?.fading ? "" : undefined}>
          <span className="mm-node mm-sample" data-stage="independent" data-fading="" aria-hidden="true">
            <span className="mm-tile" />
          </span>
          <span>
            <strong>Tekrar zamanı geldi</strong> <span className="mm-legend-count">{share.fading}</span>
            <small>Kesik çerçeve: vadesi geçen tekrar var.</small>
          </span>
        </li>
        {freshHere && (
          <li>
            <span className="mm-node mm-sample" data-stage="independent" data-fresh="" aria-hidden="true">
              <span className="mm-tile" />
            </span>
            <span>
              <strong>Yeni kazanılan</strong>
              <small>Son ziyaretinden beri yükselen konu.</small>
            </span>
          </li>
        )}
      </ul>
      <div className="mm-continent" id="mm-continent" role="tabpanel" aria-labelledby={`mm-tab-${exam}`}>
        {continent.regions.map((region) => (
          <Region
            key={region.subjectId}
            region={region}
            map={map}
            answersByTopic={answersByTopic}
            selectedId={selectedId && region.nodes.some((n) => n.topicId === selectedId) ? selectedId : null}
            fresh={fresh}
            onSelect={onSelect}
            navigate={navigate}
          />
        ))}
      </div>
    </section>
  );
}
