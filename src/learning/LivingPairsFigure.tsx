import { useState } from "react";
import { livingTraits, pairEvidence, turtleQuestion, type LivingTrait } from "./livingPairs";
import "./livingPairs.css";

const ink = "#224640";

function Mimosa({ folded }: { folded: boolean }) {
  return <g data-folded={folded} stroke={ink} strokeLinecap="round">
    <path d="M0 0 Q-5 -44 2 -91" strokeWidth="4" fill="none" />
    {[-49, -90].map(y => [1, -1].map(side =>
      <g key={y + "/" + side} transform={`translate(${y === -49 ? -1 : 2} ${y}) scale(${side} 1) rotate(${folded ? 31 : -23})`}>
        <line x2="54" strokeWidth="2.6" />
        {[10, 20, 30, 40, 50].map(x => [-1, 1].map(dir =>
          <ellipse key={x + "/" + dir} transform={`translate(${x} ${dir * (folded ? 1 : 8)}) rotate(${-dir * 22})`}
            rx="4" ry={folded ? 3.5 : 10} fill={dir > 0 ? "#61ba84" : "#a5dc73"} strokeWidth="1.3" />))}
      </g>))}
  </g>;
}

function Snail({ hidden }: { hidden: boolean }) {
  return <g data-withdrawn={hidden} stroke={ink} strokeWidth="2.5" strokeLinejoin="round">
    {!hidden && <>
      <path d="M-66 -3 Q-45 -13 -37 -26 L26 -24 Q37 -26 37 -48 C36 -66 61 -66 62 -49 Q63 -41 55 -37 Q46 -28 53 -16 Q67 -3 46 -1 Q-10 2 -66 -3Z" fill="#aed586" />
      {[40, 55].map(x => {
        const tip = x === 40 ? 34 : 68;
        return <g key={x}>
          <line x1={x} y1="-59" x2={tip} y2="-77" />
          <circle cx={tip} cy="-77" r="4" fill={ink} />
        </g>;
      })}
      <path d="M48 -48 Q53 -44 59 -48" fill="none" strokeLinecap="round" />
    </>}
    <g transform={hidden ? "translate(0 -38)" : "translate(-10 -48)"}>
      <circle r="38" fill="#f5b661" />
      <path d="M28 24 C43 -16 8 -41 -17 -26 C-45 -10 -29 26 -5 24 C20 22 26 -8 6 -14 C-12 -20 -22 4 -7 9 Q6 13 5 0"
        stroke="#815132" fill="none" strokeWidth="4" strokeLinecap="round" />
    </g>
  </g>;
}

function Plate({ plant = false, row }: { plant?: boolean; row?: LivingTrait }) {
  const label = plant ? "Küstüm otu" : "Kara salyangozu";
  const observation = row ? (plant ? row.plant : row.snail) : "Aşağıdan bir gözlem seç.";
  const extent = row?.id === "offspring" ? 0.76 : 1;
  const individual = (x: number, scale: number, reacts = false) =>
    <g data-individual="" transform={`translate(${x} 135) scale(${scale})`}>
      {plant ? <Mimosa folded={reacts} /> : <Snail hidden={reacts} />}
    </g>;
  return <div>
    <strong>{label}</strong>
    <svg role="img" aria-label={row ? label + ". Önce ve sonra. " + observation : "Kabuğundan dışarı uzanan kara salyangozu."} viewBox="0 0 360 158">
      <rect width="360" height="158" rx="16" fill={plant ? "#e5f6ea" : "#edf3ff"} />
      <rect x="8" y="135" width="344" height="7" rx="3.5" fill="#8aa99a" />
      {row ? <>
        {individual(84, row.id === "growth" ? .62 : extent)}
        <path d="M160 76 H188 L182 70 L186 66 L199 79 L186 92 L182 88 L188 82 H160Z" fill={ink} />
        <g key={row.id} data-after={row.id}>
          {individual(row.id === "offspring" ? 252 : 274, extent, row.id === "response")}
          {row.id === "offspring" && individual(328, .3)}
        </g>
      </> : individual(180, 1)}
    </svg>
    <p>{observation}</p>
  </div>;
}

function Match({ trait }: { trait: LivingTrait }) {
  const [pick, setPick] = useState<LivingTrait>();
  const [checked, setChecked] = useState(false);
  return <>
    <div className="living-pair">
      <Plate plant row={trait} />
      <Plate row={pick} />
    </div>
    <fieldset>
      <legend>Salyangozun hangi davranışı veya değişimi aynı özelliği gösterir?</legend>
      {[livingTraits[2], livingTraits[0], livingTraits[1]].map(row =>
        <button key={row.id} type="button" className="secondary" aria-pressed={row === pick}
          onClick={() => { setPick(row); setChecked(false); }}>{row.snail}</button>)}
    </fieldset>
    <button type="button" className="primary" disabled={!pick || checked} onClick={() => setChecked(true)}>Eşleşmeyi kontrol et</button>
    <p role="status" aria-atomic="true">{checked && pick && pairEvidence(trait, pick).feedback}</p>
  </>;
}

function Transfer() {
  const [choice, setChoice] = useState<(typeof turtleQuestion.choices)[number]>();
  return <div className="living-transfer">
    <fieldset>
      <legend>{turtleQuestion.prompt}</legend>
      {turtleQuestion.choices.map(item =>
        <button key={item.label} type="button" className="secondary" aria-pressed={choice === item}
          onClick={() => setChoice(item)}>{item.label}</button>)}
    </fieldset>
    <p role="status" aria-atomic="true">{choice && (choice.correct ? "Doğru. " : "Tekrar düşün. ") + choice.why}</p>
  </div>;
}

export default function LivingPairsFigure({ reference = false }: { reference?: boolean }) {
  const [trait, setTrait] = useState<LivingTrait>(livingTraits[0]);
  if (reference) return <figure className="living-pairs" data-mode="sheet">
    <figcaption>İki canlı da küçülmüş gibi görünüyor. Boyutları kalıcı olarak değişti mi?</figcaption>
    <div className="living-pair">
      <Plate plant row={livingTraits[0]} />
      <Plate row={livingTraits[0]} />
    </div>
    <p><strong>Uyarıya tepki.</strong> {livingTraits[0].sign} Salyangoz da gövdesini kabuğuna sakladı. Her iki canlıda da duruş değişti.</p>
    <p><strong>Karşılaştır.</strong> Kabuğun zamanla irileşmesi aynı bireyin büyümesine, yumurtadan bir yavru çıkması ise ana salyangozun ürediğine kanıt olur.</p>
  </figure>;
  return <figure className="living-pairs" data-mode="lesson">
    <figcaption>Soldan sağa değişimi izle. Bitkideki ipucunu salyangozdaki karşılığıyla eşleştir.</figcaption>
    <fieldset>
      <legend>Bir ortak özellik seç</legend>
      {livingTraits.map(row =>
        <button key={row.id} className="secondary" type="button" aria-pressed={row === trait}
          onClick={() => setTrait(row)}>{row.name}</button>)}
    </fieldset>
    <Match key={trait.id} trait={trait} />
    <Transfer />
  </figure>;
}
