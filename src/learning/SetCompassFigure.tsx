import { useState } from "react";
import { ModelNumber } from "./ModelNumber";
import { axisX, compassTip, divisors, fractionPoint, pointSummary, rootPoint, roots, type Location } from "./setCompass";
import "./setCompass.css";

const origin = 180, baseline = 126, unit = 40;
const scale = Array.from({length: 9}, (_, i) => i - 4);

function Sweep({ triangle, progress }: { triangle: NonNullable<Location["triangle"]>; progress: number }) {
  const tip = compassTip(triangle, progress);
  const x = axisX(tip.x), y = baseline - unit*tip.y;
  const top = baseline - unit*triangle.height;
  const radius = unit*triangle.length;
  return <>
    <path d={"M180 126H220V" + top + "Z"} fill="#c3dad1" stroke="#315462" strokeWidth="2" />
    <path d="M211 126V117H220" />
    <path d={"M220 " + top + "A" + radius + " " + radius + " 0 0 1 " + axisX(triangle.length) + " 126"}
      stroke="#4b6684" strokeDasharray="3 4" />
    <g fill="#1d3548" stroke="none" fontSize="19" textAnchor="start">
      <text x="233" y={top - 7}>{triangle.heightLabel}</text>
    </g>
    <path d={"M230 " + (top - 10) + "L220 " + top} strokeWidth="1.5" />
    <line x1={origin} y1={baseline} x2={x} y2={y} stroke="#a34226" strokeWidth="4"/>
    <circle cx={origin} cy={baseline} r="5" fill="#fff6ce" />
    <circle data-tip="true" data-point={progress === 100 ? "true" : undefined} cx={x} cy={y} r="6" fill="#ffaf4e" />
  </>;
}

function Axis({ point, progress }: { point: Location; progress: number }) {
  const { value, parts = 1, triangle } = point;
  const placed = value !== null && (!triangle || progress === 100);
  const label = triangle && !placed ? "Pergel dönüşü yüzde " + progress + ". " : "";
  return <svg className="set-compass-axis" viewBox={triangle ? "0 0 360 170" : "0 47 360 123"}
    role="img" aria-label={label + pointSummary(point)} stroke="#27384f" strokeWidth="2" strokeLinecap="round" fill="none">
    <rect x="1" y={triangle ? 1 : 48} width="358" height={triangle ? 168 : 121} rx="10" fill="#faf3df" />
    <path d="M7 126H353M15 121L7 126L15 131M345 121L353 126L345 131" />
    {scale.map(tick => <g key={tick} transform={"translate(" + axisX(tick) + " 126)"}>
      <path d="M0 -8V8"/>
      <text x="0" y="31" fontSize="19" textAnchor="middle"
        stroke="none" fill="#27384f">{String(tick).replace("-", "−")}</text>
      {tick !== 4 && Array.from({length: parts - 1}, (_, i) => <path key={i} strokeWidth="1.5"
        d={"M" + unit*(i+1)/parts + " -4v8"}/>)}
    </g>)}
    {triangle && <Sweep triangle={triangle} progress={progress} />}
    {!triangle && value !== null && <>
      <line x1={origin} y1={baseline} x2={axisX(value)} y2={baseline} strokeWidth="4" stroke="#ad492c" />
      <circle data-point="true" cx={axisX(value)} cy={baseline} r="6" fill="#ffaf4e" />
    </>}
    {!triangle && value !== null && <path stroke="#a34226" fill="#ca542a" transform={"translate(" + axisX(value) + " 0)"}
      d="M-8 93H8L0 109Z" />}
    <text x="22" y={triangle ? 46 : 82} fill="#203c54" stroke="none" fontSize="24" fontWeight="bold">{point.expression}</text>
  </svg>;
}

function Report({ point, progress = 100 }: { point: Location; progress?: number }) {
  return <>
    <Axis point={point} progress={progress} />
    <p className="set-compass-result" aria-live="polite">{pointSummary(point)}</p>
    <ol>{point.steps.map(step => <li key={step}>{step}</li>)}</ol>
  </>;
}

const worked = () => [fractionPoint(-7, 2), fractionPoint(0, 3), rootPoint(2), rootPoint(3), rootPoint(5),
  rootPoint(9), fractionPoint(1, 0), rootPoint(-4)];

function Trial() {
  const [answer, choose] = useState("");
  const result = answer === "√2" ? "Doğru. 1,41² = 1,9881 < 2. İki sayı da pozitif olduğundan √2 daha sağda."
    : answer === "Aynı nokta" ? "1,41 yuvarlanmış bir değer. Karesi tam olarak 2 mi?"
    : "1,41’in karesini 2 ile karşılaştır. Hangisi daha büyük?";
  return <fieldset><legend>1,41 ile √2’den hangisi daha sağda?</legend>
    {["1,41", "√2", "Aynı nokta"].map(name => <button key={name} type="button" className="secondary"
      aria-pressed={answer === name} onClick={() => choose(name)}>{name}</button>)}
    <div role="status">{answer && result}</div>
  </fieldset>;
}

export default function SetCompassFigure({ reference = false }: { reference?: boolean }) {
  const [mode, setMode] = useState("Kesir");
  const [numerator, setNumerator] = useState(3);
  const [divisor, setDivisor] = useState<(typeof divisors)[number]>(2);
  const [radicand, setRadicand] = useState<(typeof roots)[number]>(2);
  const [progress, rotate] = useState(0);
  const point = mode === "Kesir" ? fractionPoint(numerator, divisor) : rootPoint(radicand);
  return <figure className="set-compass">
    <figcaption>Bir doğru, iki ölçme yolu</figcaption>
    {reference ? worked().map(p => <div key={p.expression} className="set-compass-worked">
      <Report point={p} />
    </div>) : <>
      <fieldset><legend>Doğruya ne yerleştireceksin?</legend>
        {["Kesir", "Karekök"].map(name => <button type="button" className="secondary" aria-pressed={mode === name}
          key={name} onClick={() => setMode(name)}>{name}</button>)}
      </fieldset>
      {mode === "Kesir" ? <>
        <ModelNumber label="Pay" value={numerator} min={-8} max={8} onChange={setNumerator} />
        <fieldset><legend>Payda</legend>
          {divisors.map(d => <button type="button" className="secondary" key={d} aria-pressed={divisor === d}
            onClick={() => setDivisor(d)}>{d}</button>)}
        </fieldset>
      </> : <>
        <fieldset><legend>Karekök</legend>
          {roots.map(n => <button type="button" className="secondary" key={n} aria-pressed={n === radicand}
            onClick={() => { setRadicand(n); rotate(0); }}>{rootPoint(n).expression}</button>)}
        </fieldset>
        {point.triangle && <label className="set-compass-turn">Pergeli doğruya indir · %{progress}
          <input type="range" aria-label="Pergeli doğruya indir" min={0} max={100} value={progress}
            aria-valuetext={"Dönüş yüzde " + progress} onChange={e => rotate(Number(e.currentTarget.value))} />
        </label>}
      </>}
      <Report point={point} progress={progress} />
      <Trial />
    </>}
  </figure>;
}
