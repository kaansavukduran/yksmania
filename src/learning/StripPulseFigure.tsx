import { useState } from "react";
import { initialPulse, readPulse } from "./stripPulse";
import { Ribbons, PulseTrack } from "./StripPulseStage";
import "./stripPulse.css";

function Transfer() {
  const [choice, choose] = useState("");
  const correct = "4 cm ve 24 sn";
  return <fieldset>
    <legend>Bu kez 8 ve 12 ile dene</legend>
    <p>En uzun eş parçayı ve aynı anda başlayan iki ritmin ilk ortak tekrarını sırasıyla seç.</p>
    {["4 cm ve 12 sn", "24 cm ve 4 sn", correct].map(item =>
      <button key={item} type="button" className="secondary" aria-pressed={choice === item}
        onClick={() => choose(item)}>{item}</button>)}
    <div role="status" aria-atomic="true">{choice && <p>{choice === correct
      ? "Doğru. 4 cm boyunda 2 ve 3 parça çıkar. 24 saniyede 3 ve 2 aralık tamamlanır."
      : choice === "4 cm ve 12 sn" ? "Boy doğru. 12 saniyede 8 saniyelik ikinci aralık henüz bitmedi."
      : "24 cm iki şeritten de uzun. Parça onların içine sığmalı."}</p>}</div>
  </fieldset>;
}

function Experiment() {
  const [values, set] = useState(initialPulse);
  const row = readPulse(values);
  const slider = (key: "a" | "b" | "size", label: string) => <label>
    {label} · {values[key]}
    <input aria-label={label} type="range" min={1} max={12} step={1} value={values[key]}
      onChange={event => set({ ...values, [key]: event.currentTarget.valueAsNumber,
        beat: key === "size" ? values.beat : 0 })}/>
  </label>;
  return <>
    <fieldset>
      <legend>İki deneyde kullanacağın sayılar</legend>
      {slider("a", "A sayısı")}
      {slider("b", "B sayısı")}
    </fieldset>
    <fieldset className="strip-reading">
      <legend>Şeritleri kes</legend>
      <p>Taralı uç kalmayana kadar boyu değiştir. Tam uyan daha uzun bir parça var mı?</p>
      {slider("size", "Parça boyu (cm)")}
      <Ribbons row={row}/>
      <div role="status" aria-atomic="true"><p>{row.cutting}</p><strong>{row.decision}</strong></div>
      <button type="button" className="secondary" onClick={() => set({ ...values, size: row.cuts.greatest })}>En uzun ortak parçayı seç</button>
      {row.cuts.optimal && <p>Ortak boylar (cm) · {row.divisors.join(", ")}</p>}
    </fieldset>
    <fieldset className="pulse-reading">
      <legend>İki ritmi buluştur</legend>
      <p>A her {values.a} saniyede, B her {values.b} saniyede bir çalıyor. Kesik çizgi şu anı, halkalar o anda çalan davulları gösterir.</p>
      <PulseTrack row={row}/>
      <div role="status" aria-atomic="true"><strong>{row.rhythm}</strong><p>{row.history}</p></div>
      <button type="button" className="secondary" disabled={!row.beat}
        onClick={() => set({ ...values, beat: row.beat - 1 })}>Önceki vuruş</button>
      <button type="button" className="secondary" disabled={row.finished}
        onClick={() => set({ ...values, beat: row.beat + 1 })}>Sonraki vuruş</button>
      <button type="button" className="text-button" onClick={() => set(initialPulse)}>İki deneyi başa al</button>
    </fieldset>
    <Transfer/>
  </>;
}

function Comparison() {
  const first = readPulse(initialPulse);
  const last = readPulse({ ...initialPulse, size: 3, beat: 4 });
  return <>
    <p>2 cm ile B’nin ucunda 1 cm artar. 3 cm ile artan kalmaz.</p>
    {[first, last].map(row => <div className="strip-reading" key={row.size}>
      <Ribbons row={row}/>
      <p>{row.cutting}</p>
      <strong>{row.decision}</strong>
    </div>)}
    <div className="pulse-reading">
      <p>Davulların aralıkları 6 ve 9 saniye. Başlangıçtaki ortak vuruşu tekrar sayma.</p>
      <PulseTrack row={last}/>
      <p>{last.history}</p>
      <strong>{last.rhythm}</strong>
    </div>
  </>;
}

export default function StripPulseFigure({ reference }: { reference?: boolean }) {
  return <figure className="strip-pulse">
    <figcaption>Şeritte eş parçalar, davulda ortak vuruş</figcaption>
    {reference ? <Comparison/> : <Experiment/>}
  </figure>;
}
