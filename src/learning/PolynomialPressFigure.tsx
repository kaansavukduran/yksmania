import { useState } from "react";
import { bottomRows, columns, expression, loadingOrder, pressReading, term, topRow } from "./polynomialPress";
import "./polynomialPress.css";

type Reading = ReturnType<typeof pressReading>;

function Wheel({ value, output }: { value: string; output?: boolean }) {
  return <>
    <rect x="-37" y="-21" width="74" height="44" rx="7" fill="#20343c"/>
    <rect x="-34" y="-18" width="68" height="38" rx="5" fill={output ? "#b87939" : "#9e9a87"}/>
    <rect x="-34" y="-18" width="68" height="34" rx="5" fill={output ? "#ffd999" : "#fff8e5"}/>
    <path d="M-28 -15h56" stroke="#fff" strokeWidth="2"/>
    <text y="7" data-term={value} fill="#172e37">{value}</text>
  </>;
}

function Press({ row, loaded }: { row: Reading; loaded: number }) {
  const description = columns.map((label, i) => label + " sütunu. " +
    (loadingOrder.slice(0, loaded).includes(i) ? row.calculations[i] : "Alt yuva boş.")).join(" ");
  return <svg role="img" aria-label={description} viewBox="0 0 360 225" textAnchor="middle" fontWeight="700" fontSize="20">
    {[25,285].map(x => <rect x={x} y="209" width="48" height="14" rx="5" fill="#152b34" key={x}/>)}
    <rect x="3" y="11" width="354" height="206" rx="15" fill="#203541"/>
    <rect x="3" y="2" width="354" height="207" rx="15" fill="#617e83" stroke="#203541" strokeWidth="2"/>
    <rect x="8" y="8" width="344" height="196" rx="12" fill="#304c58"/>
    {[23,337].map(x => <g key={x}><circle cx={x} cy="23" r="6" fill="#abc3c5"/>
      <path d={"M" + (x-3) + " 26l6 -6"} stroke="#203541" strokeWidth="2"/></g>)}
    <g fill="#fffaea"><text x="44" y="77">P</text><text x="44" y="127">Q</text>
      <text x="44" y="181" fontSize="18">P{row.symbol}Q</text></g>
    <path d="M18 146H340" stroke="#b9d0cc" strokeWidth="2"/>
    {columns.map((label, i) => {
      const filled = loadingOrder.slice(0, loaded).includes(i);
      return <g key={label} transform={"translate(" + (116 + 87*i) + " 0)"} data-column={label}>
        <text y="33" fill="#fff4d5">{label}</text>
        <g transform="translate(0 70)"><Wheel value={term(topRow[i], i)}/></g>
        <g transform="translate(0 120)">{filled ? <Wheel value={term(row.q[i], i)}/> :
          <rect x="-34" y="-17" width="68" height="34" rx="4" fill="#132e37" stroke="#c6dad9" strokeDasharray="5 4"/>}</g>
        <g transform="translate(0 175)">{filled ? <Wheel value={term(row.totals[i], i)} output/> :
          <rect x="-34" y="-17" width="68" height="34" rx="4" fill="#172e37"/>}</g>
      </g>;
    })}
  </svg>;
}

function Result({ row, loaded }: { row: Reading; loaded: number }) {
  return <>
    <Press row={row} loaded={loaded}/>
    <div role="status" aria-atomic="true">
      {loadingOrder.slice(0, loaded).map(i => <p key={i}>{row.calculations[i]}</p>)}
      {loaded === 3 && <p><strong>P(x) {row.symbol} Q(x) = {row.result}.</strong> {row.explanation}</p>}
    </div>
  </>;
}

export default function PolynomialPressFigure({ reference }: { reference?: boolean }) {
  const [example, setExample] = useState(0);
  const [subtract, setSubtract] = useState(false);
  const [loaded, setLoaded] = useState(0);
  const [hint, setHint] = useState("");
  const row = pressReading(example, subtract);
  const next = loadingOrder[loaded];
  function place(column: number) {
    if (column === next) {
      setLoaded(loaded + 1);
      setHint("");
    } else {
      setHint(["Üs 2. Aynı kuvveti üst satırda ara.", "x’in üssü 1. x² ile birleştiremezsin.", "Bu sayının yanında x yok. Onu 4 ile hizala."][next]);
    }
  }
  const reset = (index: number) => { setExample(index); setLoaded(0); setHint(""); };
  return <figure className="polynomial-press" data-mode={reference ? "paper" : "explore"}>
    <figcaption>Polinom tezgâhı</figcaption>
    <p>P(x) = {expression(topRow)}</p>
    {reference ? <>
      <p>Q(x) = {expression(bottomRows[0], loadingOrder)}</p>
      <Result row={pressReading(0, false)} loaded={3}/>
      <Result row={pressReading(0, true)} loaded={3}/>
      <p>Q’nun sabit terimi −4 olsaydı toplamda son sütun da sıfırlanırdı. Sıfır polinomunun derecesi tanımsızdır.</p>
    </> : <>
      <fieldset><legend>Q(x) için bir satır seç</legend>
        {bottomRows.map((values, index) => <button key={index} className="secondary" type="button"
          aria-pressed={index === example} onClick={() => reset(index)}>{expression(values, loadingOrder)}</button>)}
      </fieldset>
      <fieldset><legend>İşlem</legend>
        {["Topla", "Çıkar"].map((label, i) => <button type="button" key={label} className="secondary"
          aria-pressed={subtract === Boolean(i)} onClick={() => setSubtract(Boolean(i))}>{label}</button>)}
      </fieldset>
      <p role="status" aria-atomic="true">{loaded < 3 ? <><strong>{term(row.q[next], next)}</strong> hangi sütuna gelir? {hint}</>
        : "Üç terim de yerinde. İşlemi değiştirip son satırı karşılaştır."}</p>
      <div role="group" aria-label="Terimi yerleştir">
        {columns.map((label, i) => <button type="button" key={label} className="secondary"
          disabled={loaded === 3} onClick={() => place(i)}>{label}</button>)}
        <button type="button" className="text-button" onClick={() => reset(example)}>Satırı temizle</button>
      </div>
      <Result row={row} loaded={loaded}/>
    </>}
  </figure>;
}
