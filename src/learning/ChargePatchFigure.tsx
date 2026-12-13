import { useId, useState } from "react";
import { chargePatch, samples, trials, type Sample, type Trial } from "./chargePatch";
import "./chargePatch.css";

export function ChargeSketch({ sample, trial }: { sample: Sample; trial: Trial }) {
  const id = useId();
  const row = chargePatch(sample, trial);
  return <div className="charge-reading">
    <strong>{sample}</strong>
    <svg viewBox="-158 -117 316 267" role="img" aria-label={`${sample}. ${row.entry} ${row.result}`}>
      <defs>
        <radialGradient id={id} cx=".32" cy=".24" r=".82">
          <stop stopColor="#fff"/>
          <stop offset=".48" stopColor={row.metal ? "#b4dce2" : "#ffcd92"}/>
          <stop offset="1" stopColor={row.metal ? "#6198aa" : "#d18768"}/>
        </radialGradient>
      </defs>
      <rect x="-158" y="-117" width="316" height="267" rx="12" fill="#fbf5ea"/>
      <g stroke="#26394e" strokeWidth="2">
        <path d="M-10 92H10V123H-10Z" fill="#e2ebef"/>
        <rect x="-57" y="123" width="114" height="12" rx="4" fill="#adc1be"/>
        <circle r="96" fill={`url(#${id})`}/>
        <path d="M0 -96V96" strokeDasharray="4 5" opacity=".65"/>
      </g>
      {row.marks.length > 0 && <path data-entry={trial} transform={trial === trials[1] ? "scale(-1 1)" : undefined}
        d="M116 0L140 -13V13Z" fill="#91375b"/>}
      {row.marks.map(({ x, y }, i) => <g key={i} transform={`translate(${x} ${y})`} data-side={x < 0 ? "left" : "right"}>
        <circle r="11" fill="#143b68" stroke="#fff" strokeWidth="1.6"/>
        <path d="M-5 0H5" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
      </g>)}
    </svg>
    <p><strong>Sol yarı {row.left} · Sağ yarı {row.right}</strong></p>
    <p>{row.entry} {row.result}</p>
  </div>;
}

function ShapeCheck() {
  const [answer, choose] = useState("");
  const options = ["Her yerde eşittir", "Sivri uçta artabilir", "Yalnız temas yerinde kalır"];
  return <fieldset>
    <legend>Küre yerine sivri uçlu bir metal parça yükleniyor. Dengedeki yüzey yük yoğunluğu için hangisi doğru?</legend>
    {options.map(name => <button key={name} className="secondary" type="button"
      aria-pressed={answer === name} onClick={() => choose(name)}>{name}</button>)}
    <div role="status">{answer && <p>{answer === options[1]
      ? "Doğru. Sivri uç çevresinde aynı büyüklükteki yüzeye daha çok yük düşebilir."
      : answer === options[0] ? "Düzgün küredeki simetriyi düşün. Sivri ucun biçimi diğer bölgelerle aynı mı?"
        : "Bu parça iletken. Elektronların temas bölgesinden ayrılmasını ne engelleyebilir?"}</p>}</div>
  </fieldset>;
}

export default function ChargePatchFigure({ reference }: { reference?: boolean }) {
  const [sample, select] = useState<Sample>(samples[0]);
  const [trial, set] = useState<Trial>(trials[1]);
  return <figure className="charge-patch" data-mode={reference ? "solved" : "try"}>
    <figcaption>Yük hangi yarıda?</figcaption>
    <p>Her denemede başlangıçta nötr bir küre kullanılır. Üçgen elektronların verildiği tarafı gösterir. Her eksi işareti aynı miktarda fazla yükü temsil eder.</p>
    {reference ? <div className="charge-pair">
      {samples.map(s => <ChargeSketch key={s} sample={s} trial={trials[1]}/>)}
    </div> : <>
      <fieldset><legend>Malzeme</legend>
        {samples.map(s => <button key={s} type="button" className="secondary"
          aria-pressed={sample === s} onClick={() => select(s)}>{s}</button>)}
      </fieldset>
      <fieldset><legend>Deney</legend>
        {trials.map(t => <button key={t} type="button" className="secondary"
          aria-pressed={trial === t} onClick={() => set(t)}>{t}</button>)}
      </fieldset>
      <div role="status" aria-atomic="true"><ChargeSketch sample={sample} trial={trial}/></div>
      <ShapeCheck/>
    </>}
  </figure>;
}
