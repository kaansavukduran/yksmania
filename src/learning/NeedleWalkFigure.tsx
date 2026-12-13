import { useState, type PointerEvent } from "react";
import { needlePaths, needleSides, needleStops, needleWalk } from "./needleWalk";
import "./needleWalk.css";

type Reading = ReturnType<typeof needleWalk>;

export function NeedleMap({ row, select }: { row: Reading; select?: (next: Reading) => void }) {
  const { side, station, x, y, dx, dy } = row;
  function move(e: PointerEvent<SVGSVGElement>) {
    const svg = e.currentTarget;
    const ctm = svg.getScreenCTM();
    if (!select || !e.isPrimary || !ctm) return;
    if (e.type === "pointerdown") {
      if (e.button !== 0) return;
      svg.setPointerCapture(e.pointerId);
    }
    if (!svg.hasPointerCapture(e.pointerId)) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    const distance = (stop: Reading) => Math.hypot(stop.x-p.x, stop.y-p.y);
    const next = needleStops.reduce((a, b) => distance(a) < distance(b) ? a : b);
    if (distance(next) < 32) select(next);
  }
  const alt = "Çubuğun N kutbu üstte, S kutbu altta. Pusula " + side + " tarafta " + station +
    ". durakta. İğnenin N ucu " + row.direction + " bakıyor.";
  return <svg viewBox="0 0 380 200" role="img" aria-label={alt} fontSize="21" textAnchor="middle" fontWeight="700"
    onPointerDown={select && move} onPointerMove={select && move} onPointerUp={select && move}>
    <rect width="380" height="200" rx="16" fill="#f4f3eb"/>
    {needlePaths.map(line => {
      const selected = line.radius === 144 && side === line.side;
      const color = selected ? "#015b53" : "#638380";
      const mid = 190 + (line.side === "sağ" ? line.radius : -line.radius);
      return <g key={line.side + line.radius}>
        <polyline points={line.points} stroke={color} fill="none" strokeWidth={selected ? 4 : 1.8}/>
        {line.radius !== 144 && <path d={`M${mid-6} 95h12l-6 11Z`} fill={color}/>}
      </g>;
    })}
    <rect x="172" y="44" width="36" height="56" fill="#ae3422"/>
    <rect x="172" y="100" width="36" height="56" fill="#24558b"/>
    <rect x="174" y="44" width="4" height="112" fill="#ffffff" opacity=".22"/>
    <text x="190" y="80" fill="white">N</text>
    <text x="190" y="135" fill="white">S</text>
    {needleStops.map(stop => <circle key={stop.side + stop.station} cx={stop.x} cy={stop.y}
      r={side === stop.side ? 5 : 4} stroke="#244b4c" fill="white" strokeWidth="2"/>)}
    <line x1={x-30*dx} y1={y-30*dy} x2={x+30*dx} y2={y+30*dy} stroke="#1c3145" strokeWidth="2.5"/>
    <g transform={`translate(${x} ${y})`}>
      <circle r="23" fill="#fdfcf4" stroke="#25394b" strokeWidth="3"/>
      <circle r="19" fill="none" stroke="#877551" strokeDasharray="2 4"/>
      <polygon data-tip="S" points={`${-18*dx},${-18*dy} ${5*dy},${-5*dx} ${-5*dy},${5*dx}`}
        fill="#f4f3eb" stroke="#24558b" strokeWidth="2"/>
      <polygon data-tip="N" points={`${18*dx},${18*dy} ${6*dy},${-6*dx} ${-6*dy},${6*dx}`} fill="#b5321c"/>
      <circle r="3" fill="#25394b"/>
    </g>
  </svg>;
}

function Observation({ row }: { row: Reading }) {
  return <>
    <strong>{row.station}. durak · {row.side} taraf</strong>
    <p>İğnenin N ucu {row.direction} bakıyor.</p>
    <p>{row.reason}</p>
  </>;
}

export default function NeedleWalkFigure({ reference }: { reference?: boolean }) {
  const [row, select] = useState(() => needleWalk("sağ", 1));
  return <figure className="needle-walk" data-mode={reference ? "paper" : "explore"}>
    <figcaption>Alan çizgisinde yedi durak</figcaption>
    <p>Dolu kırmızı uç pusulanın N ucudur. Oklar dış alanın yönünü gösterir.</p>
    {reference ? <>
      <p>Çubuğun orta hizasında bir yandan öbürüne geç. İki konumda teğetleri karşılaştır.</p>
      {needleSides.map(side => {
        const sample = needleWalk(side, 4);
        return <div className="needle-sample" key={side}>
          <NeedleMap row={sample}/>
          <Observation row={sample}/>
        </div>;
      })}
    </> : <>
      <p>Bir durağa dokun veya pusulayı sürükle. Kaydırıcıyla da ilerleyebilirsin.</p>
      <fieldset>
        <legend>Mıknatısın hangi yanı?</legend>
        {needleSides.map(side => <button type="button" key={side} className="secondary"
          aria-pressed={side === row.side} onClick={() => select(needleWalk(side, row.station))}>
          {side === "sağ" ? "Sağ taraf" : "Sol taraf"}
        </button>)}
      </fieldset>
      <NeedleMap row={row} select={select}/>
      <label>Pusula durağı · {row.station} / 7
        <input type="range" aria-label="Pusula durağı" min="1" max="7" step="1" value={row.station}
          onChange={e => select(needleWalk(row.side, Number(e.currentTarget.value)))}/>
      </label>
      <div role="status" aria-atomic="true"><Observation row={row}/></div>
    </>}
  </figure>;
}
