import { useState } from "react";
import { atomRows, firstCount, substances } from "./atomRows";
import "./atomRows.css";

type State = ReturnType<typeof atomRows>;
const ink = "#1d3040", highlight = "#a0390c";
export function AtomCount({ data, unmatched = false }: { data: State; unmatched?: boolean }) {
  const description = data.rows.map(r => r.symbol + " solda " + r.left + ", sağda " + r.right).join(". ");
  return <svg role="img" aria-label={unmatched ? "Yalnız eşleşmeyen atomlar çizildi. Toplamlar. " + description : description} viewBox="0 0 418 254" fill={ink} textAnchor="middle" fontSize="21" fontWeight="700">
    <rect width="418" height="254" rx="14" fill="#f7f2ea"/>
    <text x="94" y="28">Giren</text>
    <text x="324" y="28">Ürünler</text>
    {data.rows.map(({ symbol, left, right, both }, r) =>
      <g key={symbol} data-element={symbol} transform={`translate(0 ${63+r*53})`}>
        <rect x="6" y="-23" width="406" height="46" rx="10" fill={left === right ? "#e0ede8" : "#ffdfc9"}/>
        <text x="163" y="7">{left}</text>
        <text x="209" y="7" fill={left === right ? ink : highlight}>{symbol}</text>
        <text x="255" y="7">{right}</text>
        {[left, right].map((n, j) => <g key={j} data-side={j}>
          {Array.from({ length: n }, (_, i) => {
            if (unmatched && i < both) return null;
            const offset = (i%12)*11;
            return <circle key={i} cx={j === 0 ? 137-offset : 281+offset} cy={Math.max(left, right) <= 12 ? 0 : i < 12 ? -8 : 8}
              r="4.3" fill={i < both ? "#18586b" : "#fffaf5"} stroke={i < both ? "none" : highlight} strokeWidth="1.9"/>;
          })}
        </g>)}
      </g>)}
  </svg>;
}

export default function AtomRowsFigure({ reference }: { reference?: boolean }) {
  const [factors, setFactors] = useState<readonly number[]>(firstCount);
  const [unmatched, setUnmatched] = useState(false);
  const data = atomRows(reference ? [2,1,1,1] : factors);
  return <figure className="atom-rows">
    <figcaption>Yemek sodasının ayrışması</figcaption>
    {reference ? <p>3, 1, 2, 2 denemesinde sodyum sayıları 3 ve 2, hidrojen sayıları 3 ve 4 olur. Düzeltilmiş sayımı aşağıda görebilirsin.</p> :
      <fieldset>
        <legend>Katsayıları seç. Denklemde 1 yazılmaz.</legend>
        <div>{substances.map(({ formula, name }, j) => <label key={formula}>
          {formula}
          <select value={factors[j]} aria-label={formula + " katsayısı, " + name} onChange={e => {
            const next = Number(e.currentTarget.value);
            setFactors(old => old.map((k, index) => j === index ? next : k));
          }}>
            {[1,2,3,4].map(n => <option key={n}>{n}</option>)}
          </select>
        </label>)}</div>
      </fieldset>}
    <p>Her daire bir atom. Aynı satırdaki dolu daireler eşleşti. İçi boş olanlar diğer tarafta karşılık bulamadı.</p>
    {!reference && <button type="button" className="secondary" aria-pressed={unmatched}
      onClick={() => setUnmatched(value => !value)}>Yalnız eşleşmeyenleri göster</button>}
    {unmatched && <p>Sayılar tüm atomları gösterir. Boş daire kalmadığında her elementin sayısı iki yanda eşittir.</p>}
    <div role="status" aria-atomic="true">
      <strong>{data.equation}</strong>
      <AtomCount data={data} unmatched={unmatched}/>
      <p>Solda {data.lhs} atom, sağda {data.rhs} atom.</p>
      <p>{data.verdict}</p>
      <p>{data.oxygen}</p>
    </div>
    {!reference && <button type="button" className="secondary" onClick={() => { setFactors(firstCount); setUnmatched(false); }}>İlk denemeye dön</button>}
  </figure>;
}
