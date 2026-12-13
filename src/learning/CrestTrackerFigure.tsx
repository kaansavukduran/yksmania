import { useState } from "react";
import { beadX, crestTracker, type WaveHeight, type WaveWay } from "./crestTracker";
import "./crestTracker.css";

type Reading = ReturnType<typeof crestTracker>;
const X = (cm: number) => 34 + cm * 52 / 30;
const Y = (cm: number) => 122 - 8 * cm;
const red = "#a3391a", blue = "#154f8d", ink = "#21384b";

export function SpringFrame({ row }: { row: Reading }) {
  const crest = X(row.crestX), top = Y(row.amplitude);
  const marker = X(beadX), y = Y(row.beadY);
  const signed = -Math.sign(row.beadSpeedY);
  const trace = Array.from({ length: 181 }, (_, cm) => X(cm).toFixed(2) + "," + Y(row.height(cm)).toFixed(2)).join(" ");
  return <svg role="img" aria-label={row.instant + ". " + row.crest + " " + row.bead}
    viewBox="0 0 380 250" fill={ink} textAnchor="middle" fontSize="19" fontWeight="700">
    <rect width="380" height="250" rx="14" fill="#f4f3e9"/>
    <line x1={marker} x2={marker} y1="50" y2="207" stroke={blue} strokeWidth="2" strokeDasharray="3 5"/>
    <line x1="22" y1={Y(0)} x2="358" y2={Y(0)} stroke="#616e75" strokeWidth="1.8" strokeDasharray="8 5"/>
    <rect x="10" y="207" width="360" height="39" fill="#ebdebc" rx="5"/>
    {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${X(i*30)} 0)`}>
      <line y1="207" y2="217" stroke={ink} strokeWidth="2"/>
      <text y="238">{i*30}</text>
    </g>)}
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <polyline data-spring="" points={trace} stroke="#344b53" strokeWidth="12"/>
      <polyline points={trace} stroke="#9db5be" strokeWidth="8"/>
      <polyline points={trace} stroke="#577281" strokeWidth="4"/>
    </g>
    {Array.from({ length: 46 }, (_, i) => <ellipse key={i} cx={X(i*4)} cy={Y(row.height(i*4))}
      rx="2.7" ry="6.5" fill="none" stroke="#243d49" strokeWidth="1.6"/>)}
    <g data-crest="" transform={`translate(${crest} 0)`} fill={red}>
      <path d={`M0 32V${top-22}`} stroke={red} strokeWidth="2" strokeDasharray="4 3"/>
      <path d={`M-8 ${top-24}h16l-8 11Z`}/>
      <g transform={`translate(0 24) scale(${Math.sign(row.velocity)} 1)`}>
        <path d="M-23 -2.5H10V-9L25 0L10 9V2.5H-23Z"/>
      </g>
    </g>
    <circle data-ring="" cx={marker} cy={y} r="10" fill={blue} stroke="white" strokeWidth="2.5"/>
    {signed !== 0 && <g data-motion="" transform={`translate(${marker} ${y}) scale(1 ${signed})`}>
      <path d="M-2.5 13H2.5V30H8L0 42L-8 30H-2.5Z" fill={blue} stroke="white" strokeWidth="1.5"/>
    </g>}
  </svg>;
}

function Readout({ row }: { row: Reading }) {
  return <>
    <SpringFrame row={row}/>
    <div role="status" aria-atomic="true">
      <strong>Geçen süre · {row.instant}</strong>
      <p>{row.crest}</p>
      <p>{row.bead}</p>
      <p>{row.reason}</p>
    </div>
  </>;
}

export default function CrestTrackerFigure({ reference }: { reference?: boolean }) {
  const [frame, setFrame] = useState(0);
  const [way, setWay] = useState<WaveWay>("sağa");
  const [amplitude, setAmplitude] = useState<WaveHeight>(6);
  return <figure className="crest-tracker" data-mode={reference ? "paper" : "explore"}>
    <figcaption>Bir halkanın ve bir tepenin izini sür</figcaption>
    <p>Daire, boyalı halkayı gösterir. Üçgen, izlediğin tepenin üstünde durur. Cetvel santimetre cinsinden. Düşey hareket büyütüldü. Oklar yalnız yönü gösterir.</p>
    {reference ? <>
      <p>Dalga sağa ilerliyor. Genlik 6 cm. Bir saniye arayla iki görüntüyü karşılaştır.</p>
      {[0, 2].map(i => <div key={i} className="crest-sample"><Readout row={crestTracker(i, "sağa", 6)}/></div>)}
    </> : <>
      <fieldset><legend>Dalganın yönü</legend>
        {(["sağa", "sola"] as const).map(d => <button className="secondary" type="button" key={d}
          aria-pressed={way === d} onClick={() => setWay(d)}>{d === "sağa" ? "Sağa" : "Sola"}</button>)}
      </fieldset>
      <fieldset><legend>Genlik</legend>
        {([3, 6] as const).map(a => <button className="secondary" type="button" key={a}
          aria-pressed={amplitude === a} onClick={() => setAmplitude(a)}>{a} cm</button>)}
      </fieldset>
      <div role="group" aria-label="Yarım saniyelik adımlar">
        <button type="button" className="secondary" disabled={frame === 0} onClick={() => setFrame(frame-1)}>Önceki kare</button>
        <button type="button" className="secondary" disabled={frame === 8} onClick={() => setFrame(frame+1)}>Sonraki kare</button>
        <button type="button" className="secondary" onClick={() => setFrame(0)}>Başa dön</button>
      </div>
      <Readout row={crestTracker(frame, way, amplitude)}/>
    </>}
  </figure>;
}
