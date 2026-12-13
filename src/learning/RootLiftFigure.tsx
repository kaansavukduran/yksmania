import { useState } from "react";
import { rootLift, signed } from "./rootLift";
import "./rootLift.css";

function Plot({ h, k }: { h: number; k: number }) {
  const model = rootLift(h, k);
  const x = (n: number) => 180 + 32 * n;
  const y = (n: number) => 184 - 30 * n;
  const halfWidth = Math.sqrt(5 - k);
  const tickValues = [-4, -2, 0, 2, 4];
  const vertex = "(" + signed(h) + ", " + signed(k) + ")";
  return <div className="lift-plot">
    <strong>y = {model.formula}</strong>
    <svg viewBox="0 0 360 354" role="img"
      aria-label={"Tepe noktası " + vertex + ". Turuncu halkalar x eksenindeki kökleri gösteriyor. " + model.solution}>
      <rect x="1" y="1" width="358" height="352" rx="18" fill="#f5f3eb"/>
      <g stroke="#cbcbd2">
        {tickValues.map(i => <g key={i}>
          <line x1={x(i)} x2={x(i)} y1="34" y2="310" />
          <line x1="43" x2="321" y1={y(i)} y2={y(i)} />
        </g>)}
      </g>
      <g stroke="#353c49" strokeWidth="2">
        <line x1="42" x2="320" y1={y(0)} y2={y(0)} />
        <line x1={x(0)} x2={x(0)} y1="35" y2="312" />
      </g>
      <g fill="#222d46" fontSize="17" textAnchor="middle">
        {tickValues.map(i => <g key={i}>
          <text x={x(i)} y="337">{signed(i)}</text>
          <text x="20" y={y(i)+5}>{signed(i)}</text>
        </g>)}
        <text x="339" y="189">x</text>
        <text x="180" y="22">y</text>
      </g>
      <line x1={x(h)} x2={x(h)} y1="35" y2="310" stroke="#703d82" strokeWidth="2" strokeDasharray="5 6" />
      <path d={`M${x(h-halfWidth)} 34 Q${x(h)} ${y(2*k-5)} ${x(h+halfWidth)} 34`}
        fill="none" stroke="#0b6865" strokeWidth="4" strokeLinecap="round"/>
      <rect x={x(h)-5} y={y(k)-5} width="10" height="10" fill="#703d82" />
      {model.roots.map(r => <circle data-root={r} key={r} cx={x(r)} cy={y(0)} r="9" stroke="#b13913" strokeWidth="4" fill="none"/>)}
    </svg>
    <p>Kare tepeyi gösterir. Tepe {vertex}. Halkalar x eksenindeki kökleri gösterir.</p>
    <div role="status">
      <strong>{model.isolation}</strong>
      <p>{model.solution}</p>
      <p>Δ = −4k = {signed(model.delta)}. {k < 0 ? "Eğri ekseni iki yerde keser." : k === 0
        ? "Tepe eksene değer." : "Eğri eksenin üstünde kalır."}</p>
    </div>
  </div>;
}

function Lift({ reference, shift }: { reference?: boolean; shift: boolean }) {
  const [h, select] = useState(shift ? -1 : 1);
  const [k, raise] = useState(-4);
  return <figure className="root-lift">
    <figcaption>{shift ? "Simetri doğrusunun iki yanındaki kökler" : "Tepeyi kaldır, halkaları izle"}</figcaption>
    {reference ? <div className="lift-examples">
      <Plot h={1} k={-4} />
      {shift ? <Plot h={-1} k={-4} /> : <Plot h={1} k={0} />}
    </div> : <>
      <div role="group" aria-label="Tepe noktasının yatay konumu">
        {[-1,0,1].map(t => <button type="button" key={t} className="secondary" aria-pressed={h===t} onClick={() => select(t)}>
          h = {signed(t)}
        </button>)}
      </div>
      <label>Tepe yüksekliği k = {signed(k)}
        <input type="range" aria-label="Tepe yüksekliği" min="-4" max="2" step="1" value={k} onChange={e => raise(e.currentTarget.valueAsNumber)}/>
      </label>
      <Plot h={h} k={k} />
    </>}
    <details>
      <summary>Δ neden yalnız yüksekliğe bağlı?</summary>
      <p>Δ, diskriminantın simgesidir. y = ax² + bx + c için Δ = b² − 4ac olur. Bu ailede y = (x − h)² + k ifadesini açınca a = 1, b = −2h ve c = h² + k bulunur.</p>
      <p>Δ = (−2h)² − 4(h² + k) = −4k. Yatay konum değişse de kök sayısı aynı kalır.</p>
    </details>
  </figure>;
}

export const RootLiftFigure = (props: { reference?: boolean }) => <Lift {...props} shift={false} />;
export const ShiftLiftFigure = (props: { reference?: boolean }) => <Lift {...props} shift />;
