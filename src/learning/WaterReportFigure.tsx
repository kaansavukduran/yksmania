import { useState } from "react";
import { metrics, reportRows, reports, waterSource, type Metric } from "./waterReport";
import "./waterReport.css";

function Panel({ metric, paper }: { metric: Metric; paper?: boolean }) {
  const [answer, choose] = useState<number>();
  const report = reports[metric];
  return <div className="water-panel">
    <table>
      <caption>{report.title} · {report.unit}</caption>
      <thead><tr><th scope="col">Tesis</th><th scope="col">Aylık ortalama</th></tr></thead>
      <tbody>{reportRows(metric).map(row => <tr key={row.plant}>
        <th scope="row">{row.plant}</th>
        <td>
          {row.open ? <span>{row.spoken}</span> : row.shown}
          {row.band && <span> · {row.band}</span>}
          <svg viewBox="0 0 168 18" role="img" aria-label={row.plant + " · " + row.spoken + " · " + report.unit}>
            <rect x="4" y="4" width="156" height="10" rx="3" fill="currentColor" opacity=".13" />
            {row.open ? <>
              <line x1="4" y1="9" x2="154" y2="9" stroke="currentColor" strokeDasharray="4 3" strokeWidth="2" />
              <circle cx="160" cy="9" r="5" stroke="currentColor" strokeWidth="2" fill="none" />
            </> : <rect x="4" y="4" data-reading={row.plant} width={156 * row.fraction} height="10" rx="3" fill="currentColor" />}
          </svg>
        </td>
      </tr>)}</tbody>
    </table>
    <p className="small">{metric === "leadBelow" ? "Raporda <2,0 yazıyor. Açık halkadaki 2,0 sınıra dahil değil." :
      "Çubukların ölçeği bu tabloda 0 ile " + report.max + " " + report.unit + " arasında."}</p>
    {paper ? <p>{report.why}</p> : <>
      <p>Bu üç ölçüm hangi sonucu destekler?</p>
      <div className="water-choices" role="group" aria-label="Çıkarım">
        {report.choices.map((text, index) => <button type="button" className="secondary" key={text}
          aria-pressed={index === answer} onClick={() => choose(index)}>{text}</button>)}
      </div>
      <p role="status">{answer !== undefined && <>
        <strong>{answer === report.answer ? "Veriler destekliyor. " : "Tablodan bu sonuca ulaşılamaz. "}</strong>{report.why}
      </>}</p>
    </>}
  </div>;
}

export default function WaterReportFigure({ reference = false }: { reference?: boolean }) {
  const [metric, set] = useState<Metric>("hardness");
  return <figure className="water-report" data-mode={reference ? "paper" : "explore"}>
    <figcaption>İstanbul’da üç arıtma tesisi · Kasım 2026</figcaption>
    {reference ? metrics.map(m => <Panel key={m} metric={m} paper />) : <>
      <div className="water-keys" role="group" aria-label="Ölçülen özellik">
        {metrics.map(m => <button type="button" className="secondary" key={m}
          aria-pressed={metric === m} onClick={() => set(m)}>{reports[m].title}</button>)}
      </div>
      <Panel key={metric} metric={metric} />
    </>}
    <p className="small muted">Seçilmiş ölçümler içilebilirlik kararı vermeye yetmez. <a href={waterSource}
      target="_blank" rel="noreferrer">İSKİ aylık analiz raporu, s. 2 (internet gerekir)</a></p>
  </figure>;
}
