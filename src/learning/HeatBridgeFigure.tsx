import { useState } from "react";
import { bridgeSteps, heatBridge, startBridge, type Bridge } from "./heatBridge";
import "./heatBridge.css";

const ink = "#203448";
const level = (t: number) => 176 - 1.5 * t;

function Block({ x, name, initial, now }: { x: number; name: string; initial: number; now: number }) {
  const fill = "hsl(" + (216 - 2.3 * now) + " 56% 80%)";
  return <g transform={"translate(" + x + " 0)"}>
    <rect x="-46" y="30" width="92" height="156" rx="12" fill={fill} stroke={ink} strokeWidth="2" />
    <path d="M-33 36H32Q39 36 39 44V172" stroke="white" strokeOpacity=".65" strokeWidth="3" fill="none" />
    <rect x="-10" y="36" width="20" height="138" rx="9" fill="#fffef8" stroke={ink} strokeWidth="2" />
    <rect data-level={name} x="-6" y={level(now)} width="12" height={172 - level(now)} fill={ink} />
    <circle cy="171" r="10" fill={ink} />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1="12" x2={i % 2 ? 20 : 25}
      y1={level(10 + 10 * i)} y2={level(10 + 10 * i)} stroke={ink} strokeWidth="1.6" />)}
    <path d={"M-38 " + level(initial) + "h27"} stroke={ink} strokeDasharray="5 3" strokeWidth="3" />
    <path d={"M-11 " + level(now) + "h22"} stroke={ink} strokeWidth="3" />
    <text y="22">{name}</text>
    <text y="209">{now} °C</text>
  </g>;
}

function BridgeView({ state }: { state: Bridge }) {
  const m = heatBridge(state);
  return <>
    <svg viewBox="0 0 320 220" role="img" fill={ink} fontWeight="700" textAnchor="middle" fontSize="19"
      aria-label={m.reading + " " + m.reason}>
      <rect width="320" height="220" fill="#faf5e9" rx="12" />
      <rect x="94" y="92" width="132" height="33" stroke={ink} strokeWidth="2" fill="#fffdfa" />
      <path d="M94 122H226" stroke="#a4b1ba" strokeWidth="4" />
      <Block name="A" x={54} initial={state.a} now={m.temperatureA} />
      <Block name="B" x={266} initial={state.b} now={m.temperatureB} />
      {state.insulated && <g data-barrier="">
        <rect x="148" y="62" width="24" height="92" rx="3" fill="#f7cd77" stroke={ink} strokeWidth="2" />
        {Array.from({ length: 7 }, (_, i) => <line key={i} x1="149" y1={76 + i * 12} x2="171" y2={66 + i * 12} stroke={ink} strokeWidth="2" />)}
        <rect x="137" y="49" width="46" height="14" rx="5" fill={ink} />
      </g>}
      {!!m.flow && <polygon data-heat-flow="" points="45,0 25,-12 25,-4 -43,-4 -43,4 25,4 25,12"
        transform={"translate(160 107) scale(" + m.flow + " 1)"} fill="#ae3b10" />}
      {!m.flow && !state.insulated && <text x="160" y="116" fontSize="26">=</text>}
    </svg>
    <div role="status">
      <strong>{m.reading}</strong> {m.reason}
      <p>Şimdiye kadar aktarılan enerji <strong>{m.energy} J</strong>.</p>
    </div>
  </>;
}

export default function HeatBridgeFigure({ reference = false }: { reference?: boolean }) {
  const [state, set] = useState(startBridge);
  const disabled = !heatBridge(state).flow;
  return <figure className="heat-bridge" data-mode={reference ? "paper" : "explore"}>
    <figcaption>İki metal blok ve aradaki ısı köprüsü</figcaption>
    <p>Kesik çizgiler ilk sıcaklıkları gösterir. Her bölme 10 °C. Her bloğun ısı sığası 5 J/°C.</p>
    {reference ? <>
      <div className="heat-bridge-grid">
        <div><strong>Yalıtkan arada</strong><BridgeView state={{ ...startBridge, step: 2, insulated: true }} /></div>
        <div><strong>Yalıtkan çekildikten sonra dengede</strong><BridgeView state={{ ...startBridge, step: bridgeSteps }} /></div>
      </div>
      <p>Bu kez B daha sıcak başlarsa ne olur? Yalıtkan yoksa ok B’den A’ya döner. Sıcaklıklar eşitlendiğinde ok kaybolur.</p>
    </> : <>
      <div className="heat-bridge-grid">
        {(["a", "b"] as const).map(id => {
          const label = id.toUpperCase() + " başlangıç sıcaklığı";
          return <label key={id}>{label} · <strong>{state[id]} °C</strong>
            <input type="range" min="10" max="90" step="10" value={state[id]} aria-label={label}
              aria-valuetext={state[id] + " °C"} onChange={e => set({ ...state, [id]: e.target.valueAsNumber, step: 0 })} />
          </label>;
        })}
      </div>
      <BridgeView state={state} />
      <div className="heat-bridge-keys">
        <button type="button" className="secondary" disabled={disabled}
          onClick={() => set({ ...state, step: state.step + 1 })}>Bir adım ilerle</button>
        <button type="button" className="secondary" aria-pressed={state.insulated}
          onClick={() => set({ ...state, insulated: !state.insulated })}>Yalıtkan bölme</button>
        <button type="button" className="secondary" onClick={() => set(startBridge)}>Başa dön</button>
      </div>
      <p>İki adım ilerle. Bölmeyi yerleştirip geri çek. Sonra B’yi daha sıcak seçip okun yönünü karşılaştır.</p>
      <p className="small muted">Her adım, dengeye kadar aktarılacak enerjinin beşte biri. Adımlar süreyi göstermez. İlk sıcaklıklardan birini değiştirirsen deney baştan başlar.</p>
    </>}
  </figure>;
}
