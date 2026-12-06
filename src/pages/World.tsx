import { useEffect, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { subjects } from "../domain/content";
import { useApp } from "../store";
import { completionDates, studyTopics } from "../domain/studyPlan";
import { contentCounts } from "../domain/counts";
import { masteryMap, topicAnswers, weakestTopics, type TopicAnswer } from "../domain/mastery";
import { StudyTree } from "../components/StudyTree";
import { TrophyShowcase } from "../components/Trophies";
import { MasteryMap } from "../components/MasteryMap";
import {
  NODE_VISUALS,
  VISUAL_LABEL,
  evidenceShare,
  gainedSince,
  layoutMasteryMap,
  nodeVisual,
  reasonText,
  signatures,
  type EvidenceShare,
} from "../components/masteryMapModel";

/*
 * Dünyam (F6). Her renk, yüzde ve manzara yalnız kanıta dayalı ustalıktan
 * (bağımsız ve üstü) gelir; elle işaret kendi dürüst kategorisinde görünür.
 * "Yeni kazanılan" yalnız bu oturumun belleğinde tutulur, kayda yazılmaz.
 */
let lastSeen: Map<string, number> | null = null;
const continents = layoutMasteryMap();
const subjectName = new Map(subjects.map((s) => [s.id, `${s.exam} ${s.name.tr}`]));
const percent = (n: number) => new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 }).format(n * 100);

function StageBar({ share, label }: { share: EvidenceShare; label?: string }) {
  const parts = (["transfer", "delayed", "independent", "explained", "manual"] as const)
    .map((v) => ({ v, pct: share.total ? (100 * share.counts[v]) / share.total : 0 }))
    .filter((p) => p.pct > 0);
  return (
    <div
      className="subject-stage-bar"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {parts.map((p) => (
        <span key={p.v} data-stage={p.v} style={{ width: `${p.pct}%` }} />
      ))}
    </div>
  );
}

export function World({ navigate }: { navigate: (r: string) => void }) {
  const { state, t, today } = useApp();
  const map = useMemo(() => masteryMap(state, today), [state, today]);
  const answersByTopic = useMemo(() => {
    const out = new Map<string, TopicAnswer[]>();
    for (const a of topicAnswers(state)) out.set(a.topicId, [...(out.get(a.topicId) ?? []), a]);
    return out;
  }, [state.sessions, state.examSessions]);
  const overall = useMemo(() => evidenceShare(map.values()), [map]);
  const weakest = useMemo(() => weakestTopics(state, today, 5, map), [state, today, map]);
  const bySubject = useMemo(
    () =>
      continents.flatMap((c) =>
        c.regions.map((r) => ({ region: r, share: evidenceShare(r.nodes.map((n) => map.get(n.topicId)!)) })),
      ),
    [map],
  );
  // Session memory: what changed since the previous visit in this session.
  const [fresh] = useState(() => new Set(gainedSince(lastSeen, map)));
  useEffect(() => {
    lastSeen = signatures(map);
  }, [map]);
  const sessionQuestions = useMemo(
    () => completionDates({ ...state, topicProgress: {} }, "questions"),
    [state.sessions],
  );
  const manualQuestions = useMemo(
    () =>
      new Set(
        Object.entries(state.topicProgress)
          .filter(([id, v]) => v.questions && !sessionQuestions.has(id))
          .map(([id]) => id),
      ),
    [state.topicProgress, sessionQuestions],
  );
  const [focusRequest, setFocusRequest] = useState<{ topicId: string; seq: number } | null>(null);
  const focusTopic = (topicId: string) => setFocusRequest((r) => ({ topicId, seq: (r?.seq ?? 0) + 1 }));
  const empty = overall.counts.none === overall.total;
  const firstStep = studyTopics.find((topic) => nodeVisual(map.get(topic.id)) === "none");
  const gamification = state.settings.gamification;
  const freshTitles = [...fresh].map((id) => map.get(id)?.title).filter(Boolean);
  return (
    <>
      <header className="page-heading">
        <h1>{t("world")}</h1>
      </header>
      {!gamification && <p className="muted">{t("worldOff")}</p>}
      <section className="panel world-summary" aria-labelledby="world-summary-title">
        <div className="world-summary-visual">
          {gamification && (
            <div
              className="study-landscape"
              aria-hidden="true"
              style={{
                filter: `grayscale(${1 - overall.share})`,
                opacity: 0.25 + overall.share * 0.65,
              }}
            />
          )}
          <p className="world-summary-score">
            <strong>%{percent(overall.share)}</strong>
            {overall.mastered}/{overall.total} konu kanıtla bağımsız ya da üstü
          </p>
        </div>
        <div className="world-summary-details">
          <h2 id="world-summary-title">Ustalık özeti</h2>
          <StageBar
            share={overall}
            label={`Genel ustalık ilerlemesi yüzde ${percent(overall.share)}; ${overall.mastered}/${overall.total} konu kanıtla bağımsız ya da üstü; ${overall.manual} konu yalnız işaretli`}
          />
          <ul className="world-counts">
            {NODE_VISUALS.map((v) => (
              <li key={v}>
                <span className="mm-node mm-sample" data-stage={v} aria-hidden="true">
                  <span className="mm-tile" />
                </span>
                {VISUAL_LABEL[v]}: {overall.counts[v]}
              </li>
            ))}
            <li>
              <span className="mm-node mm-sample" data-stage="independent" data-fading="" aria-hidden="true">
                <span className="mm-tile" />
              </span>
              Tekrar zamanı geldi: {overall.fading}
            </li>
          </ul>
          <p className="small muted">
            Renk, manzara ve yüzde yalnız kayıtlı kanıttan gelir: bir konunun en az 5 soruluk oturumunda %80
            yardımsız doğru. Elle "Konuyu çalıştım" işareti içi boş kare olarak görünür; yüzdeye girmez.
          </p>
          {fresh.size > 0 && (
            <p className="world-fresh" role="status">
              Son ziyaretinden beri yeni kazanılan: {fresh.size} konu
              {freshTitles.length ? ` (${freshTitles.slice(0, 3).join(", ")}${freshTitles.length > 3 ? " ve diğerleri" : ""})` : ""}
            </p>
          )}
          {empty && firstStep && (
            <div className="world-first-step">
              <p>
                <strong>Haritan keşfedilmeyi bekliyor.</strong> {overall.total} konunun hepsi henüz keşfedilmemiş.
                İlk konunu aç ve ilk soruları yardımsız çöz; her kanıt bir kareyi doldurur.
              </p>
              <button
                type="button"
                className="primary"
                onClick={() => navigate(`/topic?id=${firstStep.id}&mode=theory`)}
              >
                İlk konuyu aç: {firstStep.title}
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </section>
      <section className="panel world-focus" aria-labelledby="world-focus-title">
        <h2 id="world-focus-title">
          {weakest.length ? `Şimdi en çok işe yarayacak ${weakest.length} konu` : "Şimdi en çok işe yarayacak konular"}
        </h2>
        {weakest.length ? (
          <ol className="world-focus-list">
            {weakest.map((w) => (
              <li key={w.topicId}>
                <button type="button" onClick={() => focusTopic(w.topicId)}>
                  <span
                    className="mm-node mm-sample"
                    data-stage={nodeVisual(w)}
                    data-fading={w.fading ? "" : undefined}
                    aria-hidden="true"
                  >
                    <span className="mm-tile" />
                  </span>
                  <span>
                    <strong>{w.title}</strong>
                    <small>
                      {subjectName.get(w.subjectId)} · {VISUAL_LABEL[nodeVisual(w)]} ·{" "}
                      {w.reasons.map((r) => reasonText(r, w)).join("; ")}
                    </small>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <p className="small muted">
            Uygulamada ilk soruları çözdüğünde burada sıralanır: emin olup yanlış yaptığın, tekrarı geçen ve henüz
            yardımsız çözemediğin konular önce gelir.
          </p>
        )}
      </section>
      <MasteryMap
        continents={continents}
        map={map}
        answersByTopic={answersByTopic}
        focusRequest={focusRequest}
        fresh={fresh}
        celebrate={gamification}
        navigate={navigate}
      />
      <section className="panel world-subjects" aria-labelledby="world-subjects-title">
        <h2 id="world-subjects-title">Ders ders ustalık</h2>
        <table className="subject-progress-table">
          <caption className="sr-only">Ders başına kanıta dayalı ustalık basamakları</caption>
          <thead>
            <tr>
              <th>Ders</th>
              <th>Basamaklar</th>
            </tr>
          </thead>
          <tbody>
            {bySubject.map(({ region, share }) => (
              <tr key={region.subjectId}>
                <th scope="row">
                  <span className="subject-color" style={{ background: region.color }} />
                  {region.exam} {region.name}
                </th>
                <td>
                  {share.mastered}/{share.total} bağımsız ya da üstü
                  {share.counts.explained ? ` · ${share.counts.explained} anlatıldı` : ""}
                  {share.manual ? ` · ${share.manual} işaretli` : ""}
                  <StageBar share={share} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <TrophyShowcase />
      <p className="small muted world-note">
        Aşağıdaki ağaçlar haritanın liste karşılığıdır: her konu, ustalık basamağı ve anlatım ya da soru bağlantısıyla.
        Yüzdeler {contentCounts.studyTopics} çalışma başlığına göredir: çalışma kitabı sırasındaki{" "}
        {contentCounts.workbookTopics} başlık ve sonradan eklenen{" "}
        {contentCounts.studyTopics - contentCounts.workbookTopics} başlık.
      </p>
      <div className="study-trees">
        <StudyTree
          exam="TYT"
          mastery={map}
          questions={sessionQuestions}
          manualQuestions={manualQuestions}
          navigate={navigate}
        />
        <StudyTree
          exam="AYT"
          mastery={map}
          questions={sessionQuestions}
          manualQuestions={manualQuestions}
          navigate={navigate}
        />
      </div>
    </>
  );
}
