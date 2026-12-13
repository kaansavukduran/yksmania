import { useState } from "react";
import { waitingTimes } from "./medianTrack";
import "./medianTrack.css";

const [first, lower, upper, last] = [0, 8, 12, 30].map(waitingTimes);
const X = (x: number) => 41 + 9 * x;
const Y = (y: number) => 184 - 22 * (y - 8);

export function WaitGraph({ row }: { row: ReturnType<typeof waitingTimes> }) {
  const ink = "#1b3445", median = "#006355", mean = "#9b361b";
  return <svg viewBox="0 0 344 263" role="img" fontSize="17" fontWeight="700" fill={ink}
    aria-label={"Beşinci gün " + row.minutes + " dakika. Ortalama " + row.average + ", ortanca " + row.median +
      " dakika. Ortalama yükselir. Ortanca yalnız 8 ile 12 dakika arasında yükselir."}>
    <rect width="344" height="263" rx="12" fill="#faf6eb"/>
    <text x="15" y="23">Süre (dk)</text>
    <rect x={X(8)} y="36" width={X(12) - X(8)} height="170" fill="#d7e7dc"/>
    {[8,10,12,14].map(value => <g key={value}>
      <line x1="41" x2="321" y1={Y(value)} y2={Y(value)} stroke="#9faeb4"/>
      <text x="26" textAnchor="end" y={Y(value)+6}>{value}</text>
    </g>)}
    {[0,5,10,15,20,25,30].map(value => <g key={value}>
      <line x1={X(value)} x2={X(value)} y1="36" y2="207" stroke="#a5b2b8" strokeDasharray="3 4"/>
      <text x={X(value)} textAnchor="middle" y="229">{value}</text>
    </g>)}
    <line x1="41" x2="41" y1="36" y2="206" stroke={ink} strokeWidth="2"/>
    <line x1="41" x2="321" y1="206" y2="206" stroke={ink} strokeWidth="2"/>
    <text x="176" textAnchor="middle" y="253">5. gün (dk)</text>
    <polyline points={[first, lower, upper, last].map(p => X(p.minutes) + "," + Y(p.median)).join(" ")}
      fill="none" stroke={median} strokeWidth="4" strokeLinejoin="round"/>
    <line x1={X(0)} x2={X(30)} y1={Y(first.mean)} y2={Y(last.mean)} stroke={mean} strokeDasharray="8 4" strokeWidth="3"/>
    <line x1={X(row.minutes)} x2={X(row.minutes)} y1="36" y2="206" stroke={ink} strokeWidth="2"/>
    <circle cx={X(row.minutes)} cy={Y(row.mean)} r="10" stroke={mean} fill="none" strokeWidth="3.5"/>
    <polygon transform={"translate(" + X(row.minutes) + " " + Y(row.median) + ")"}
      points="0,-7 7,0 0,7 -7,0" fill={median} stroke="white" strokeWidth="1.5"/>
  </svg>;
}

function Transfer() {
  const [answer, choose] = useState(0);
  return <fieldset>
    <legend>Yeni bir deneme</legend>
    <p>3, 6, 9, 12 ve 15 dakikalık beş sürede 15 yerine 5 yazarsan ortanca kaç dakika olur?</p>
    {[6,7,9].map(item => <button className="secondary" type="button" key={item}
      aria-pressed={item === answer} onClick={() => choose(item)}>{item} dk</button>)}
    <div role="status">{answer > 0 && <p>{answer === 6 ? "Doğru. 3, 5, 6, 9, 12 sıralamasında üçüncü süre 6 dakikadır."
      : answer === 7 ? "35 ÷ 5 = 7 ortalamadır. Ortanca için üçüncü sıraya bak."
      : "9 önceki ortancaydı. 5’i küçükten büyüğe sıraladığın listeye yerleştir."}</p>}</div>
  </fieldset>;
}

export default function MedianTrackFigure({ reference }: { reference?: boolean }) {
  const [minutes, set] = useState(30);
  const row = waitingTimes(reference ? 10 : minutes);
  return <figure className="median-track" data-mode={reference ? "solved" : "try"}>
    <figcaption>Beş gün, beş bekleme süresi</figcaption>
    <p>İlk dört gün 4, 8, 12 ve 16 dakika. Son günü çerçeve, ortancayı alt çizgi gösterir.</p>
    {!reference && <>
      <label>Son gün · {minutes} dk
        <input type="range" min={0} max={30} step={1} value={minutes} aria-label="Son gün"
          aria-valuetext={minutes + " dakika"} onChange={event => set(event.currentTarget.valueAsNumber)}/>
      </label>
      {[30,15,10,5].map(n => <button className="secondary" type="button" key={n}
        aria-pressed={minutes === n} onClick={() => set(n)}>{n} dk</button>)}
    </>}
    <ol aria-label="Sıralı süreler">
      {row.sorted.map((n, i) => <li data-last={i+1 === row.rank} key={i}>{n}</li>)}
    </ol>
    <WaitGraph row={row}/>
    <div role="status" className="median-reading" aria-atomic="true">
      <p>Ortalama (kesik çizgi ve halka) · {row.sum} ÷ 5 = <strong>{row.average} dk</strong></p>
      <p>Ortanca (sürekli çizgi ve baklava) · <strong>{row.median} dk</strong></p>
      <p>Açıklık · {row.sorted[4]} − {row.sorted[0]} = <strong>{row.range} dk</strong></p>
      <p>{row.position} {row.reason}</p>
    </div>
    {reference ? <p>Son gün 30 dk olsaydı halka 14, baklava işareti 12 dakika gösterirdi. 10 dakikada ikisi aynı yerde.</p> : <Transfer/>}
  </figure>;
}
