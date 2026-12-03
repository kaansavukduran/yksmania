import { useState, type CSSProperties } from "react";
import { osymRows } from "../learning/osym";
import { officialBooklets } from "../domain/pastExams";
import { studyTopicById } from "../domain/studyPlan";
import {
  bookletPlace,
  contextPercent,
  examOfSubject,
  formShares,
  processedYears,
  rowsForHeading,
  rowsWithoutTopic,
  subjectHeatmap,
  topicPatternSummary,
  unplacedGroups,
  type OsymExam,
  type OsymRow,
} from "../domain/osymPatterns";
import "./osymPatterns.css";

const FIRST = 4;
const sharedTytTopics = new Set(osymRows.flatMap((row) => row.sharedTytTopics ?? []));
const relatedAytTopics = new Set(osymRows.flatMap((row) => row.relatedAytTopics ?? []));
const span = (years: number[]) => (years.length > 1 ? `${years[0]}–${years[years.length - 1]}` : `${years[0]}`);
const DIFFICULTY = ["", "tek adım", "iki adım ya da yorum", "çok adımlı, ayırt edici"];

function PatternItem({ row, activeTopic, archive = false }: { row: OsymRow; activeTopic?: string; archive?: boolean }) {
  const booklet = officialBooklets.find(({ year, exam }) => year === row.y && exam === row.e);
  const reference = row.physicalPage ? `#page=${row.physicalPage}` : "";
  return (
    <li className="osym-pattern">
      <p className="osym-place small muted">
        {archive ? `${row.y} ${row.e} · ${row.q}. soru` : `${bookletPlace(row)} · ${row.form} · ${DIFFICULTY[row.difficulty]}`}
        {!archive && row.context ? " · gündelik yaşam bağlamı" : ""}
      </p>
      <p className="osym-pattern-title">{archive ? row.topicNote : row.pattern}</p>
      {!archive && <>
        <p><strong>Ölçtüğü beceri:</strong> {row.skill}</p>
        <p><strong>Tuzak:</strong> {row.trap}</p>
      </>}
      {row.scopeNote && <p className="small">{row.scopeNote}</p>}
      {booklet && (
        <a className="text-button" href={`${booklet.url}${reference}`} target="_blank" rel="noopener noreferrer">
          {archive
            ? row.physicalPage ? `ÖSYM · sayfa ${row.physicalPage}` : "ÖSYM kitapçığı"
            : row.physicalPage ? "ÖSYM’de soru sayfasını aç (internet)" : "ÖSYM kitapçığını aç (internet)"}
        </a>
      )}
      {row.sharedTytTopics?.map((id) => {
        if (id === activeTopic) return null;
        const topic = studyTopicById(id);
        return topic && (
          <a key={id} className="text-button" href={`#/topic?id=${encodeURIComponent(id)}`}>
            Ortak konuyu çalış · {topic.title}
          </a>
        );
      })}
      {row.relatedAytTopics?.map((id) => {
        if (id === activeTopic) return null;
        const topic = studyTopicById(id);
        return topic && <a key={id} className="text-button" href={`#/topic?id=${encodeURIComponent(id)}`}>
          İlgili konuyu çalış · {topic.title}
        </a>;
      })}
    </li>
  );
}

/**
 * "ÖSYM bu konuyu nasıl sordu?" for one detailed heading. Shows nothing until
 * a booklet of the heading's exam has been processed, so an empty archive is
 * never read as "this topic is not asked".
 */
export function OsymTopicPanel({
  topicId,
  subjectId,
  embedded = false,
}: {
  topicId: string;
  subjectId: string;
  /** Inside another card: no frame of its own. */
  embedded?: boolean;
}) {
  return (
    <>
      <TopicExamPatterns topicId={topicId} exam={examOfSubject(subjectId)} embedded={embedded} />
      {sharedTytTopics.has(topicId) && (
        <TopicExamPatterns topicId={topicId} exam="AYT" embedded={embedded} shared />
      )}
      {relatedAytTopics.has(topicId) && (
        <TopicExamPatterns topicId={topicId} exam="TYT" embedded={embedded} shared />
      )}
    </>
  );
}

function TopicExamPatterns({ topicId, exam, embedded, shared = false }: {
  topicId: string;
  exam: OsymExam;
  embedded: boolean;
  shared?: boolean;
}) {
  const [all, setAll] = useState(false);
  // Not every question could be tied to a detailed heading, so an empty list
  // proves nothing: say nothing rather than "never asked".
  const summary = topicPatternSummary(osymRows, topicId, exam);
  if (!summary) return null;
  const { matches: mine, years, cells } = summary;
  const shown = all ? mine : mine.slice(0, FIRST);
  const headingId = `osym-${exam}-${topicId}`;
  const title = shared
    ? exam === "AYT" ? "AYT’de bu ortak konu nasıl soruldu?" : "TYT’de bu konu daha önce nasıl soruldu?"
    : "ÖSYM bu konuyu nasıl sordu?";
  return (
    <section className={embedded ? "osym-panel osym-embedded" : "panel osym-panel"} aria-labelledby={headingId}>
      <h2 id={headingId}>{title}</h2>
      <p className="muted small">
        İşlenen {years.length} {exam} kitapçığında ({span(years)}) bu başlıkla eşleşen {mine.length} soru var.
      </p>
      <ol className="osym-years" aria-label="Eşleşen soruların yılları">
        {cells.filter((c) => c.count > 0).map((c) => (
          <li key={c.year} className="has">
            <span className="osym-year">{c.year}</span>
            <span className="osym-count">{c.count} soru</span>
          </li>
        ))}
      </ol>
      <ul className="osym-patterns">
        {shown.map((r) => (
          <PatternItem key={`${r.y}-${r.e}-${r.test}-${r.q}`} row={r} activeTopic={topicId} />
        ))}
      </ul>
      {mine.length > FIRST && (
        <button type="button" className="secondary" aria-expanded={all} onClick={() => setAll((v) => !v)}>
          {all ? "Daha az göster" : `Tümünü göster (${mine.length})`}
        </button>
      )}
      <p className="muted small osym-note">
        Soru metinleri ÖSYM’ye aittir ve burada yer almaz; bu satırlar sorunun konu ve kalıp çözümlemesidir. Her soru
        ayrıntılı başlığa bağlanamadığı için liste eksik olabilir: yıl yıl tam sayım, ders kartındaki ÖSYM sıklık
        haritasında resmî başlığa göre verilir.
      </p>
    </section>
  );
}

function ArchiveRecords({ rows, title }: { rows: readonly OsymRow[]; title: string }) {
  const [opened, setOpened] = useState(false);
  if (rows.length === 0) return null;
  return (
    <details className="osym-unlinked" onToggle={(event) => setOpened(event.currentTarget.open)}>
      <summary>{title}</summary>
      {opened && (
        <ul className="osym-patterns" role="list">
          {rows.map((row) => <PatternItem key={`${row.y}-${row.e}-${row.test}-${row.q}`} row={row} archive />)}
        </ul>
      )}
    </details>
  );
}

/** Official heading × year question counts for one subject, most asked first or in heading order. */

export const hasOsymData = (subjectId: string) => osymRows.some((r) => r.subject === subjectId);

export function OsymHeatmap({
  subjectId,
  topics,
  embedded = false,
}: {
  subjectId: string;
  topics: readonly { id: string; title: string }[];
  /** Inside another card: no frame of its own and no second heading. */
  embedded?: boolean;
}) {
  const [byCount, setByCount] = useState(true);
  const [open, setOpen] = useState<string | null>(null);
  const exam = examOfSubject(subjectId);
  if (!processedYears(osymRows, exam).length) return null;
  const map = subjectHeatmap(osymRows, subjectId, topics);
  if (!map.questions) return null;
  const rows = byCount ? [...map.rows].sort((a, b) => b.total - a.total) : map.rows;
  const loose = unplacedGroups(osymRows, subjectId);
  const withoutDirectPlacement = rowsWithoutTopic(osymRows, subjectId);
  const historical = withoutDirectPlacement.filter((row) => row.relatedAytTopics?.length);
  const unlinked = withoutDirectPlacement.filter((row) => !row.relatedAytTopics?.length);
  const forms = formShares(osymRows, subjectId).slice(0, 4);
  return (
    <section
      className={embedded ? "osym-panel osym-embedded osym-heatmap" : "panel osym-panel osym-heatmap"}
      aria-label="ÖSYM sıklık haritası"
      style={{ "--osym-years": map.years.length } as CSSProperties}
    >
      <div className="section-heading">
        {!embedded && <h2>ÖSYM sıklık haritası</h2>}
        <button type="button" className="secondary" onClick={() => setByCount((v) => !v)}>
          {byCount ? "Resmî başlık sırasına göre diz" : "En çok çıkana göre diz"}
        </button>
      </div>
      <p className="muted small">
        {map.years.length > 1 ? `${span(map.years)} arası ${map.years.length} ${exam} kitapçığında` : `${map.years[0]} ${exam} kitapçığında`}{" "}
        bu dersten {map.questions} soru kaydı var. Sütunlar yılın son iki hanesini gösterir.
        Başlığı açıp o yıl eşleşen soru kalıplarına ulaşabilirsin.
      </p>
      <div className="osym-map-head" aria-hidden="true">
        <span />
        {map.years.map((y) => (
          <span key={y}>{String(y).slice(2)}</span>
        ))}
        <span>Top.</span>
      </div>
      <ul className="osym-map">
        {rows.map((r) => (
          <li key={r.id} className={r.total ? undefined : "never"}>
            {r.total ? (
              <button
                type="button"
                className="osym-map-title text-button"
                aria-expanded={open === r.id}
                onClick={() => setOpen(open === r.id ? null : r.id)}
              >
                {r.title}
              </button>
            ) : (
              <span className="osym-map-title">{r.title}</span>
            )}
            {r.cells.map((n, i) => (
              <span
                key={map.years[i]}
                className={`osym-cell${n ? ` n${Math.min(n, 3)}` : ""}`}
                aria-label={`${map.years[i]}: ${n ? `${n} soru` : "eşleşen kayıt yok"}`}
              >
                {n || ""}
              </span>
            ))}
            <span className="osym-total" aria-label={`Toplam ${r.total} soru`}>
              {r.total}
            </span>
            {open === r.id && (
              <ul className="osym-patterns osym-map-open">
                {rowsForHeading(osymRows, r.id).map((x) => (
                  <PatternItem key={`${x.y}-${x.e}-${x.test}-${x.q}`} row={x} />
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
      {loose.length > 0 && (
        <p className="small">
          <strong>Başlık listesine sığmayan soru türleri:</strong>{" "}
          {loose.map((g) => `${g.note} (${g.count})`).join(" · ")}
        </p>
      )}
      <ArchiveRecords rows={historical} title={`İlgili AYT dersine bağlı ${historical.length} geçmiş TYT sorusu`} />
      <ArchiveRecords rows={unlinked} title={`Derse bağlanmamış ${unlinked.length} soru kaydı`} />
      <p className="small">
        <strong>Soru biçimi:</strong> {forms.map((f) => `${f.form} %${f.percent}`).join(" · ")}
        {" · "}gündelik yaşam bağlamlı %{contextPercent(osymRows, subjectId)}
      </p>
    </section>
  );
}
