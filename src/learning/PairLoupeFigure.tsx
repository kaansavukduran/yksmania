import { useId, useState } from "react";
import { gaps, pairLoupe, type PairFocus, type PairSample } from "./pairLoupe";
import "./pairLoupe.css";

type Pair = ReturnType<typeof pairLoupe>;
const indigo = "#31446b", amber = "#9a400d";
function Atom({ x, name, big = false }: { x: number; name: string; big?: boolean }) {
  const id = useId();
  const chlorine = name === "Cl";
  const y = big ? 172 : 40;
  return <g transform={`translate(${x} ${y})`}>
    <defs>
      <radialGradient id={id} cx=".38" cy=".34" r=".7">
        <stop offset="0" stopColor="#fff"/>
        <stop offset=".65" stopColor={chlorine ? "#b2eddc" : "#e4ebfb"}/>
        <stop offset="1" stopColor={chlorine ? "#5ab3a2" : "#99b3d8"}/>
      </radialGradient>
    </defs>
    <circle r={big ? 32 : 21} fill={`url(#${id})`} stroke={chlorine ? "#23735e" : indigo} strokeWidth="1.8"/>
    <text y={big ? 9 : 7} fontSize={big ? 28 : 21}>{name}</text>
  </g>;
}

export function PairLens({ row }: { row: Pair }) {
  const density = useId();
  const { atoms, x, i, inside, polar, span } = row;
  const left = 180 - .75 * span, right = 180 + .75 * span;
  const opacity = [1, .76, .53][row.step];
  return <svg role="img" viewBox="0 0 360 224" textAnchor="middle" fontWeight="700" fill="#132139"
    aria-label={`İki ${row.sample} molekülü. ${row.heading}. ${row.distance}`}>
    <rect width="360" height="224" rx="14" fill="#f7f4ec"/>
    <path d={`M${x[i]-25} 70 H${x[i+1]+25} L${right+39} 118 H${left-39} Z`} fill="#cedcea"/>
    <rect x={left-39} y="104" width={right-left+78} height="109" rx="18" fill="#e5ecf5"/>
    <g stroke={indigo} strokeWidth="6">
      {[0, 2].map(j => <line data-bond="" key={j} x1={x[j]+20} x2={x[j+1]-20} y1="40" y2="40"/>)}
    </g>
    <line data-contact="" x1={x[1]+22} x2={x[2]-22} y1="40" y2="40"
      stroke={amber} strokeWidth="4" strokeDasharray="5 5" opacity={opacity}/>
    {atoms.map((name,j) => <Atom key={j} x={x[j]} name={name}/>)}
    <rect x={x[i]-26} width={span+52} y="11" height="58" rx="18"
      stroke={inside ? indigo : amber} strokeWidth="3" fill="none"/>
    {inside ? <g fill={indigo} data-shared="">
      <defs>
        <radialGradient id={density} cx={polar ? ".36" : ".5"} cy=".5" r=".53">
          <stop offset="0" stopColor="#547ad4" stopOpacity=".6"/>
          <stop offset="1" stopColor="#547ad4" stopOpacity=".05"/>
        </radialGradient>
      </defs>
      <ellipse cx="180" cy="172" rx="44" ry="25" fill={`url(#${density})`}/>
      <circle cx="180" cy="165" r="4.5"/><circle cx="180" cy="179" r="4.5"/>
    </g> : <line data-pull="" x1={left+34} x2={right-34} y1="172" y2="172"
      stroke={amber} strokeWidth="5" strokeDasharray="6 6" opacity={opacity}/>}
    {[left, right].map((cx, j) => <g key={j}>
      <Atom name={atoms[i+j]} x={cx} big/>
      {polar && <text x={cx} y="129" fontSize="22">{atoms[i+j] === "Cl" ? "δ−" : "δ+"}</text>}
    </g>)}
  </svg>;
}

function Reading({ row }: { row: Pair }) {
  return <>
    <PairLens row={row}/>
    <div role="status" aria-atomic="true">
      <strong>{row.heading}</strong>
      <p>{row.why}</p>
      <p>{row.distance}</p>
    </div>
  </>;
}

export default function PairLoupeFigure({ reference }: { reference?: boolean }) {
  const [sample, setSample] = useState<PairSample>("Cl₂");
  const [focus, setFocus] = useState<PairFocus>("iç");
  const [step, setStep] = useState(0);
  return <figure className="pair-loupe">
    <figcaption>Klor atomlarına büyüteçle bak</figcaption>
    <p>Üstte iki molekül var. Çerçevedeki iki atomu altta büyütülmüş görüyorsun. Kesintisiz çizgi bağı, noktalı çizgi moleküller arası çekimi gösterir. Uzaklıklar temsili.</p>
    {reference ? <>
      <div className="pair-sample"><Reading row={pairLoupe("Cl₂", "iç", 0)}/></div>
      <div className="pair-sample"><Reading row={pairLoupe("Cl₂", "ara", 2)}/></div>
    </> : <>
      <fieldset><legend>Molekül çifti</legend>
        {(["Cl₂","HCl"] as const).map(m => <button key={m} type="button" className="secondary"
          aria-pressed={sample === m} onClick={() => setSample(m)}>{m} ve {m}</button>)}
      </fieldset>
      <fieldset><legend>Büyüteç</legend>
        <button type="button" className="secondary" aria-pressed={focus === "iç"} onClick={() => setFocus("iç")}>Molekül içi</button>
        <button type="button" className="secondary" aria-pressed={focus === "ara"} onClick={() => setFocus("ara")}>İki molekül arası</button>
      </fieldset>
      <label>Sağdaki molekülün uzaklığı · {gaps[step]}
        <input type="range" min="0" max="2" step="1" value={step} aria-valuetext={gaps[step]}
          onChange={e => setStep(e.currentTarget.valueAsNumber)}/>
      </label>
      <Reading row={pairLoupe(sample, focus, step)}/>
    </>}
  </figure>;
}
