import { useState } from "react";
import { measureRecipe, recipeTotals } from "./recipeMeasures";
import "./recipeMeasures.css";

type Reading = ReturnType<typeof measureRecipe>;
const amber = "#ffb263";
const blue = "#7dd2eb";
const levels = Array.from({ length: 13 }, (_, i) => 4 * i);
const y = (litres: number) => 200 - 3 * litres;

function Jug({ water, amount, extra }: { water: boolean; amount: number; extra: number }) {
  const colour = water ? blue : amber;
  return <g transform={water ? "translate(317 0) scale(-1 1)" : "translate(43 0)"}>
    <g stroke="#23354c" strokeWidth="2.2" strokeLinejoin="round">
      <path fill="#a8bccb" fillRule="evenodd"
        d="M0 70H-15Q-31 70 -31 86V135Q-31 151 -15 151H0ZM0 81H-14Q-20 81 -20 88V133Q-20 140 -14 140H0Z" />
      <path d="M-4 42H114L100 56V201Q100 207 94 207H6Q0 207 0 201V51H-4Z" fill="#e8f2f3" />
      <path d="M0 52H99M-4 47H107" stroke="#728d9c" />
    </g>
    <rect data-liquid={water ? "water" : "essence"} x="2" y={y(amount)} width="96" height={3 * amount} fill={colour} />
    <rect x="8" y="58" width="6" height="135" rx="3" fill="white" opacity=".62" />
    <path d={"M2 " + y(amount) + "h96"} stroke="#253956" strokeWidth="2" />
    {extra > 0 && <path d={"M2 " + y(amount - extra) + "h96"} stroke="#253956" strokeWidth="2" strokeDasharray="5 4" />}
    {levels.map(l => <path key={l} d={"M99 " + y(l) + "h" + (l % 12 ? -10 : -19)} stroke="#22344a" strokeWidth="1.7" />)}
    <g fill="none" stroke="#26405a" strokeWidth="2.3" strokeLinecap="round">
      {water ? <path d="M49 169Q36 182 41 189A10 10 0 0 0 58 189Q62 182 49 169ZM44 185L46 189" />
        : <path d="M33 179A15 15 0 0 0 63 179ZM48 179V193M48 179L38 189M48 179L58 189" />}
    </g>
  </g>;
}

function Measures({ reading: r }: { reading: Reading }) {
  return <>
    <svg role="img" aria-label={r.label} viewBox="0 0 360 305">
      <g textAnchor="middle" fontSize="21" fontWeight="700" fill="currentColor">
        <text x="93" y="23">Öz · {r.essence} L</text>
        <text x="267" y="23">Su · {r.water} L</text>
      </g>
      <Jug amount={r.essence} extra={r.addedEssence} water={false} />
      <Jug amount={r.water} extra={r.addedWater} water />
      {levels.map(l => <g key={l} transform={"translate(180 " + y(l) + ")"}>
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M-34 0H-18" />
          <path d="M18 0H34" />
        </g>
        {l % 12 === 0 && <text textAnchor="middle" fontSize="20" fill="currentColor" dy=".33em">{l}</text>}
      </g>)}
      <g transform="translate(20 231)">
        <rect width="320" height="29" fill={blue} />
        <rect data-share="essence" width={r.shareWidth} height="29" fill={amber} />
        <g stroke="#243348" strokeWidth="2">
          <rect width="320" height="29" fill="none" />
          {Array.from({ length: 7 }, (_, i) =>
            <path key={i} d={"M" + ((i + 1) * 40) + " 0v7m0 15v7"} />)}
          <path data-share="boundary" d="M0 0V29" strokeWidth="3" transform={"translate(" + r.shareWidth + " 0)"} />
        </g>
        <g transform={"translate(" + r.targetWidth + " 29)"} fill="currentColor">
          <path d="M0 1L-8 13H8Z" />
          <text y="36" fontSize="20" textAnchor="middle">Hedef · 3/8</text>
        </g>
      </g>
    </svg>
    <div aria-live="polite">
      <p className="recipe-volume"><strong>{r.essence} L öz + {r.water} L su = {r.total} L</strong></p>
      <p>Özün suya oranı · {r.ratioText}<br />Özün bütündeki payı · {r.essence}/{r.total}{r.shareText !== r.essence + "/" + r.total && " = " + r.shareText} ({r.percent})</p>
      <p>{r.verdict}</p>
    </div>
  </>;
}

function Instructions() {
  return <p>İki kaptaki kısa çizgilerin arası 4 L. Miktarı artan kapta kesik çizgi başlangıç düzeyini gösterir.
    Alttaki sekiz bölmeli şeritte öz soldan, su sağdan başlar. Sınır üçgene gelince tarif tutar.</p>;
}

export default function RecipeMeasuresFigure({ reference = false }: { reference?: boolean }) {
  const [reading, setReading] = useState(() => measureRecipe(40, 0));
  if (reference) return <figure className="recipe-measures">
    <figcaption>32 L’den 40 L’ye çıkarken aynı oran nasıl korunur?</figcaption>
    <Instructions />
    <div className="recipe-compare">
      <div><strong>Yalnız 8 L su ekle</strong><Measures reading={measureRecipe(40, 0)} /></div>
      <div><strong>3 L öz ve 5 L su ekle</strong><Measures reading={measureRecipe(40, 3)} /></div>
    </div>
    <p>Bir pay 40 ÷ 8 = 5 L. Üç pay öz 15 L, beş pay su 25 L eder. Başlangıçta 12 L öz ve 20 L su vardı.
      Bu yüzden 15 − 12 = 3 L öz ve 25 − 20 = 5 L su gerekir.</p>
  </figure>;

  const { total, addedEssence, addedWater, growth, partSize } = reading;
  const adjust = (litres: number) => setReading(measureRecipe(total, litres));
  return <figure className="recipe-measures">
    <figcaption>12 L öz ve 20 L su var. Oranı bozmadan miktarı artır.</figcaption>
    <Instructions />
    <fieldset>
      <legend>Yeni toplamı seç</legend>
      {recipeTotals.map(l => <button type="button" className="secondary" key={l}
        aria-pressed={total === l} onClick={() => { if (l !== total) setReading(measureRecipe(l, 0)); }}>{l} L</button>)}
    </fieldset>
    {growth > 0 && <>
      <label>Eklenecek {growth} L için <strong>{addedEssence} L öz ve {addedWater} L su</strong>
        <input type="range" min="0" max={growth} step="1" value={addedEssence}
          aria-label="Eklenecek öz" aria-valuetext={addedEssence + " L öz ve " + addedWater + " L su"}
          onChange={event => adjust(event.target.valueAsNumber)} />
      </label>
      <div className="recipe-actions">
        <button type="button" className="secondary" disabled={!addedEssence} onClick={() => adjust(addedEssence - 1)}>1 L daha az öz</button>
        <button type="button" className="secondary" disabled={!addedWater} onClick={() => adjust(addedEssence + 1)}>1 L daha çok öz</button>
      </div>
    </>}
    <Measures reading={reading} />
    {growth > 0 && <details>
      <summary>Özü nasıl hesaplarım?</summary>
      <p>{total} ÷ 8 = {partSize} L bir paydır. Öz için üç pay, yani {3 * partSize} L gerekir.
        Başlangıçtaki 12 L’yi çıkarınca {reading.needed} L öz eklemelisin. Kalan {growth - reading.needed} L sudur.</p>
      <button type="button" className="secondary" onClick={() => adjust(reading.needed)}>Tarifi uygula</button>
    </details>}
    {growth > 0 && <button type="button" className="secondary" onClick={() => adjust(0)}>Yalnız su ekle</button>}
  </figure>;
}
