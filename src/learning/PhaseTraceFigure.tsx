import { useState } from "react";
import { argonTrace, boilingQuestion, heatStops, lastHeat, phaseStop, waterTrace } from "./phaseTrace";
import "./phaseTrace.css";

const ink = "#193655";
const colors: Record<string, string> = { buz: "#faf7e9", sıvı: "#64c9c5", gaz: "#f5bc74" };

function Water({ stop, frame, still }: { stop: number; frame: number; still?: boolean }) {
  const { particles, temperature, count, note } = waterTrace(stop, frame);
  const first = particles[0];
  const previous = frame ? waterTrace(stop, frame - 1).particles[0] : undefined;
  return <div>
    <svg role="img" viewBox="0 0 360 226" aria-label={`${temperature} °C. ${count}. Halkalı molekülün bulunduğu faz: ${first.kind}.`}>
      <rect x="1" y="1" width="358" height="224" rx="16" fill="#e3eef5" />
      <rect x="12" y="11" width="336" height="204" rx="12" fill="#f9f6e9" stroke={ink} strokeWidth="2" />
      <rect x="20" y="29" width="10" height="152" rx="5" fill="#fff" stroke={ink} strokeWidth="2" />
      <rect data-temperature={temperature} x="22" y={159 - temperature * .8} width="6" height={23 + temperature * .8} fill="#b63826" />
      <circle cx="25" cy="183" r="8" fill="#b63826" stroke={ink} strokeWidth="2" />
      {previous && <line x1={previous.x} x2={first.x} y1={previous.y} y2={first.y} stroke={ink} strokeWidth="2" strokeDasharray="4 4" />}
      {particles.map(({ kind, x, y }, i) => <circle key={i} data-water={kind} cx={x} cy={y} r="10" fill={colors[kind]} stroke={ink} strokeWidth="2" />)}
      {previous && <circle cx={previous.x} cy={previous.y} r="13" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="3 4" />}
      <circle data-tracer={first.kind} cx={first.x} cy={first.y} r="14" fill="none" stroke="#b63826" strokeWidth="3" />
    </svg>
    <div aria-live="polite" aria-atomic="true">
      <p><strong>{temperature} °C</strong> · {count}</p>
      {!still && <><p>Hareket karesi {frame + 1} · Halka {first.kind} bölgesinde.</p><p>{note}</p></>}
    </div>
  </div>;
}

function Plasma({ field }: { field: 1 | -1 }) {
  const right = field === 1;
  const note = `Alan ${right ? "sağa" : "sola"}. Ar⁺ iyonuna ${right ? "sağa" : "sola"}, serbest elektrona ${right ? "sola" : "sağa"} kuvvet etki eder.`;
  return <div>
    <svg role="img" viewBox="0 0 360 226" aria-label={note}>
      <rect x="1" y="1" width="358" height="224" rx="16" fill="#182a45" />
      {argonTrace(field).map(({ x, y, charge, push }, i) => <g key={i} data-species={charge > 0 ? "ion" : charge < 0 ? "electron" : "atom"} transform={`translate(${x} ${y})`}>
        <circle data-charge={charge} r={charge ? 14 : 11} fill={charge > 0 ? "#ffb079" : charge < 0 ? "#6ddbd6" : "#a7b9d2"} />
        {charge !== 0 && <>
          <line x1="-7" x2="7" y1="0" y2="0" stroke={ink} strokeWidth="3" />
          {charge > 0 && <line x1="0" x2="0" y1="-7" y2="7" stroke={ink} strokeWidth="3" />}
          <polygon data-push={push} transform={`scale(${push} 1)`} points="18,-2 31,-2 31,-7 41,0 31,7 31,2 18,2" fill="#fff1b5" />
        </>}
      </g>)}
    </svg>
    <p aria-live="polite"><strong>{note}</strong></p>
    <p>8 nötr atom, 4 pozitif iyon ve 4 serbest elektron var. Toplam yük sıfır. Oklar elektriksel kuvvetin yönünü gösterir.</p>
  </div>;
}

function TraceSheet() {
  return <figure className="phase-trace" data-mode="sheet">
    <figcaption>Erime sırasında termometre ve tanecikler</figcaption>
    <div className="trace-pair">
      <div><strong>Önce</strong><Water stop={1} frame={0} still /></div>
      <div><strong>Isı aldıktan sonra</strong><Water stop={3} frame={0} still /></div>
    </div>
    <p>12 işaretten önce 9’u, sonra 3’ü buzu gösteriyor. Örneğin yarısı eridi. İki karede de buz ve sıvı birlikte bulunduğundan 1 atm’de sıcaklık 0 °C’de kaldı.</p>
    <strong>Ayrı örnek · Argon plazması</strong>
    <Plasma field={-1} />
  </figure>;
}

function Transfer() {
  const [choice, pick] = useState<number>();
  const [checked, check] = useState(false);
  return <div className="trace-transfer">
    <fieldset>
      <legend>{boilingQuestion.prompt}</legend>
      {boilingQuestion.options.map(({ text }, i) => <button type="button" className="secondary" key={text}
        aria-pressed={choice === i} onClick={() => { pick(i); check(false); }}>{text}</button>)}
    </fieldset>
    <button type="button" disabled={choice === undefined || checked} onClick={() => check(true)}>Yanıtı kontrol et</button>
    <p role="status">{checked && choice !== undefined && <>
      <strong>{choice === boilingQuestion.correct ? "Doğru." : "Bir daha dene."}</strong> {boilingQuestion.options[choice].why}
    </>}</p>
  </div>;
}

export default function PhaseTraceFigure({ reference = false }: { reference?: boolean }) {
  const [stop, setStop] = useState(1);
  const [frame, next] = useState(0);
  const [field, orient] = useState<1 | -1>(1);
  const [argon, switchSample] = useState(false);
  if (reference) return <TraceSheet />;
  const change = (index: number) => { setStop(index); next(0); };
  return <figure className="phase-trace" data-mode="lesson">
    <figcaption>İki ayrı örnekte tanecikleri izle.</figcaption>
    <fieldset>
      <legend>Örneği seç</legend>
      <button type="button" className="secondary" aria-pressed={!argon} onClick={() => switchSample(false)}>Saf su</button>
      <button type="button" className="secondary" aria-pressed={argon} onClick={() => switchSample(true)}>Argon plazması</button>
    </fieldset>
    {argon ? <>
      <fieldset>
        <legend>Elektrik alanının yönü</legend>
        {([-1, 1] as const).map(d => <button type="button" className="secondary" key={d} aria-pressed={d === field}
          onClick={() => orient(d)}>{d === 1 ? "Sağa" : "Sola"}</button>)}
      </fieldset>
      <Plasma field={field} />
    </> : <>
      <fieldset>
        <legend>Başlangıç görünümünü seç</legend>
        {heatStops.map(s => <button type="button" key={s.stop} className="secondary" aria-pressed={phaseStop(stop) === s.stop}
          onClick={() => change(s.stop)}>{s.name}</button>)}
      </fieldset>
      <div className="trace-pair">
        <Water stop={stop} frame={frame} />
        <div>
          <div className="trace-actions">
            <button type="button" className="secondary" disabled={stop === 0} onClick={() => change(stop - 1)}>Isı çek</button>
            <button type="button" disabled={stop === lastHeat} onClick={() => change(stop + 1)}>Isı ver</button>
            <button type="button" className="secondary" onClick={() => next(frame + 1)}>Hareketi ilerlet</button>
          </div>
          <p>Isı adımları eşit miktarda enerji aktarmaz. Hareketi ilerlettiğinde sıcaklık ve faz payları korunur.</p>
          <p>Halkalı molekülün önceki yeri kesikli çemberle gösterilir. Çizim şematiktir. Uzaklık ve hız ölçülmez.</p>
        </div>
      </div>
    </>}
    <Transfer />
  </figure>;
}
