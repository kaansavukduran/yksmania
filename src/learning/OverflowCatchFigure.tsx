import { useState } from "react";
import { dipStops, overflowCatch, probeQuestion } from "./overflowCatch";
import "./overflowCatch.css";

type Trial = ReturnType<typeof overflowCatch>;
const ink = "#172e47";
const cyan = "#0c6994";
const ticks = Array.from({ length: 11 }, (_, i) => i);

function Pressure({ force, y, top = false }: { force: number; y: number; top?: boolean }) {
  if (!force) return null;
  const length = 3 * force;
  const head = Math.min(7, length);
  return <g data-pressure={force} transform={`translate(133 ${y}) scale(1 ${top ? -1 : 1})`}>
    <polygon points={`0,0 ${head},${head} 2,${head} 2,${length} -2,${length} -2,${head} -${head},${head}`} fill={ink} />
  </g>;
}

function Vessel({ trial }: { trial: Trial }) {
  const { depth, drop, wet, tension, displaced, caught, lower, upper, lift } = trial;
  const surface = 170 + drop * 8;
  const bottom = surface + depth * 8;
  const fill = 80 * caught / 1000;
  return <svg viewBox="0 0 380 350" role="img"
    aria-label={`Blok ${displaced} mL suyun yerini değiştirdi. Yan kapta ${caught} mL su var. Kaldırma ${lift} N, dinamometre ${tension} N. Ana kapta düzey ${drop ? "çıkışın altında" : "çıkışta"}.`}>
    <rect x="1" y="1" width="378" height="348" rx="15" fill="#f5f2e7" />
    <path d="M20 15H168V24H30V332H20Z" fill={ink} />
    <path d="M28 57L60 23" stroke={ink} strokeWidth="7" />
    <rect x="11" y="332" width="351" height="7" rx="3" fill={ink} />
    <rect x="233" y="22" width="18" height="64" rx="5" fill="#e68d53" stroke={ink} strokeWidth="2" />
    <rect x="233" y="22" width="18" height={64 * lift / trial.weight} rx="3" fill={cyan} />
    <text x="265" y="45" fill={ink} fontSize="18" fontWeight="700">Su {lift} N</text>
    <text x="265" y="79" fill={ink} fontSize="18" fontWeight="700">İp {tension} N</text>
    <line x1="116" x2="116" y1="22" y2={bottom - 80} stroke={ink} strokeWidth="3" />
    <rect x="64" y="31" width="104" height="38" rx="7" fill={ink} />
    <text x="116" y="58" textAnchor="middle" fontWeight="700" fill="#e9ffdd" fontSize="23">{tension} N</text>
    <circle cx="116" cy="73" r="8" fill="#e68d53" stroke={ink} strokeWidth="3" />
    <rect x="36" width="160" y={surface} height={330 - surface} fill="#a8dced" />
    <path d="M36 139V330H196V170L260 185" stroke={ink} strokeWidth="4" fill="none" strokeLinejoin="round" />
    <path d="M196 141V157L260 172" stroke={ink} strokeWidth="4" fill="none" strokeLinejoin="round" />
    <line x1="36" x2="196" y1="170" y2="170" stroke={ink} strokeWidth="2" strokeDasharray="5 5" />
    <g data-block={depth} transform={`translate(76 ${bottom - 80})`}>
      <rect width="80" height="80" fill="#f7b164" />
      <rect width="80" y={80 - wet * 8} height={wet * 8} fill="#55b7aa" />
      {ticks.slice(1, -1).map(t => <line key={t} x1="1" x2="79" y1={t * 8} y2={t * 8} stroke={ink} opacity=".48" />)}
      <rect width="80" height="80" fill="none" stroke={ink} strokeWidth="3" />
    </g>
    <line data-surface={surface} x1="36" x2="196" y1={surface} y2={surface} stroke={cyan} strokeWidth="3" />
    <Pressure force={lower} y={bottom + 2} />
    <Pressure force={upper} y={bottom - 82} top />
    <text x="255" y="218" textAnchor="middle" fontSize="18" fill={ink} fontWeight="700">mL</text>
    <rect data-volume={caught} x="216" y={330 - fill} width="80" height={fill} fill="#4eb8de" />
    <path d="M216 232V330H296V232" fill="none" stroke={ink} strokeWidth="4" />
    {ticks.map(t => <line key={t} x1={t % 5 ? 282 : 267} x2="296" y1={330 - t * 8} y2={330 - t * 8} stroke={ink} strokeWidth="2" />)}
    {[1000, 500].map(value => <text key={value} x="307" y={336 - value * .08} fill={ink} fontSize="18" fontWeight="700">{value}</text>)}
  </svg>;
}

function Measures({ trial }: { trial: Trial }) {
  return <div className="catch-measures">
    <p>Batık hacim <strong>{trial.displaced} mL</strong> · Yan kap <strong>{trial.caught} mL</strong></p>
    <p>Kaldırma <strong>{trial.lift} N</strong> · Dinamometre <strong>{trial.tension} N</strong></p>
  </div>;
}

function Sheet() {
  return <figure className="overflow-catch" data-mode="sheet">
    <figcaption>Aynı batık hacim, yan kapta farklı miktarda su</figcaption>
    <div className="catch-pair">
      {[overflowCatch(5), overflowCatch(5, 1000)].map((trial, i) => <div key={i}>
        <strong>{i ? "Tam batırıp yarıya geri çek" : "İlk kez yarıya indir"}</strong>
        <Vessel trial={trial} />
        <Measures trial={trial} />
      </div>)}
    </div>
    <p>Ek pratik. İki çizimde de beş dilim su altında. Kaldırma aynı olduğu için ip aynı kuvveti taşıyor. İkinci çizimde su yüzeyi çıkışın altında. Taşan su yan kaptan geri dönmedi.</p>
  </figure>;
}

function Probe() {
  const [choice, pick] = useState<number>();
  const [checked, check] = useState(false);
  return <div className="catch-probe">
    <fieldset>
      <legend>{probeQuestion.prompt}</legend>
      {probeQuestion.options.map(({ text }, i) => <button key={text} type="button" className="secondary"
        aria-pressed={choice === i} onClick={() => { pick(i); check(false); }}>{text}</button>)}
    </fieldset>
    <button type="button" disabled={choice === undefined || checked} onClick={() => check(true)}>Yanıtı kontrol et</button>
    <p role="status">{checked && choice !== undefined && <>
      <strong>{choice === probeQuestion.correct ? "Doğru." : "Bir daha dene."}</strong> {probeQuestion.options[choice].why}
    </>}</p>
  </div>;
}

export default function OverflowCatchFigure({ reference = false }: { reference?: boolean }) {
  const [trial, set] = useState(() => overflowCatch(5));
  if (reference) return <Sheet />;
  const move = (cm: number) => set(prev => overflowCatch(cm, prev.caught));
  return <figure className="overflow-catch" data-mode="lesson">
    <figcaption>Önce yarıya indir, tam batır, sonra yeniden yarıya getir.</figcaption>
    <div className="catch-pair">
      <Vessel trial={trial} />
      <div>
        <fieldset>
          <legend>Bloğun konumu</legend>
          {dipStops.map(({ cm, label }) => <button key={cm} type="button" className="secondary"
            aria-pressed={trial.depth === cm} onClick={() => move(cm)}>{label}</button>)}
        </fieldset>
        <label>Alt yüzün sudaki derinliği · {trial.depth} cm
          <input type="range" min={0} max={14} step={1} value={trial.depth} aria-label="Alt yüzün sudaki derinliği"
            aria-valuetext={trial.depth + " cm"} onChange={e => move(e.currentTarget.valueAsNumber)} />
        </label>
        <div aria-live="polite" aria-atomic="true">
          <Measures trial={trial} />
          <p>{trial.note}</p>
        </div>
        <button type="button" onClick={() => set(overflowCatch(0))}>Kabı doldur ve başa dön</button>
      </div>
    </div>
    <p>Oklar, suyun alt ve üst yüze uyguladığı basınç kuvvetlerini gösterir. Açık hava basıncının iki yüzdeki etkileri dengelenir.</p>
    <p><strong>Ek pratik.</strong> Küpün ayrıtı 10 cm, ağırlığı 16 N. Su 1 kg/L ve g = 10 N/kg. Her konumda su ve blok durgun. İpin hacmi ile havanın kaldırması ihmal edilir.</p>
    <Probe />
  </figure>;
}
