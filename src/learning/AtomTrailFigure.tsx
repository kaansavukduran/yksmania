import { useState } from "react";
import { atomIds, atomNames, atomTrail, processes, type AtomId } from "./atomTrail";
import "./atomTrail.css";

export function AtomFrame({ row }: { row: ReturnType<typeof atomTrail> }) {
  const {stage, atom, points, bonds, species, neighbors} = row;
  const title = stage === "before" ? "Önce" : "Sonra";
  const description = stage === "acid" ? "Suda H₂CO₃" : stage === "gas" ? "Gaz hâlinde CO₂ ve sıvı su" : "Çözünmüş CO₂ ve su";
  return <div>
    <strong>{title} · {description}</strong>
    <svg viewBox="0 0 300 194" role="img" aria-label={`${description}. Halkalı ${atom[0]} atomu ${species} içinde. Bağları: ${neighbors.join(", ")}.`}>
      <rect width="300" height="194" rx="12" fill="#fff4df"/>
      <path d="M0 53H300V182Q300 194 288 194H12Q0 194 0 182Z" fill="#cbe9f2"/>
      <path d="M0 53H300" stroke="#3c7281" strokeWidth="2"/>
      {bonds.map(([a,b,n]) => {
        const [x,y] = points[a], dx = points[b][0]-x, dy = points[b][1]-y;
        const length = Math.hypot(dx,dy), chosen = a === atom || b === atom;
        return <g key={a+b} data-order={n} transform={`translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})`}
          stroke={chosen ? "#782454" : "#385163"} strokeWidth={chosen ? 5 : 3}>
          {(n === 2 ? [-4,4] : [0]).map(offset => <line key={offset} x1={a[0] === "H" ? 14 : 17} x2={length-(b[0] === "H" ? 14 : 17)} y1={offset} y2={offset}/>)}
        </g>;
      })}
      {atomIds.map(id => {
        const [x,y] = points[id], symbol = id[0];
        return <g key={id} transform={`translate(${x} ${y})`} data-atom={id}>
          {atom === id && <circle r="22" fill="none" stroke="#782454" strokeWidth="3" data-ring={id}/>}
          <circle r={symbol === "H" ? 14 : 17} stroke="#273444" strokeWidth="1.8"
            fill={symbol === "H" ? "#fff" : symbol === "C" ? "#263e52" : "#ffc2a4"}/>
          <text y="6" textAnchor="middle" fontFamily="sans-serif" fontWeight="700" fontSize="18"
            fill={symbol === "C" ? "#fff" : "#172f43"}>{symbol}</text>
        </g>;
      })}
    </svg>
    <p data-species={species}>Halkalı atomun molekülü <strong>{species}</strong>. Bu atomun bağları</p>
    <ul>{neighbors.map((name,i) => <li key={i}>{name}</li>)}</ul>
  </div>;
}

function NewCase() {
  const [answer, choose] = useState("");
  return <fieldset>
    <legend>Bir damla su buharlaşırken H₂O molekülleri birbirinden uzaklaşıyor. O–H bağları korunuyor. Nasıl bir değişim oldu?</legend>
    {["Fiziksel", "Kimyasal"].map(name => <button type="button" className="secondary" key={name}
      aria-pressed={answer === name} onClick={() => choose(name)}>{name}</button>)}
    <div role="status">{answer && <p>{answer === "Fiziksel"
      ? "Doğru. Moleküller uzaklaşsa da her birinde bir O ve ona bağlı iki H var."
      : "Hâl değişmiş. Moleküllerin birbirinden ayrılmasıyla atomların birbirinden ayrılmasını karşılaştır."}</p>}</div>
  </fieldset>;
}

export default function AtomTrailFigure({ reference }: { reference?: boolean }) {
  const [atom, track] = useState<AtomId>("O3");
  const [chemical, switchCase] = useState(!!reference);
  const before = atomTrail("before", atom);
  const after = atomTrail(chemical ? "acid" : "gas", atom);
  return <figure className="atom-trail" data-mode={reference ? "solved" : "try"}>
    <figcaption>Bir atomu iki çizimde izle</figcaption>
    <p>Alt bölüm su, üst bölüm gaz. C karbon, O oksijen, H hidrojen. Bir çizgi tek bağı, iki çizgi çift bağı gösterir.</p>
    {!reference && <>
      <fieldset><legend>İşlem</legend>
        {processes.map((name,i) => <button type="button" className="secondary" key={name}
          aria-pressed={chemical === (i === 1)} onClick={() => switchCase(i === 1)}>{name}</button>)}
      </fieldset>
      <fieldset><legend>İlk çizimden atom seç</legend>
        {atomIds.map(id => <button type="button" className="secondary" key={id}
          aria-pressed={atom === id} onClick={() => track(id)}>{atomNames[id]}</button>)}
      </fieldset>
    </>}
    <div className="atom-frames">
      <AtomFrame row={before}/>
      <AtomFrame row={after}/>
    </div>
    <p role="status" aria-atomic="true">{atomNames[atom]} önce {before.species}, sonra {after.species} içinde. {chemical
      ? "Kimyasal değişim. CO₂ ile suyun atomları yeni bir molekül kurdu."
      : "Fiziksel değişim. CO₂ gaz fazına geçti. İki molekülün de iç bağları aynı kaldı."}</p>
    {!reference && <NewCase/>}
  </figure>;
}
