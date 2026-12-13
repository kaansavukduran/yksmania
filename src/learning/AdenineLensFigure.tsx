import { useState } from "react";
import { adenineLens, type CaseIndex } from "./adenineLens";
import "./adenineLens.css";

type Reading = ReturnType<typeof adenineLens>;

export function AdenineBoard({ rows }: Reading) {
  const summary = rows.map(r => r.name + ", adenin, " + r.sugar + ", " + r.count + " fosfat, " +
    (r.matches ? "uyuyor" : "elendi")).join(". ");
  return <svg role="img" aria-label={summary} viewBox="0 0 360 226" textAnchor="middle" fill="#19344c" fontWeight="700" fontSize="21">
    <rect width="360" height="226" fill="#f8f2e9" rx="15"/>
    {rows.map(({ tag, matches, count, sugar }, i) =>
      <g key={tag} data-card={tag} data-match={matches} transform={`translate(0 ${41+72*i})`}>
        <rect x="7" width="346" y="-31" height="62" rx="13"
          fill={matches ? "#e1f3e8" : "#e7eaee"} stroke={matches ? "#15614f" : "#646d77"}
          strokeWidth="2.5" strokeDasharray={matches ? undefined : "6 5"}/>
        <path d={matches ? "M16 0l6 6 11-14" : "M17 -7l14 14M17 7l14-14"} fill="none"
          stroke={matches ? "#15614f" : "#646d77"} strokeWidth="3.5" strokeLinecap="round"/>
        <text x="64" y="7">{tag}</text>
        <rect x="99" y="-19" width="39" height="38" rx="5" fill="#ffd493" stroke="#8a511b" strokeWidth="1.8"/>
        <text x="118" y="7">A</text>
        <path d="M176 -25L203 -6L193 21H159L149 -6Z" fill="#c1e1f1" stroke="#28658c" strokeWidth="1.8"/>
        <text x="176" y="8">{sugar === "Riboz" ? "R" : "dR"}</text>
        {Array.from({ length: count }, (_, j) =>
          <g key={j} data-phosphate="" transform={`translate(${232+46*j} 0)`}>
            <circle r="19" fill="#e3d7f7" stroke="#665085" strokeWidth="1.8"/>
            <text y="7">P</text>
          </g>)}
      </g>)}
  </svg>;
}

export default function AdenineLensFigure({ reference }: { reference?: boolean }) {
  const [index, select] = useState<CaseIndex>(0);
  const [sugar, showSugar] = useState(false);
  const [phosphate, showPhosphate] = useState(false);
  const data = reference ? adenineLens(2, true, true) : adenineLens(index, sugar, phosphate);
  return <figure className="adenine-lens">
    <figcaption>{reference ? "Riboz ve tek fosfat hangi adayı bırakır?" : "Bir kart seç, ipuçlarını karşılaştır"}</figcaption>
    <p>İlk iki satırda zincirden birer birim, son satırda ATP var. A adenin, dR deoksiriboz, R riboz. Her P bir fosfat grubunu gösterir.</p>
    {!reference && <>
      <fieldset>
        <legend>Adı kapalı örnek</legend>
        {([0,1,2] as const).map(i => <button key={i} type="button" className="secondary" aria-pressed={index === i}
          onClick={() => { if (i !== index) { select(i); showSugar(false); showPhosphate(false); } }}>Kart {i+1}</button>)}
      </fieldset>
      <fieldset>
        <legend>Kartta göster</legend>
        <button type="button" className="secondary" aria-pressed={sugar} onClick={() => showSugar(!sugar)}>Şeker türü</button>
        <button type="button" className="secondary" aria-pressed={phosphate} onClick={() => showPhosphate(!phosphate)}>Fosfat sayısı</button>
      </fieldset>
    </>}
    <div role="status" aria-atomic="true">
      <strong>{data.evidence}</strong>
      <AdenineBoard {...data}/>
      <p>{data.inference}</p>
    </div>
    {reference ? <p>Önce riboz bilgisiyle DNA birimini ele. Sonra fosfatları say. ATP’deki üç grup, karttaki tek grupla uyuşmaz.</p>
      : <p>Onay işareti, o satırın açık ipuçlarına uyduğunu gösterir. Çarpı varsa o aday elendi.</p>}
    <p>Bu karşılaştırma yalnız bu üç aday için geçerlidir. Çizim bileşenleri sayar, bağların yerlerini göstermez.</p>
  </figure>;
}
