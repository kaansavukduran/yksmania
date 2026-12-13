import { useState } from "react";
import { initialPressures, kPa, pressureMatch, type Pressures } from "./pressureMatch";
import "./pressureMatch.css";

const ink = "#22334a";
const copper = "#a63c14";
const blue = "#11648a";

function Rig({ state, paper }: { state: Pressures; paper?: boolean }) {
  const { area, force, depth } = state;
  const m = pressureMatch(state);
  const width = area * 3.2;
  const h = 44 + depth;
  const ticks = Array.from({ length: 11 }, (_, n) => n);
  return <>
    <svg viewBox="0 0 340 252" role="img" fontWeight="700" fontSize="18" textAnchor="middle" fill={ink}
      aria-label={force + " N, " + area + " cm². Derinlik " + depth + " cm. " + m.reading}>
      <rect width="340" height="252" rx="12" fill="#f9f5ea" />
      <text x="85" y="24">Tabla</text>
      <text x="255" y="24">Su</text>
      <rect x="14" y="151" width="142" height="13" rx="3" fill="#8f9eae" stroke={ink} strokeWidth="2" />
      <rect x="73" y="101" width="24" height="40" fill="#c7895b" stroke={ink} strokeWidth="2" />
      <rect data-plate="" x={85 - width / 2} y="130" width={width} height="20" rx="3" stroke={ink} strokeWidth="2" fill="#f5be83" />
      <path d={"M" + (85 - width / 2) + " 150h" + width} stroke={force ? copper : ink} strokeWidth="4" />
      {force > 0 && <g data-push="" fill={copper}>
        <rect x="81" y={101 - force * 7} width="8" height={force * 7 - 9} />
        <polygon points="75,91 95,91 85,101" />
      </g>}
      <path d="M188 44H322V161H188Z" fill="#a5daf0" />
      <path d="M188 44H322" stroke={blue} strokeWidth="3" />
      <path d="M188 32V161H322V32" stroke={ink} strokeWidth="4" fill="none" />
      {ticks.map(i => <line key={i} x1="190" x2={i % 5 ? 201 : 209} y1={44 + i * 10} y2={44 + i * 10} stroke={ink} strokeWidth="1.8" />)}
      <line x1="209" y1={h} x2="251" y2={h} stroke={ink} strokeWidth="2" strokeDasharray="4 3" />
      <line x1="256" x2="256" y1="34" y2={h} stroke={ink} strokeWidth="4" />
      <circle data-probe="" cx="256" cy={h} r="8" stroke={ink} strokeWidth="3" fill="white" />
      <circle cx="256" cy={h} r="4" fill={blue} />
      <text x="85" y="188">{force} N</text>
      <text x="255" y="188">{depth} cm</text>
      {[m.solidPa, m.headPa].map((pa, i) => <g key={i} transform={"translate(" + (20 + 170 * i) + " 199)"}>
        <rect width="130" height="12" rx="2" fill="#e6e0d6" stroke={ink} />
        <rect data-pressure={i} width={pa * .013} height="12" fill={i ? blue : copper} />
        {ticks.slice(1, -1).map(t => <line key={t} x1={13 * t} x2={13 * t} y2="12" stroke="#fffef8" strokeWidth="1.5" />)}
        <text x="65" y="37">{kPa(pa)}</text>
      </g>)}
    </svg>
    <div role="status">
      <strong>{m.reading}</strong> {!paper && m.instruction}
      <p>Algılayıcıdaki mutlak basınç {m.air} kPa + {kPa(m.headPa)} = <strong>{kPa(m.totalPa)}</strong>.</p>
    </div>
  </>;
}

export default function PressureMatchFigure({ reference = false }: { reference?: boolean }) {
  const [state, set] = useState(initialPressures);
  return <figure className="pressure-match" data-mode={reference ? "paper" : "explore"}>
    <figcaption>İki düzenek, aynı basınç ölçeği</figcaption>
    <p>Turuncu ok tablanın zemine uyguladığı dik kuvveti, mavi nokta suyun içindeki algılayıcıyı gösterir. İki çubukta da her bölme 1 kPa.</p>
    {reference ? <div className="pressure-match-pair">
      <div><strong>20 cm² taban, 40 cm derinlik</strong><Rig state={initialPressures} paper /></div>
      <div><strong>10 cm² taban, 80 cm derinlik</strong><Rig state={{ ...initialPressures, area: 10, depth: 80 }} paper /></div>
    </div> : <>
      <p>Taban alanını yarıya indir. İki çubuğu yeniden eşitlemek için algılayıcıyı nereye taşırsın?</p>
      <Rig state={state} />
      <div className="pressure-match-pair">
        <label>Dik kuvvet · <strong>{state.force} N</strong>
          <input type="range" aria-label="Dik kuvvet" min="0" max="10" step="2" value={state.force}
            aria-valuetext={state.force + " newton"} onChange={e => set({ ...state, force: e.target.valueAsNumber })} />
        </label>
        <label>Derinlik · <strong>{state.depth} cm</strong>
          <input type="range" aria-label="Algılayıcının derinliği" min="0" max="100" step="5" value={state.depth}
            aria-valuetext={state.depth + " cm"} onChange={e => set({ ...state, depth: e.target.valueAsNumber })} />
        </label>
      </div>
      <strong>Temas alanı</strong>
      <div className="pressure-match-keys" role="group" aria-label="Temas alanı">
        {[10, 20, 40].map(area => <button key={area} type="button" className="secondary"
          onClick={() => set({ ...state, area })} aria-pressed={area === state.area}>{area} cm²</button>)}
      </div>
      <p>Açık hava basıncını düşür. Suyun katkısı ve mutlak basınçtan hangisi değişti?</p>
      <div className="pressure-match-keys">
        <button type="button" className="secondary" aria-pressed={state.lowAir}
          onClick={() => set({ ...state, lowAir: !state.lowAir })}>Düşük hava basıncı (90 kPa)</button>
        <button type="button" className="secondary" onClick={() => set(initialPressures)}>Başa dön</button>
      </div>
    </>}
  </figure>;
}
