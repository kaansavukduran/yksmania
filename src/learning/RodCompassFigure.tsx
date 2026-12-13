import { useState } from "react";
import { initialRods, rodCompass, type Rods } from "./rodCompass";
import "./rodCompass.css";

const ink = "#263951", left = "#17777f", right = "#aa4227";
function Board({ rods }: { rods: Rods }) {
  const { ac, bc, ab } = rods;
  const m = rodCompass(rods);
  const min = Math.min(-ac, ab - bc), max = Math.max(ac, ab + bc);
  const scale = Math.min(318 / (max - min), 99 / Math.max(ac, bc));
  const x = (v: number) => 180 + (v - (max + min) / 2) * scale;
  const a = x(0), b = x(ab), u = x(m.tipA), v = x(m.tipB);
  const y = 132 - (m.corner?.y ?? 0) * scale;
  const alt = "AC " + ac + " cm, BC " + bc + " cm, AB " + ab + " cm. " + m.reason;
  return <>
    <svg role="img" aria-label={alt} viewBox="0 0 360 270" textAnchor="middle" fontSize="19" fontWeight="bold">
      <rect width="360" height="270" rx="16" fill="#f6f0de" />
      <circle data-trace="A" cx={a} cy="132" r={ac * scale} stroke={left} strokeWidth="2" fill={left} fillOpacity=".055" />
      <circle data-trace="B" cx={b} cy="132" r={bc * scale} stroke={right} strokeWidth="2" strokeDasharray="6 3" fill={right} fillOpacity=".055" />
      <line x1={a} x2={a - 10} y1="132" y2="240" stroke={left} />
      <line x1={b} x2={b + 10} y1="132" y2="240" stroke={right} />
      <text x={a - 10} y="260" fill={left}>A</text>
      <text x={b + 10} y="260" fill={right}>B</text>
      {m.corner && <polygon points={a + ",132 " + u + "," + y + " " + b + ",132"} fill="#228885" fillOpacity=".18" />}
      <g strokeLinecap="round">
        <line data-rod="AB" x1={a} x2={b} y1="132" y2="132" stroke={ink} strokeWidth="12" />
        <line data-rod="AC" x1={a} x2={u} y1="132" y2={y} stroke={left} strokeWidth="8" />
        <line data-rod="BC" x1={b} x2={v} y1="132" y2={y} stroke={right} strokeWidth="5" />
      </g>
      {[a, b].map(cx => <circle key={cx} cx={cx} cy="132" r="4.5" fill="#ffcc6c" stroke={ink} strokeWidth="2" />)}
      {m.gap ? <>
        <line data-gap="" x1={u} x2={v} y1="111" y2="111" stroke={ink} strokeWidth="2" />
        {[u, v].map(cx => <g key={cx}>
          <line x1={cx} x2={cx} y1="106" y2="132" stroke={ink} strokeWidth="2" />
          <circle cx={cx} cy="132" r="3.5" fill={ink} />
        </g>)}
      </> : <>
        <line x1={u} x2={u} y1="26" y2={y} stroke={ink} />
        <text x={u} y="21" fill={ink}>C</text>
        <circle data-contact="" cx={u} cy={y} r="4.5" stroke={ink} strokeWidth="2" fill={ink} />
        {m.corner && <circle data-contact="" cx={u} cy={264 - y} r="4.5" stroke={ink} strokeWidth="2" fill="#fff" />}
      </>}
    </svg>
    <div aria-live="polite">
      <p><strong>AB = {ab} cm · {m.corner ? "Üçgen kurulur." : "Üçgen kurulmaz."}</strong> {m.reason}</p>
      <p>Gereken aralık {m.lower} &lt; AB &lt; {m.upper}. {m.angleText}</p>
    </div>
  </>;
}

export default function RodCompassFigure({ reference }: { reference?: boolean }) {
  const [rods, set] = useState(initialRods);
  const [trial, respond] = useState(false);
  const { lower, upper, corner } = rodCompass(rods);
  const change = (patch: Partial<Rods>) => { respond(false); set({ ...rods, ...patch }); };
  return <figure className="rod-compass" data-mode={reference ? "paper" : "explore"}>
    <figcaption>A solda, B sağda. Düz çember A’daki, kesik çember B’deki çubuğun izidir.</figcaption>
    {reference ? <div className="rod-sheets">
      {[2, 8, 10].map(ab => <div key={ab}><Board rods={{ ...initialRods, ab }} /></div>)}
    </div> : <>
      <div className="rod-sliders">
        {(["ac", "bc", "ab"] as const).map(key => <label key={key}>
          {key.toUpperCase()} · <strong>{rods[key]} cm</strong>
          <input type="range" aria-label={key.toUpperCase()} min="1" max={key === "ab" ? 19 : 9}
            aria-valuetext={rods[key] + " cm"} value={rods[key]} onChange={e => change({ [key]: e.target.valueAsNumber })} />
        </label>)}
      </div>
      <Board rods={rods} />
      <div className="rod-actions">
        {lower > 0 && <button type="button" className="secondary" onClick={() => change({ ab: lower })}>İçten temas · {lower} cm</button>}
        <button type="button" className="secondary" onClick={() => change({ ab: upper })}>Dıştan temas · {upper} cm</button>
        <button type="button" className="secondary" onClick={() => change(initialRods)}>Başa dön</button>
      </div>
      {!lower && <p>Kollar eşit. Alt sınır sıfır olur. A ve B çakışırsa taban kalmaz.</p>}
      <p>AC = 7 cm, BC = 3 cm olsun. Hangi AB uzunluğu üçgen verir?</p>
      <div className="rod-actions">
        {[4, 5, 10].map(ab => <button key={ab} type="button" className="secondary"
          aria-pressed={trial && rods.ab === ab} onClick={() => { set({ ac: 7, bc: 3, ab }); respond(true); }}>{ab} cm</button>)}
      </div>
      {trial && <p role="status">{corner ? "Doğru. 4 < 5 < 10 olduğu için iki iz kesişir." :
        rods.ab === lower ? "4 cm tam farktır. İçten temas tek nokta verir. Daha uzun bir taban dene." :
          "10 cm tam toplamdır. Dıştan temasta alan sıfır. Daha kısa bir taban dene."}</p>}
    </>}
  </figure>;
}
