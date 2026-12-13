import { useState } from "react";
import { gateReading, gateText, initialGates, type Gates } from "./intervalGates";
import { GateStage } from "./GateStage";
import "./intervalGates.css";

function Display({ values, set }: { values: Gates; set?: (values: Gates) => void }) {
  const row = gateReading(values);
  const slider = (key: "low" | "high", title: string, closed: boolean) => set &&
    <input type="range" className={"gate-" + key} min={-4} max={4} step={1}
      aria-label={title} aria-valuetext={gateText(values[key]) + (closed ? " kapalı" : " açık")}
      value={values[key]} onChange={event => set({ ...values, [key]: event.currentTarget.valueAsNumber })}/>;
  return <div className="interval-reading">
    <div className="gate-stage">
      <GateStage row={row}/>
      {slider("low", "Alt sınır", row.lowClosed)}
      {slider("high", "Üst sınır", row.highClosed)}
    </div>
    <div role="status" aria-atomic="true">
      <p><strong>{row.formula} → {row.notation}</strong></p>
      <p>{row.integerList}</p>
      <p>{row.reason}</p>
    </div>
  </div>;
}

function Transfer() {
  const [choice, choose] = useState("");
  const correct = "Yalnız −2";
  return <fieldset>
    <legend>Yeni bir aralıkta dene</legend>
    <p>−2 ≤ x &lt; −1 koşulunu hangi tam sayılar sağlar?</p>
    {["Hiçbiri", correct, "−2 ve −1"].map(item =>
      <button type="button" key={item} className="secondary" aria-pressed={choice === item}
        onClick={() => choose(item)}>{item}</button>)}
    <div role="status" aria-atomic="true">{choice && <p>{choice === correct
      ? "Doğru. −2 eşitlik sayesinde içeride. −1 açık uç ve aralarında başka tam sayı yok."
      : choice === "Hiçbiri" ? "Alt sınırda eşitlik var. x yerine −2 yazıp iki koşula da bak."
      : "Üst sınırı kontrol et. −1 < −1 doğru mu?"}</p>}</div>
  </fieldset>;
}

function Experiment() {
  const [values, set] = useState(initialGates);
  return <>
    <p>Alt ve Üst satırlarındaki daireleri sürükle veya ok tuşlarıyla taşı. Ortadaki satırda iki koşulun kesişimini izle.</p>
    <div className="gate-ends">
      <label><input type="checkbox" checked={values.lowClosed}
        onChange={event => set({ ...values, lowClosed: event.currentTarget.checked })}/>Alt sınırı dahil et</label>
      <label><input type="checkbox" checked={values.highClosed}
        onChange={event => set({ ...values, highClosed: event.currentTarget.checked })}/>Üst sınırı dahil et</label>
    </div>
    <Display values={values} set={set}/>
    <button type="button" className="secondary" onClick={() => set({ ...values, high: values.low })}>Sınırları çakıştır</button>
    <button type="button" className="text-button" onClick={() => set(initialGates)}>İlk aralığa dön</button>
    <Transfer/>
  </>;
}

export default function IntervalGatesFigure({ reference }: { reference?: boolean }) {
  return <figure className="interval-gates">
    <figcaption>İki koşulun kesişimi</figcaption>
    {reference ? <>
      <p>Her iki uç açıkken 0 ve 1 dışarıda kalır. Ortadaki koyu çizgi çözüm kümesini gösterir.</p>
      <Display values={initialGates}/>
      <p>Üst sınır kapandığında 1 eklenir. Aradaki sayılar değişmez.</p>
      <Display values={{ ...initialGates, highClosed: true }}/>
    </> : <Experiment/>}
  </figure>;
}
