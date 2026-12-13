import { useState } from "react";
import { cargoMoments, cargoNumber, cargoSlide, cargoWeight, type CargoStart, type CargoTime } from "./cargoSlide";
import { kineticFriction, maximumAppliedForce, staticThreshold } from "./newtonFrictionThreshold";
import "./cargoSlide.css";

type Reading = ReturnType<typeof cargoSlide>;
const ink = "#20354a";
const push = "#9f3c17";
const drag = "#006456";

function arrow(name: string, angle: number, force: number, color: string) {
  if (force === 0) return null;
  const length = 1.9 * force;
  const head = Math.min(12, length * .7);
  return <g data-force={name} transform={`translate(190 241) rotate(${angle}) translate(8 0)`}>
    <line x1="0" y1="0" x2={length-head} y2="0" stroke={color} strokeWidth={Math.min(5, head*.6)}/>
    <polygon points={`${length-head},${-head*.65} ${length},0 ${length-head},${head*.65}`} fill={color}/>
  </g>;
}

export function CargoDiagram({ row }: { row: Reading }) {
  const position = 36 + 44 * row.position;
  const alt = cargoNumber(row.time) + " s sonunda kasa " + cargoNumber(row.position) + " m konumunda. " +
    "Destek yukarı ve ağırlık aşağı " + cargoWeight + " N. " +
    (row.force ? "İtiş sağa " + row.force + " N. " : "İtiş yok. ") +
    (row.friction ? "Sürtünme sola " + row.friction + " N." : "Sürtünme yok.");
  return <svg viewBox="0 0 380 380" role="img" aria-label={alt} fill={ink}
    textAnchor="middle" fontSize="19" fontWeight="700">
    <rect width="380" height="380" rx="16" fill="#f6f4eb"/>
    <rect x="10" y="54" width="360" height="43" rx="4" fill="#eedfbe"/>
    <line x1="10" y1="54" x2="370" y2="54" stroke={ink} strokeWidth="2"/>
    {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${36 + 44*i} 0)`}>
      <line y1="54" y2="65" stroke={ink} strokeWidth="2"/>
      <text y="88">{i}{i === 7 ? " m" : ""}</text>
    </g>)}
    <g data-crate="" transform={`translate(${position} 9)`}>
      <rect x="-25" y="0" width="50" height="44" rx="3" fill="#bb7940" stroke="#573a26" strokeWidth="2"/>
      <rect x="-19" y="5" width="38" height="34" fill="#eabd7a" stroke="#78512c" strokeWidth="2"/>
      <path d="M-18 7L18 37" stroke="#976539" strokeWidth="7"/>
      <path d="M18 7L-18 37" stroke="#ba7e45" strokeWidth="7"/>
      <path d="M-8 33H8L0 44Z" fill={ink}/>
    </g>
    <text x="190" y="125">Destek {cargoWeight} N</text>
    <text x="190" y="370">Ağırlık {cargoWeight} N</text>
    <text x="90" y="203" fill={drag}>Sürtünme</text>
    <text x="90" y="227" fill={drag}>{row.friction} N</text>
    <text x="290" y="203" fill={push}>İtiş</text>
    <text x="290" y="227" fill={push}>{row.force} N</text>
    <circle cx="190" cy="241" r="6" fill={ink}/>
    {arrow("support", -90, cargoWeight, ink)}
    {arrow("weight", 90, cargoWeight, ink)}
    {arrow("push", 0, row.force, push)}
    {arrow("friction", 180, row.friction, drag)}
  </svg>;
}

function Measurement({ row }: { row: Reading }) {
  const direction = row.net > 0 ? "sağa " : row.net < 0 ? "sola " : "";
  return <>
    <CargoDiagram row={row}/>
    <div role="status" aria-atomic="true">
      <strong>{row.state}</strong>
      <p>{row.reason}</p>
      <p>Net kuvvet {direction}{Math.abs(row.net)} N. {cargoNumber(row.time)} s sonunda
        hız {row.speed > 0 && "sağa "}{cargoNumber(row.speed)} m/s, konum {cargoNumber(row.position)} m.</p>
    </div>
  </>;
}

export default function CargoSlideFigure({ reference }: { reference?: boolean }) {
  const [force, setForce] = useState(staticThreshold);
  const [start, setStart] = useState<CargoStart>("rest");
  const [time, setTime] = useState<CargoTime>(1);
  const trials = [["rest", "Başta duruyor"], ["glide", "Başta sağa 5 m/s"]] as const;
  return <figure className="cargo-slide" data-mode={reference ? "paper" : "explore"}>
    <figcaption>Depodaki kasanın ilk saniyesi</figcaption>
    <p>Kasanın altındaki üçgen konumu gösterir. Kuvvet okları aynı ölçekte. Birim newton (N).</p>
    {reference ? <>
      <p>İki kasayı da sağa {kineticFriction} N ile it. İlk hızları farklı. Bir saniye sonra konumlarını karşılaştır.</p>
      {trials.map(([key, label]) => <div key={key} className="cargo-trial">
        <strong>{label}</strong>
        <Measurement row={cargoSlide(kineticFriction, key, 1)}/>
      </div>)}
    </> : <>
      <p>Her itiş seçimi yeni bir deneme başlatır. Kasa 0 m’den başlar, itiş bir saniye boyunca sabit kalır.</p>
      <fieldset><legend>Başlangıç</legend>
        {trials.map(([key, label]) => <button className="secondary" type="button" key={key}
          aria-pressed={start === key} onClick={() => setStart(key)}>{label}</button>)}
      </fieldset>
      <label>Sağa itiş · {force} N
        <input aria-label="Sağa itiş (N)" type="range" min="0" max={maximumAppliedForce} step="1"
          value={force} onChange={e => setForce(Number(e.currentTarget.value))}/>
      </label>
      <fieldset><legend>Gözlem anı</legend>
        {cargoMoments.map(t => <button className="secondary" type="button" key={t}
          aria-pressed={t === time} onClick={() => setTime(t)}>{cargoNumber(t)} s</button>)}
      </fieldset>
      <Measurement row={cargoSlide(force, start, time)}/>
    </>}
  </figure>;
}
