import { useState } from "react";
import { paletteScenes, readSpelling, type PaletteScene } from "./spellingPalette";
import "./spellingPalette.css";

function Blossom() {
  return <g strokeLinejoin="round">
    <path d="M33 130Q102 139 163 109T278 38" fill="none" stroke="#77533d" strokeWidth="7" strokeLinecap="round"/>
    {[[81, 132, -146], [107, 128, 11], [201, 88, -74], [211, 78, 18], [239, 65, -15]].map(([x, y, angle]) =>
      <g key={x} transform={`translate(${x} ${y}) rotate(${angle})`} stroke="#185646">
        <path d="M0 0Q22-30 68 0Q28 23 0 0Z" fill="#3d9060" strokeWidth="1.5"/>
        <path d="M0 0Q22-30 68 0Q39-4 0 0" stroke="none" fill="#79b56b"/>
        <path d="M0 0Q34-4 61-1" fill="none"/>
      </g>
    )}
    <g transform="translate(136 73)">
      <path d="M3 48Q-14 36-20 18L17 18Q9 41 3 48" fill="#b54027" stroke="#8b331d"/>
      {Array.from({ length: 6 }, (_, i) =>
        <g key={i} transform={`rotate(${i * 60 + 10})`}>
          <path d="M0 6Q-35-21-18-37Q-13-48-5-43Q5-52 14-41Q29-44 22-27Q27-12 0 6Z" fill="#ef503a" stroke="#a13026" strokeWidth="1.5"/>
          <path d="M0 6Q-29-24-10-38Q-9-21 1-21L9-39Q16-18 0 6" fill="#ff8b56"/>
        </g>
      )}
      <circle r="16" fill="#a52322"/>
      {Array.from({ length: 15 }, (_, i) => <g key={i} transform={`rotate(${24 * i})`}>
        <path d="M0-5Q-5-16 0-21" stroke="#f9b458" strokeWidth="1.4" fill="none"/>
        <ellipse cy="-21" rx="1.6" ry="2.3" fill="#ffe393"/>
      </g>)}
      <circle r="5" fill="#ffca60"/>
    </g>
  </g>;
}

function Fabric({ blue }: { blue: boolean }) {
  const dye = blue ? "#243668" : "#ef503a";
  const shade = blue ? "#132044" : "#9d3024";
  return <g transform="translate(26 29) rotate(-7 134 53)" strokeLinejoin="round">
    <path d="M38 50H201L255 116H92Z" fill={dye} stroke={shade} strokeWidth="2"/>
    <path d="M48 58H211L222 75H59Z" fill={shade} opacity=".4"/>
    <path d="M64 61L106 111H236L194 61" fill="none" stroke="#fff5df" strokeDasharray="4 3" opacity=".85"/>
    <path d="M33 2H201V62H33A30 30 0 0 1 33 2Z" fill={dye} stroke={shade} strokeWidth="2"/>
    <path d="M10 19Q16 8 32 8H201V18H32Z" fill="white" opacity=".2"/>
    <path d="M8 47Q16 61 33 61H201V47Z" fill={shade} opacity=".52"/>
    <circle cx="201" cy="32" r="30" fill={dye} stroke={shade} strokeWidth="2"/>
    {[24, 19, 14].map(r => <circle key={r} cx="201" cy="32" r={r} fill="none" stroke="#fff5df" opacity=".65"/>)}
    <circle cx="201" cy="32" r="9" fill="#624234" stroke="#e8cfa5" strokeWidth="4"/>
    {Array.from({ length: 31 }, (_, i) => <path key={i} d={`M${94 + 5.3 * i} 116l5 6`} stroke={shade} strokeWidth="1.6"/>)}
  </g>;
}

function Reading({ scene, separate, checked }: { scene: PaletteScene; separate: boolean | null; checked: boolean }) {
  const { gap, expression, sentence, measure, verdict } = readSpelling(scene, separate, checked);
  return <div className="spelling-reading">
    <svg role="img" aria-label={scene.picture + " " + sentence + (gap === null ? "" : " " + measure)} viewBox="0 0 320 170">
      <rect width="320" height="170" rx="16" fill="#faf3e6"/>
      {scene.id === "branch" ? <Blossom/> : <Fabric blue={scene.id === "collar"}/>}
    </svg>
    <div className="spelling-type" aria-hidden="true" data-gap={gap === null ? "unknown" : gap}>
      <span>{scene.first}</span>{gap === null && "?"}<span>{scene.last}</span>
    </div>
    <div role="status" aria-atomic="true">
      <p>{verdict === "Düzeltme" && "Doğru biçim · "}<strong>{measure}</strong></p>
      <p>{scene.before} <strong>{expression}</strong> {scene.after}</p>
      {verdict && <p><strong>{verdict}.</strong> {verdict === "Düzeltme" && scene.mistake + " "}{scene.why}</p>}
    </div>
  </div>;
}

function Trial({ scene }: { scene: PaletteScene }) {
  const [separate, setSeparate] = useState<boolean | null>(null);
  const [checked, setChecked] = useState(false);
  return <>
    <Reading scene={scene} separate={separate} checked={checked}/>
    <fieldset>
      <legend>Hangi yazım uygun?</legend>
      {[true, false].map(gap => <button key={String(gap)} type="button" className="secondary" aria-pressed={separate === gap}
        onClick={() => { setSeparate(gap); setChecked(false); }}>
        {readSpelling(scene, gap, false).expression}
      </button>)}
    </fieldset>
    <details><summary>İpucu</summary><p>{scene.clue}</p></details>
    <button type="button" className="secondary" disabled={separate === null} onClick={() => setChecked(true)}>Yazımı kontrol et</button>
  </>;
}

export default function SpellingPaletteFigure({ reference = false }: { reference?: boolean }) {
  const [scene, setScene] = useState<PaletteScene>(paletteScenes[0]);
  return <figure className="spelling-palette">
    <figcaption>Bir çiçek, iki kumaş</figcaption>
    {reference ? paletteScenes.map(example =>
      <Reading key={example.id} scene={example} separate={example.separate} checked/>
    ) : <>
      <fieldset>
        <legend>Neyi anlatıyorsun?</legend>
        {paletteScenes.map(example => <button key={example.id} type="button" className="secondary" aria-pressed={scene === example}
          onClick={() => setScene(example)}>{example.label}</button>)}
      </fieldset>
      <Trial key={scene.id} scene={scene}/>
    </>}
  </figure>;
}
