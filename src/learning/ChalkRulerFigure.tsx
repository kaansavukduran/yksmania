import { useState } from "react";
import {
  chalkRuler, chalkSteps, chalkTip, chalkUnits, clipQuestion, divisionLabel, lengthLabel, numberOnRuler, rulerEnd,
  type ChalkStep, type ChalkUnit,
} from "./chalkRuler";
import "./chalkRuler.css";

type Model = ReturnType<typeof chalkRuler>;
const x = (mm: number) => 50 + mm * 5;

function Ruler({ model }: { model: Model }) {
  const { ticks, step, unit, label, reading } = model;
  const tip = x(chalkTip);
  const low = Math.floor(chalkTip / step) * step;
  const description = chalkTip === low
    ? "Uç, 4 cm çizgisinden sonraki yedinci çizgiyle çakışıyor."
    : `Uç ${lengthLabel(low, unit)} ile ${lengthLabel(low + step, unit)} arasında, ${chalkTip - low < step / 2 ? "soldaki" : "sağdaki"} çizgiye daha yakın.`;
  return <svg role="img" viewBox="0 0 400 194" aria-label={`Sıfırdan başlayan tebeşir. ${description} Bölme aralığı ${divisionLabel(step)}. İşaret ${label}.`}>
    <rect x="1" y="1" width="398" height="192" rx="16" fill="#16474a" />
    <rect x="16" y="96" width="368" height="82" rx="7" fill="#b97a42" />
    <rect x="16" y="92" width="368" height="80" rx="7" fill="#ffe1a4" />
    <rect x="16" y="92" width="368" height="13" rx="5" fill="#fff1c8" />
    {ticks.map(mm => <line key={mm} data-tick={mm} x1={x(mm)} x2={x(mm)} y1="92"
      y2={mm % 10 === 0 ? 124 : mm % 5 === 0 ? 115 : 105}
      stroke="#392e2a" strokeWidth={mm % 10 === 0 ? 3 : 1.6} />)}
    {ticks.filter(mm => mm % 20 === 0).map(mm => <text key={mm} x={x(mm)} y="154"
      fill="#392e2a" fontSize="20" fontWeight="700" textAnchor="middle">{numberOnRuler(mm, unit)}</text>)}
    <g transform={`translate(${x(0)} 0)`}>
      <rect width={tip - x(0)} y="29" height="34" rx="4" fill="#082d32" />
      <rect width={tip - x(0)} y="23" height="34" rx="4" fill="#c0d6d0" />
      <rect width={tip - x(0) - 3} y="23" height="26" rx="4" fill="#fffdf1" />
      <ellipse cx={tip - x(0) - 5} cy="40" rx="5" ry="17" fill="#e7e8dc" />
      <path d="M18 33L85 31L136 34" fill="none" stroke="#dbe6df" strokeWidth="3" strokeLinecap="round" />
      <rect x="31" y="23" width="38" height="34" fill="#e87f52" />
      <rect x="31" y="49" width="38" height="8" fill="#b8553e" />
      <rect x="43" y="23" width="5" height="34" fill="#fff0c8" />
      <rect x="52" y="23" width="5" height="34" fill="#fff0c8" />
    </g>
    {[0, chalkTip].map(mm => <line key={mm} data-guide={mm} x1={x(mm)} x2={x(mm)}
      y1="41" y2="92" stroke="#ffe88a" strokeWidth="2.5" strokeDasharray="5 3" />)}
    <g data-pointer={reading} transform={`translate(${x(reading)} 0)`}>
      <path d="M-13 69H13L0 91Z" fill="#fc794c" stroke="#fffaf0" strokeWidth="2.5" strokeLinejoin="round" />
      <line x1="0" x2="0" y1="92" y2="124" stroke="#aa3210" strokeWidth="3" />
    </g>
  </svg>;
}

function RulerSheet() {
  return <figure className="chalk-ruler" data-mode="sheet">
    <figcaption>Aynı tebeşir, iki farklı okuma</figcaption>
    <div className="ruler-pair">
      {([10, 1] as const).map(step => {
        const model = chalkRuler(step, chalkTip, step === 10 ? "cm" : "mm");
        return <div key={step}>
          <strong>{divisionLabel(step)} aralıklı cetvel ({model.unit})</strong>
          <Ruler model={model} />
          <p>{step === 10 ? "Uç, 4 ile 5 arasında ve 5’e daha yakın. En yakın çizgiyi seçince yaklaşık 5 cm okuruz." :
            "40’tan sonra yedi küçük aralık say. Uç 47 çizgisiyle çakışır."}</p>
          <strong>{model.equivalent}</strong>
        </div>;
      })}
    </div>
    <p>İki okuma arasında 3 mm fark var. 5 cm’yi milimetreye çevirince 50 mm elde ettik. 47 mm’yi okuyabilmek için daha sık bölmeli cetveli kullandık.</p>
  </figure>;
}

function Clip() {
  const [choice, pick] = useState<number>();
  const [checked, check] = useState(false);
  return <div className="ruler-clip">
    <fieldset>
      <legend>{clipQuestion.prompt}</legend>
      {clipQuestion.options.map(({ text }, i) => <button key={text} type="button" className="secondary"
        aria-pressed={choice === i} onClick={() => { pick(i); check(false); }}>{text}</button>)}
    </fieldset>
    <button type="button" disabled={choice === undefined || checked} onClick={() => check(true)}>Dönüşümü kontrol et</button>
    <p role="status">{checked && choice !== undefined && <>
      <strong>{choice === clipQuestion.correct ? "Doğru." : "Bir daha dene."}</strong> {clipQuestion.options[choice].why}
    </>}</p>
  </div>;
}

export default function ChalkRulerFigure({ reference = false }: { reference?: boolean }) {
  const [step, setStep] = useState<ChalkStep>(10);
  const [unit, setUnit] = useState<ChalkUnit>("cm");
  const [marker, setMarker] = useState(30);
  const [checked, check] = useState(false);
  if (reference) return <RulerSheet />;
  const model = chalkRuler(step, marker, unit);
  const move = (mm: number) => { setMarker(mm); check(false); };
  return <figure className="chalk-ruler" data-mode="lesson">
    <figcaption>Üçgeni tebeşirin sağ ucuna en yakın çizgiye kaydır.</figcaption>
    <div className="ruler-pair">
      <fieldset>
        <legend>En küçük bölme</legend>
        {chalkSteps.map(s => <button key={s} type="button" className="secondary" aria-pressed={s === step}
          onClick={() => { if (s !== step) { setStep(s); move(chalkRuler(s, marker, unit).reading); } }}>{divisionLabel(s)}</button>)}
      </fieldset>
      <fieldset>
        <legend>Cetvelin birimi</legend>
        {chalkUnits.map(u => <button key={u} type="button" className="secondary" aria-pressed={u === unit}
          onClick={() => setUnit(u)}>{u}</button>)}
      </fieldset>
    </div>
    <div className="ruler-track">
      <Ruler model={model} />
      <input type="range" min="0" max={rulerEnd} step={step} value={marker}
        aria-label="Okuma işareti" aria-valuetext={model.label} onChange={e => move(e.currentTarget.valueAsNumber)} />
      <div className="ruler-nudge">
        <button type="button" className="secondary" disabled={marker === 0} onClick={() => move(marker - step)}>Bir çizgi sola</button>
        <button type="button" className="secondary" disabled={marker === rulerEnd} onClick={() => move(marker + step)}>Bir çizgi sağa</button>
      </div>
      <p aria-live="polite" aria-atomic="true">İşaret <strong>{model.label}</strong> · Her adım {lengthLabel(step, unit)}</p>
      <button type="button" onClick={() => check(true)} disabled={checked}>Ölçümü kontrol et</button>
      <p aria-live="polite">{checked && model.feedback}</p>
    </div>
    <Clip />
  </figure>;
}
