import { useState } from "react";
import { guyWire, sideFeedback, wireSizes, type WireCorner, type WireReading, type WireSide } from "./guyWire";
import "./guyWire.css";

const ink = "#203649";

export function Mast({ row, reveal }: { row: WireReading; reveal: boolean }) {
  const { corner, lengths, opposite, adjacent } = row;
  const x = 46, y = 221, dx = 15 * lengths.AB, dy = 15 * lengths.BC;
  const end = x + dx, top = y - dy;
  const cos = lengths.AB / lengths.AC, sin = lengths.BC / lengths.AC;
  const color = (side: WireSide) => !reveal ? ink : side === opposite ? "#a1361f" : "#006358";
  const alt = "B’de dik açı. Seçilen açı " + corner + ". Yatay zemin AB " + lengths.AB +
    " m, düşey direk BC " + lengths.BC + " m, gergin halat AC " + lengths.AC + " m.";
  return <svg role="img" aria-label={alt + (reveal ? " Karşı " + opposite + ", komşu dik kenar " + adjacent + "." : "")}
    viewBox="0 0 360 272" fill={ink} fontSize="19" textAnchor="middle" fontWeight="700">
    <rect x="1" y="1" width="358" height="270" rx="14" fill="#eef4ef"/>
    <rect x="1" y={y} width="358" height="37" fill="#f5e4c6"/>
    <path d="M1 221H359" stroke="#838178" strokeWidth="2"/>
    {Array.from({length: 21}, (_, i) => <line key={i} x1={x + 15*i} x2={x + 15*i}
      y1={y+37} y2={y + (i % 4 ? 42 : 47)} stroke={ink} strokeWidth={i % 4 ? 1 : 2}/>)}
    <rect x={end-13} y={y+2} width="26" height="10" rx="2" fill="#536677"/>
    <rect x={x-11} y={y+2} width="22" height="9" rx="2" fill="#536677"/>
    <rect x={end-6} y={top} width="12" height={dy} fill="#8baab7"/>
    <rect x={end+3} y={top} width="2" height={dy} fill="#d5e9ef"/>
    {corner === "A"
      ? <path d={`M${x} ${y}h36A36 36 0 0 0 ${x+36*cos} ${y-36*sin}Z`} fill="#ffb063" stroke="#893b19" strokeWidth="2"/>
      : <path d={`M${end} ${top}v32A32 32 0 0 1 ${end-32*cos} ${top+32*sin}Z`} fill="#ffb063" stroke="#893b19" strokeWidth="2"/>}
    <path d={`M${end-18} ${y}v-18h18`} stroke={ink} strokeWidth="2" fill="none"/>
    <line data-edge="AB" x1={x} y1={y} x2={end} y2={y} stroke={color("AB")} strokeWidth="4"/>
    <line data-edge="BC" x1={end} y1={y} x2={end} y2={top} stroke={color("BC")} strokeWidth="4"/>
    <line data-edge="AC" x1={x} y1={y} x2={end} y2={top} stroke={ink} strokeWidth="3"/>
    <g transform={`translate(${x + dx/2} ${y - dy/2}) rotate(${-Math.atan2(dy,dx)*180/Math.PI})`}>
      <rect x="-15" y="-5" width="30" height="10" rx="4" fill="#e2b16c" stroke={ink} strokeWidth="2"/>
      <rect x="-10" y="-2" width="20" height="4" rx="2" fill="#705138"/>
    </g>
    {[ [x,y], [end,top] ].map(([cx,cy]) => <g key={cx}>
      <circle cx={cx} cy={cy} r="6" fill="#ecc481" stroke={ink} strokeWidth="2"/>
      <circle cx={cx} cy={cy} r="2.3" fill={ink}/>
    </g>)}
    <text x={x-21} y={y-9}>A</text>
    <text x={end+24} y={y+23}>B</text>
    <text x={end} y={top-14}>C</text>
    <text x={x+dx/2} y={y+26} fill={color("AB")}>{lengths.AB} m</text>
    <text x={end+17} y={y-dy/2+6} textAnchor="start" fill={color("BC")}>{lengths.BC} m</text>
    <text x={x+dx/2-34*sin} y={y-dy/2-34*cos+6}>{lengths.AC} m</text>
  </svg>;
}

function Ratios({ row }: { row: WireReading }) {
  return <>
    <p>{sideFeedback(row, row.opposite)}</p>
    <table>
      <caption>{row.corner} açısı için oranlar</caption>
      <thead><tr><th scope="col">Oran</th><th scope="col">Kenarlar</th><th scope="col">Ölçüm</th><th scope="col">Sade hâli</th></tr></thead>
      <tbody>{row.ratios.map(r => <tr key={r.name}><th scope="row">{r.name}</th><td>{r.sides}</td><td>{r.value}</td><td>{r.reduced}</td></tr>)}</tbody>
    </table>
  </>;
}

export default function GuyWireFigure({ reference }: { reference?: boolean }) {
  const [corner, pick] = useState<WireCorner>("A");
  const [size, resize] = useState(2);
  const [choice, choose] = useState<WireSide>();
  const row = guyWire(corner, size);
  const reveal = choice === row.opposite;
  return <figure className="guy-wire" data-mode={reference ? "paper" : "explore"}>
    <figcaption>Direğin tepesinden ve zeminden bak</figcaption>
    <p>AB yatay zemin, BC düşey direk, AC gergin halat. Yay, seçilen açıyı gösterir.</p>
    {reference ? <>
      {(["A","C"] as const).map(point => {
        const sample = guyWire(point, 2);
        return <div key={point} className="wire-sample">
          <Mast row={sample} reveal/><Ratios row={sample}/>
        </div>;
      })}
      <p>Direk 6 m’den 12 m’ye, zemin uzaklığı 8 m’den 16 m’ye ve halat 10 m’den 20 m’ye çıkarsa sin A yine 12/20 = 3/5 olur.</p>
    </> : <>
      <fieldset><legend>Dar açı</legend>
        {(["A","C"] as const).map(point => <button type="button" key={point} className="secondary"
          aria-pressed={point === corner} onClick={() => { pick(point); choose(undefined); }}>{point} açısı</button>)}
      </fieldset>
      <fieldset><legend>Açı sabitken direk boyu</legend>
        {wireSizes.map(k => <button type="button" key={k} className="secondary"
          aria-pressed={size === k} onClick={() => resize(k)}>{guyWire(corner, k).lengths.BC} m</button>)}
      </fieldset>
      <Mast row={row} reveal={reveal}/>
      <fieldset><legend>{corner} açısının karşısı hangi kenar?</legend>
        {(["AB","BC","AC"] as const).map(side => <button type="button" key={side} className="secondary"
          aria-pressed={choice === side} onClick={() => choose(side)}>{side}</button>)}
      </fieldset>
      <div role="status" aria-atomic="true">
        {choice && (reveal ? <><strong>Doğru.</strong><Ratios row={row}/><p>Payı ve paydayı {size} ile sadeleştir. Direk boyunu değiştirip son sütunu izle.</p></>
          : <p>{sideFeedback(row, choice)}</p>)}
      </div>
    </>}
  </figure>;
}
