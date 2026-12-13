import { useState } from "react";
import { anchors, readRuler, rulerTask, signed } from "./movingZero";
import { SlidingRuler } from "./SlidingRuler";
import "./movingZero.css";

function Readings({ shift }: { shift: number }) {
  const view = readRuler(shift);
  return <div className="ruler-reading">
    <SlidingRuler view={view} />
    <div aria-live="polite" aria-atomic="true">
      <p><strong>A = {signed(view.left)} · B = {signed(view.right)}</strong></p>
      <p>Doğrudan uzaklık<br /><b>{view.distance}</b></p>
      <p>Sıfıra uğrayan yol<br /><b>{view.viaZero}</b></p>
      <p>{view.explanation}</p>
    </div>
  </div>;
}

function NewMarks() {
  const [answer, setAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  return <div className="ruler-practice">
    <p><strong>Özgün alıştırma</strong></p>
    <fieldset><legend>{rulerTask.prompt}</legend>
      <div className="ruler-actions">{rulerTask.options.map((option, index) =>
        <button type="button" className="secondary" key={option.label} aria-pressed={answer === index}
          onClick={() => { setAnswer(index); setChecked(false); }}>{option.label}</button>
      )}</div>
    </fieldset>
    <button type="button" className="primary" disabled={answer === null} onClick={() => setChecked(true)}>Yanıtımı kontrol et</button>
    <div role="status" aria-atomic="true">{checked && answer !== null && <p>
      <strong>{answer === rulerTask.correct ? "Doğru." : "Yeniden incele."}</strong> {rulerTask.options[answer].why}
    </p>}</div>
  </div>;
}

function Measure() {
  const [shift, setShift] = useState(0);
  const movement = shift === 0 ? "Başlangıçta" : Math.abs(shift) + (shift < 0 ? " birim solda" : " birim sağda");
  return <>
    <label>Cetvelin sıfırı · <b>{movement}</b>
      <input type="range" min={anchors.low} max={anchors.high} step="1" value={shift}
        aria-label="Cetvelin sıfırı" aria-valuetext={movement} onChange={e => setShift(Number(e.currentTarget.value))} />
    </label>
    <div className="ruler-actions">
      <button type="button" className="secondary" disabled={shift === anchors.low} onClick={() => setShift(shift - 1)}>1 birim sola</button>
      <button type="button" className="secondary" disabled={shift === anchors.high} onClick={() => setShift(shift + 1)}>1 birim sağa</button>
    </div>
    <Readings shift={shift} />
    <div className="ruler-actions">
      <button type="button" className="secondary" onClick={() => setShift(0)}>Başlangıca dön</button>
      <button type="button" className="secondary" onClick={() => setShift(anchors.a)}>Sıfırı A’ya getir</button>
      <button type="button" className="secondary" onClick={() => setShift(anchors.b + 2)}>B’nin 2 birim sağına getir</button>
    </div>
    <NewMarks />
  </>;
}

export default function MovingZeroFigure({ reference = false }: { reference?: boolean }) {
  return <figure className="moving-zero">
    <figcaption>Üstte sabit A ve B işaretleri, altta her birinden sıfıra uzanan iki çizgi var.</figcaption>
    {reference ? <>
      <h3>Cetvel başlangıçta</h3>
      <Readings shift={0} />
      <h3>Cetvel 6 birim sağda</h3>
      <Readings shift={6} />
    </> : <Measure />}
  </figure>;
}
