import { useState } from "react";
import {
  crateHoist, curtainQuestion, hoistA, hoistDistance, hoistForce, hoistTimes, type HoistTime,
} from "./crateHoist";
import "./crateHoist.css";

type Model = ReturnType<typeof crateHoist>;
const ink = "#192e49";
const paint = ["#ed9254", "#53bdb0"];
const floor = (m: number) => 285 - 42 * m;

function Harbour({ model }: { model: Model }) {
  const { a, b, elapsed } = model;
  return <svg role="img" viewBox="0 -9 360 326" className="hoist-scene"
    aria-label={`Geçen süre ${elapsed} saniye. ${a.label}. ${b.label}. İşareti geçen kasa son karede kalır.`}>
    <rect x="1" y="-8" width="358" height="324" rx="14" fill="#e2f3f5" />
    <circle cx="319" cy="81" r="18" fill="#ffd783" />
    <path d="M2 205H29V172L67 196V177L110 208V280H2Z" fill="#bfdae1" />
    <path d="M235 195H262V157H299V214H330V176H358V280H235Z" fill="#bfdae1" />
    <rect x="2" y="252" width="356" height="35" fill="#9dcbda" />
    <rect x="14" y="40" width="332" height="12" rx="4" fill={ink} />
    <rect x="14" y="285" width="332" height="11" rx="3" fill={ink} />
    <rect x="151" y="78" width="58" height="224" rx="8" fill="#fffdf4" />
    {Array.from({ length: hoistDistance + 1 }, (_, m) => <g key={m}>
      <line x1="14" x2="151" y1={floor(m)} y2={floor(m)} stroke={ink} strokeWidth="1.7" strokeDasharray="5 5" />
      <line x1="209" x2="346" y1={floor(m)} y2={floor(m)} stroke={ink} strokeWidth="1.7" strokeDasharray="5 5" />
      <text x="180" y={floor(m) + 6} fontSize="18" fontWeight="700" textAnchor="middle" fill={ink}>{m} m</text>
    </g>)}
    {[a, b].map((run, i) => <g key={run.name} transform={`translate(${i ? 280 : 80} 0)`}>
      <text x="0" y="28" fontSize="20" textAnchor="middle" fontWeight="700" fill={ink}>{run.name} · {run.seconds} s</text>
      <line data-rope={run.name} x1="0" x2="0" y1="0" y2="1" stroke={ink} strokeWidth="4"
        transform={`translate(0 46) scale(1 ${floor(run.rise) - 52 - 46})`} />
      <circle cx="0" cy="46" r="10" fill={paint[i]} stroke={ink} strokeWidth="3" />
      <g data-crate={run.name} transform={`translate(0 ${floor(run.rise)})`}>
        <path d="M-30 -33L0 -52L30 -33" fill="none" stroke={ink} strokeWidth="3" />
        <circle cx="0" cy="-52" r="5" fill="#fffdf4" stroke={ink} strokeWidth="3" />
        <rect x="-42" y="-34" width="84" height="34" rx="3" stroke={ink} strokeWidth="3" fill={paint[i]} />
        {[-29, -17, 17, 29].map(pos => <line key={pos} x1={pos} x2={pos} y1="-28" y2="-6" stroke={ink} opacity=".45" strokeWidth="3" />)}
        <path d="M-10 -18L0 -28L10 -18H4V-7H-4V-18Z" fill={ink} />
      </g>
    </g>)}
  </svg>;
}

function Records({ model }: { model: Model }) {
  return <div className="hoist-records" aria-live="polite" aria-atomic="true">
    {[model.a, model.b].map(run => <p key={run.name}>
      <strong>{run.label}</strong>{run.done && ` · Son kare (${run.seconds} s)`}
    </p>)}
  </div>;
}

function Result({ model }: { model: Model }) {
  const { a, b, total } = model;
  return <div className="hoist-result">
    <p>Her iki geçişte ipin yaptığı iş <strong>{hoistForce} N × {hoistDistance} m = {total} J</strong>. Ağırlık −{total} J iş yapar. Net iş sıfırdır. Kasanın kinetik enerjisi her geçişte sabit kalır.</p>
    <p><strong>İpin ortalama gücü</strong></p>
    {[a, b].map((run, i) => <div key={run.name}>
      <strong>{run.name} · {total} J ÷ {run.seconds} s = {run.power} W</strong>
      <svg role="img" className="hoist-work" viewBox="0 0 320 66"
        aria-label={`${run.name} kaydı. ${run.seconds} saniyenin her birinde ${run.power} J iş yapılır. Toplam ${total} J.`}>
        {Array.from({ length: run.seconds }, (_, j) => <rect key={j} data-second={j + 1}
          x={1 + j * 39} width="39" height={run.power / 2} y={64 - run.power / 2}
          fill={paint[i]} stroke={ink} strokeWidth="1.5" />)}
      </svg>
    </div>)}
    <p>Her sütun bir saniyeyi, yüksekliği o saniyedeki gücü gösterir. Sütunların toplam alanı yapılan işi verir. İki kayıtta bu alan eşit. <strong>{model.comparison}</strong></p>
  </div>;
}

function Curtain() {
  const [choice, pick] = useState<number>();
  const [checked, check] = useState(false);
  return <div className="hoist-curtain">
    <fieldset>
      <legend>{curtainQuestion.prompt}</legend>
      {curtainQuestion.options.map(({ text }, i) => <button type="button" key={text} className="secondary"
        aria-pressed={choice === i} onClick={() => { pick(i); check(false); }}>{text}</button>)}
    </fieldset>
    <button type="button" disabled={choice === undefined || checked} onClick={() => check(true)}>Yanıtı kontrol et</button>
    <p role="status">{checked && choice !== undefined && <>
      <strong>{choice === curtainQuestion.correct ? "Doğru." : "Bir daha dene."}</strong> {curtainQuestion.options[choice].why}
    </>}</p>
  </div>;
}

export default function CrateHoistFigure({ reference = false }: { reference?: boolean }) {
  const [seconds, choose] = useState<HoistTime>(2);
  const [elapsed, seek] = useState(2);
  const model = crateHoist(seconds, elapsed);
  if (reference) return <figure className="crate-hoist" data-mode="sheet">
    <figcaption>İlk iki saniyede yapılan işle toplam işi karşılaştır.</figcaption>
    <div className="hoist-pair">
      <div>
        <Harbour model={model} />
        <Records model={model} />
        <p>İkinci saniyenin sonunda A’da 2 m, B’de 4 m yol alındı. B’nin kaydı bitti. A’da ip 2 m daha çekecek.</p>
      </div>
      <Result model={model} />
    </div>
  </figure>;
  return <figure className="crate-hoist" data-mode="lesson">
    <figcaption>Kasanın alt kenarını izle. Her kayıt 4 m çizgisinde donar.</figcaption>
    <fieldset>
      <legend>B geçişinin süresi</legend>
      {hoistTimes.map(s => <button type="button" className="secondary" key={s} aria-pressed={s === seconds}
        onClick={() => { choose(s); seek(Math.min(elapsed, Math.max(hoistA, s))); }}>{s} s</button>)}
    </fieldset>
    <div className="hoist-pair">
      <Harbour model={model} />
      <div>
        <label>Geçen süre · {elapsed} s
          <input type="range" aria-label="Geçen süre" aria-valuetext={elapsed + " saniye"} min={0} max={model.end}
            value={elapsed} step={1} onChange={e => seek(e.currentTarget.valueAsNumber)} />
        </label>
        <div className="hoist-buttons">
          <button type="button" className="secondary" disabled={!elapsed} onClick={() => seek(0)}>Başa dön</button>
          <button type="button" disabled={model.finished} onClick={() => seek(elapsed + 1)}>1 s ilerle</button>
          <button type="button" className="secondary" disabled={model.finished} onClick={() => seek(model.end)}>Son kareye git</button>
        </div>
        <p>Yükselme ve ipin o ana dek yaptığı iş</p>
        <Records model={model} />
        {!model.finished && <p>İki kaydı da bitir. Aynı 4 m boyunca yapılan işleri ve ortalama güçleri karşılaştır.</p>}
      </div>
    </div>
    {model.finished && <Result model={model} />}
    <Curtain />
  </figure>;
}
