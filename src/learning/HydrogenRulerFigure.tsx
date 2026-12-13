import { useId, useState } from "react";
import { hydrogenLines, hydrogenReading, lineLabel, modelReading, type SpectrumModel } from "./hydrogenRuler";
import "./hydrogenRuler.css";

const x = (nm: number) => 22 + (nm - 400) * 1.2;
const stops = ["#c6a9ee", "#b1b1ed", "#a4d0f1", "#b3e6d9", "#d4e7ac", "#f3dca4", "#efb8a8"];
const models = { rutherford: "Rutherford", bohr: "Bohr" } as const;
const anchors = [410, 434, 486, 540, 656];

function Spectrum({ center }: { center: number }) {
  const gradient = useId();
  const { low, high, emission, absorption } = hydrogenReading(center);
  const pointer = x(center);
  return <svg viewBox="0 0 380 194" role="img"
    aria-label={`Ortak cetvel, ${low}–${high} nm. Yayma. ${emission} Soğurma. ${absorption}`}>
    <defs><linearGradient id={gradient}>
      {stops.map((color, i) => <stop key={color} offset={i / (stops.length - 1)} stopColor={color} />)}
    </linearGradient></defs>
    <rect x="1" y="1" width="378" height="192" rx="12" fill="#f4f1e8" stroke="#77766d" />
    <g fill="#28363b" fontFamily="system-ui, sans-serif" fontSize="14" fontWeight="650">
      <text x="22" y="22">Yayma · hidrojen lambası</text>
      <text x="22" y="88">Soğurma · gazdan geçen ışık</text>
    </g>
    <rect x="22" y="36" width="336" height="27" fill="#151a25" />
    <rect x="22" y="102" width="336" height="27" fill={`url(#${gradient})`} stroke="#4c574e" />
    {hydrogenLines.map(line => <g key={line.nm} data-line={line.nm}>
      <line x1={x(line.nm)} x2={x(line.nm)} y1="36" y2="63" stroke={line.ink} strokeWidth="2.8" />
      <line x1={x(line.nm)} x2={x(line.nm)} y1="102" y2="129" stroke="#262638" strokeWidth="2.8" />
    </g>)}
    {[36, 102].map(y => <polygon key={y} data-pointer={center}
      points={`${pointer},${y - 1} ${pointer - 4.7},${y - 8} ${pointer + 4.7},${y - 8}`} fill="#252d34" />)}
    {[400, 450, 500, 550, 600, 650, 680].map(nm => <g key={nm}>
      <line x1={x(nm)} x2={x(nm)} y1="131" y2="137" stroke="#343b39" strokeWidth="1.6" />
      <text x={x(nm)} y="152" textAnchor="middle" fill="#28363b" fontFamily="system-ui, sans-serif" fontSize="14">{nm}</text>
    </g>)}
    <text x="190" y="178" textAnchor="middle" fill="#28363b" fontFamily="system-ui, sans-serif" fontSize="14">Dalga boyu (nm)</text>
  </svg>;
}

function Readings({ center, model }: { center: number; model: SpectrumModel }) {
  const r = hydrogenReading(center);
  return <>
    <p><strong>{r.low}–{r.high} nm</strong> · Yayma kaydı. {r.emission} Soğurma kaydı. {r.absorption}</p>
    <p><strong>{models[model]} modeli</strong> · {modelReading(center, model)}</p>
  </>;
}

export default function HydrogenRulerFigure({ reference = false }: { reference?: boolean }) {
  const [center, setCenter] = useState(486);
  const [model, setModel] = useState<SpectrumModel>("rutherford");
  if (reference) return <figure className="hydrogen-ruler">
    <figcaption>Çözümlü tayf okuması</figcaption>
    <div className="hydrogen-ruler-pair">{[486, 540].map(nm => <div key={nm}>
      <strong>Cetvel {nm} nm’de</strong><Spectrum center={nm} /><Readings center={nm} model="bohr" />
    </div>)}</div>
    <p>486,1 nm’deki eşleşme ile 540 nm çevresindeki boşluğu birlikte oku. Çekirdekli atom modeli tek başına bu seçiciliği açıklayamaz.</p>
  </figure>;

  return <figure className="hydrogen-ruler">
    <figcaption>Aynı cetvelde iki hidrojen tayfı</figcaption>
    <Spectrum center={center} />
    <label>Cetvelin merkezi <strong>{center} nm</strong>
      <input type="range" aria-label="Cetvelin merkezi" aria-valuetext={`${center} nanometre`}
        min={401} max={679} value={center} step={1} onChange={e => setCenter(Number(e.currentTarget.value))} />
    </label>
    <fieldset><legend>Bir konuma git</legend>
      {anchors.map(nm => <button type="button" className="secondary" key={nm} aria-pressed={center === nm} onClick={() => setCenter(nm)}>{nm} nm</button>)}
    </fieldset>
    <fieldset><legend>Gözlemi yorumlayan model</legend>
      {(["rutherford", "bohr"] as const).map(key => <button type="button" className="secondary" key={key} aria-pressed={model === key}
        onClick={() => setModel(key)}>{models[key]}</button>)}
    </fieldset>
    <div role="status" aria-atomic="true"><Readings center={center} model={model} /></div>
    <details><summary>Kayıtların kaynağı ve çizgilerin yeri</summary>
      <p>Şema, NIST’in atomik hidrojen için verdiği çizgi konumlarından hazırlanmıştır. Havadaki dalga boyları {hydrogenLines.map(line => lineLabel(line.nm)).join(", ")}. İki ok, 2 nm genişliğindeki okuma penceresinin merkezini gösterir. Çizgilerin kalınlığı okunabilirlik için büyütülmüştür.</p>
    </details>
  </figure>;
}
