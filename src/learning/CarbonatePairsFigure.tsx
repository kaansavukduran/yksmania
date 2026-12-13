import { useState } from "react";
import { carbonateEquation, carbonatePairs, molText } from "./carbonatePairs";
import "./carbonatePairs.css";

type Row = ReturnType<typeof carbonatePairs>;

export function CarbonateSlots({ row, final }: { row: Row; final: boolean }) {
  const start = molText(row.chalk)+" CaCO₃ ve "+molText(row.acid)+" HCl.";
  const end = row.matches+" eşleşme. Kalan miktarlar "+molText(row.chalkLeft)+" CaCO₃ ve "+molText(row.acidLeft)+" HCl.";
  return <svg role="img" viewBox="0 0 352 182" aria-label={final ? end : start}>
    <rect width="352" height="182" rx="12" fill="#f6f2e9"/>
    {row.slots.map(({ carbonate, acid, paired },i) => {
      const used = final && paired;
      const leftover = final && !paired && (carbonate || acid);
      return <g key={i} transform={`translate(${29+42*i} 0)`}>
        <rect x="-18" y="10" width="36" height="102" rx="8" fill={leftover ? "#fee4c6" : "#fff"}
          stroke={leftover ? "#983a10" : "#bec2c7"} strokeWidth={leftover ? 2 : 1}/>
        <g strokeWidth="2" stroke={used ? "#67737d" : "#21354a"} strokeDasharray={used ? "3 2" : undefined}>
          {carbonate && <path d="M-13 32L-6 20H6L13 32L6 44H-6Z" data-chalk={used ? "used" : "stock"}
            fill={used ? "none" : "#eebe59"}/>}
          {acid && [64,92].map(y => <path key={y} transform={`translate(0 ${y})`}
            d="M0 -13Q-17 5 0 11Q17 5 0 -13Z" data-acid={used ? "used" : "stock"} fill={used ? "none" : "#8bc9de"}/>)}
        </g>
        {used && <>
          <path d="M-3 117H3V126H8L0 135L-8 126H-3Z" fill="#22534e"/>
          <circle cy="154" r="13" stroke="#1e5356" strokeWidth="2.5" fill="#89dfbf" data-gas=""/>
          <path d="M-8 154Q-7 148 -2 147" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
        </>}
      </g>;
    })}
  </svg>;
}

function MoreGas() {
  const [pick, choose] = useState("");
  const options = ["1 mol CaCO₃", "1 mol HCl"];
  return <fieldset>
    <legend>Başlangıçta 2 mol CaCO₃ ve 6 mol HCl olsaydı hangisini 1 mol artırmak daha çok CO₂ oluştururdu?</legend>
    {options.map(name => <button type="button" className="secondary" key={name}
      aria-pressed={pick === name} onClick={() => choose(name)}>{name}</button>)}
    <div role="status">{pick && <p>{pick === options[0]
      ? "Doğru. 2 mol karbonat için 4 mol HCl yeter. Artan 2 mol HCl, eklenen 1 mol karbonatla eşleşir. CO₂ miktarı 2 molden 3 mole çıkar."
      : "Zaten 2 mol HCl artıyor. Boşta kalan asit hangi maddeyle eşleşebilir?"}</p>}</div>
  </fieldset>;
}

export default function CarbonatePairsFigure({ reference }: { reference?: boolean }) {
  const [chalk, setChalk] = useState(3);
  const [acid, setAcid] = useState(5);
  const [final, finish] = useState(true);
  const row = carbonatePairs(chalk, acid);
  return <figure className="carbonate-pairs" data-mode={reference ? "solved" : "try"}>
    <figcaption>{carbonateEquation}</figcaption>
    <p>Her şekil 0,5 molü gösterir. Bir altıgen (CaCO₃) ile iki damla (HCl) eşleşince bir kabarcık (CO₂) oluşur.</p>
    {reference ? <p>Başlangıçta {molText(chalk)} CaCO₃ ve {molText(acid)} HCl var.</p> : <>
      <label>CaCO₃ · {molText(chalk)}
        <input type="range" aria-label="CaCO₃ miktarı" min="0" max="4" step="0.5" value={chalk}
          aria-valuetext={molText(chalk)} onChange={e => setChalk(e.currentTarget.valueAsNumber)}/>
      </label>
      <label>HCl · {molText(acid)}
        <input type="range" aria-label="HCl miktarı" min="0" max="8" step="1" value={acid}
          aria-valuetext={molText(acid)} onChange={e => setAcid(e.currentTarget.valueAsNumber)}/>
      </label>
      {[false,true].map(end => <button type="button" key={String(end)} className="secondary"
        aria-pressed={final === end} onClick={() => finish(end)}>{end ? "Tepkime sonu" : "Başlangıç"}</button>)}
    </>}
    <CarbonateSlots row={row} final={final}/>
    <div className="pair-reading" role="status" aria-atomic="true">
      {final ? <>
        <p><strong>{row.result}</strong> Üstte kesikli şekiller harcanan, dolu şekiller kalan maddeyi gösterir.</p>
        <p>Kalan CaCO₃ {molText(row.chalkLeft)}. Kalan HCl {molText(row.acidLeft)}.</p>
        <p>{row.matches} eşleşme × 0,5 mol = <strong>{molText(row.product)} CO₂</strong> ({row.gasGrams} g). CaCl₂ ve H₂O için de oluşan miktar ayrı ayrı {molText(row.product)}.</p>
      </> : <p>Hangi sütunlarda bir altıgenin yanında iki damla da var? Tepkime sonunda yalnız o sütunlardan CO₂ oluşabilir.</p>}
    </div>
    {!reference && <MoreGas/>}
  </figure>;
}
