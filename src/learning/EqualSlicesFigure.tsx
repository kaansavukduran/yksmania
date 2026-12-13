import { useState } from "react";
import { blockRadius, horizontalSlice } from "./equalSlices";
import "./equalSlices.css";

function Slices({ height }: { height: number }) {
  const { bore, diskRadius, diskRadiusSquared, area, reason } = horizontalSlice(height);
  const r = 55, unit = r / blockRadius;
  const y = 96 - height * unit;
  const hole = unit * bore;
  const disk = unit * diskRadius;
  return <>
    <svg viewBox="0 0 320 279" role="img" focusable="false"
      aria-label={`Tabandan ${height} cm yüksekte yarım kürenin daire kesitinde yarıçapın karesi ${diskRadiusSquared} cm². Sağdaki halka için dış yarıçap 5 cm, iç yarıçap ${bore} cm. İki alan da ${area} cm².`}>
      <g textAnchor="middle" fontSize="15" fill="currentColor" fontWeight="600">
        <text x="78" y="20">Yarım küre</text>
        <text x="242" y="20">Oyuk silindir</text>
        <text x="160" y="133">Kesitlere üstten bakış</text>
        <text x="78" y="269">{area} cm²</text>
        <text x="242" y="269">{area} cm²</text>
      </g>
      <g stroke="currentColor" strokeWidth="1.7" fill="currentColor" fillOpacity=".1">
        <path d="M23 96 A55 55 0 0 1 133 96 Z"/>
        <path d="M187 96 V41 L242 96 L297 41 V96 Z"/>
      </g>
      <g stroke="currentColor" strokeWidth="1.3" strokeDasharray="4 3" fill="none">
        <path d={`M78 ${y} V96 L${78+disk} ${y}`}/>
        <path d={`M10 ${y} H310`}/>
        <circle cx="78" cy="197" r={r}/>
        <circle cx="242" cy="197" r={r}/>
      </g>
      <g stroke="var(--accent)" strokeWidth="4" strokeLinecap="round">
        <path d={`M${78-disk} ${y} h${2*disk}`}/>
        <path d={`M187 ${y} H${242-hole} M${242+hole} ${y} H297`}/>
      </g>
      <g stroke="var(--accent)" strokeWidth="2" fill="var(--accent)" fillOpacity=".35">
        {disk > 0 ? <circle cx="78" cy="197" r={disk}/> : <circle cx="78" cy="197" r="1"/>}
        {hole < r ? <path fillRule="evenodd" d={`M187 197 a55 55 0 1 0 110 0 a55 55 0 1 0 -110 0 Z${hole ?
          ` M${242-hole} 197 a${hole} ${hole} 0 1 0 ${2*hole} 0 a${hole} ${hole} 0 1 0 ${-2*hole} 0 Z` : ""}`}/>
          : <circle cx="242" cy="197" r={r} fill="none"/>}
      </g>
    </svg>
    <div role="status" aria-atomic="true">
      <p><strong>Daire</strong> · ρ² = 25 − {height}² = {diskRadiusSquared} cm². Alan πρ² = {area} cm².</p>
      <p><strong>Oyuk silindir</strong> · π × (25 − {bore}²) = {area} cm².</p>
      <p>{reason}</p>
    </div>
  </>;
}

function SliceControl() {
  const [height, setHeight] = useState(3);
  return <>
    <label>Tabandan yükseklik · {height} cm
      <input type="range" min={0} max={blockRadius} step={1} value={height}
        aria-valuetext={height + " santimetre"} onChange={e => setHeight(e.currentTarget.valueAsNumber)}/>
    </label>
    <div className="slice-picks">{[0,3,4,5].map(h =>
      <button key={h} type="button" className="secondary" aria-pressed={height===h} onClick={()=>setHeight(h)}>{h} cm</button>)}</div>
    <Slices height={height}/>
    <details><summary>Tek bir kesit yeter mi?</summary>
      <p>Bir kesit yetmez. Bu iki cisimde her yükseklikte alanlar eşit. Aynı kalınlıktaki çok ince katmanları üst üste koyduğunu düşün. Cavalieri ilkesine göre hacimler de eşit olur.</p>
    </details>
  </>;
}

export default function EqualSlicesFigure({ reference=false }: {reference?: boolean}) {
  return <figure className="equal-slices">
    <figcaption>İki kalıpta aynı yükseklikteki sabun katmanı</figcaption>
    <p>Üstteki yatay çizgi kesme düzeyini gösterir. Altta kesikli çember tabanın sabit izi, renkli bölge o düzeyde kalan sabundur.</p>
    {reference ? <>
      <Slices height={3}/>
      <ol>
        <li>Tabandan 3 cm yukarıda ρ² = 25 − 9 = 16 olduğundan sol kesitin yarıçapı 4 cm. Sağda deliğin yarıçapı 3 cm. İki kesitte de alan 16π cm².</li>
        <li>Her h için bu eşitlik geçerli. Hacmi sağdaki kalıptan hesapla. Silindirden koniyi çıkarınca 125π − 125π/3 = 250π/3 cm³ sabun sığar.</li>
        <li>Bu, bir yarım kürenin hacmidir. İki tanesi tam küreyi verir. Yarıçap 5 yerine R seçilirse 2 × (πR³ − πR³/3) = 4πR³/3 olur.</li>
      </ol>
    </> : <SliceControl/>}
  </figure>;
}
