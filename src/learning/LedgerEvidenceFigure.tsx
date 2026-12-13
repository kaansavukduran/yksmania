import { useState } from "react";
import { branches, cellLabel, cellValue, claims, days, readClaim, sameCell, supportsPair, verdictNames, type Cell, type Verdict } from "./ledgerEvidence";
import "./ledgerEvidence.css";

function Register({ selected = [], toggle }: { selected?: readonly Cell[]; toggle?: (cell: Cell) => void }) {
  return <table className="ledger-register">
    <caption>Hafta sonu ödünç verilen kitaplar (adet)</caption>
    <thead><tr><th scope="col">Şube</th>{days.map(day => <th key={day} scope="col">{day}</th>)}</tr></thead>
    <tbody>{branches.map((branch, row) => <tr key={branch.name}>
      <th scope="row">{branch.name}</th>
      {branch.counts.map((count, column) => {
        const cell: Cell = [row as Cell[0], column as Cell[1]];
        const active = selected.some(other => sameCell(other, cell));
        const label = count === null ? "Kayıt yok" : String(count);
        return <td key={column}>{toggle
          ? <button type="button" aria-label={cellLabel(cell) + ": " + label} aria-pressed={active} onClick={() => toggle(cell)}>
              {active && <span aria-hidden="true">✓ </span>}{label}
            </button>
          : label}</td>;
      })}
    </tr>)}</tbody>
  </table>;
}

function Evidence({ cells }: { cells: readonly Cell[] }) {
  return <ul className="ledger-evidence">{cells.map(cell => <li key={cellLabel(cell)}>
    <span>{cellLabel(cell)}</span><strong>{cellValue(cell) === null ? "Kayıt yok" : cellValue(cell) + " kitap"}</strong>
  </li>)}</ul>;
}

function Reader({ index }: { index: number }) {
  const [selected, setSelected] = useState<Cell[]>([]);
  const [verdict, setVerdict] = useState<Verdict>();
  const [checked, setChecked] = useState(false);
  const claim = claims[index];
  const reading = readClaim(claim);
  function toggle(cell: Cell) {
    setChecked(false);
    setSelected(current => current.some(other => sameCell(other, cell))
      ? current.filter(other => !sameCell(other, cell)) : [...current, cell]);
  }
  return <>
    <blockquote>{claim.text}</blockquote>
    <p>Haberde karşılaştırılan iki kaydı tabloda seç. Bir hücreyi tekrar seçerek kaldırabilirsin.</p>
    <Register selected={selected} toggle={toggle} />
    <p>Seçilen hücre sayısı: {selected.length}</p>
    {selected.length > 0 && <Evidence cells={selected} />}
    <fieldset><legend>Seçtiğin kayıtlar iddiayı nasıl etkiliyor?</legend>
      {(Object.keys(verdictNames) as Verdict[]).map(value => <button key={value} type="button"
        aria-pressed={value === verdict} onClick={() => { setVerdict(value); setChecked(false); }}>{verdictNames[value]}</button>)}
    </fieldset>
    <button type="button" disabled={selected.length !== 2 || !verdict} onClick={() => setChecked(true)}>Kanıtımı kontrol et</button>
    <p role="status">{checked && (!supportsPair(claim, selected)
      ? "Sayıları okumadan önce şube ve gün başlıklarını iddiayla eşleştir. Seçtiğin iki kayıt bu karşılaştırmayı vermiyor."
      : verdict !== reading.verdict
        ? "Şube ve günler eşleşiyor. İddiayı iki kayıtla bir kez daha karşılaştır."
        : verdictNames[reading.verdict] + ". " + reading.why)}</p>
  </>;
}

export default function LedgerEvidenceFigure({ reference = false }: { reference?: boolean }) {
  const [index, setIndex] = useState(0);
  return <figure className="ledger-workshop">
    <figcaption>Kütüphanenin hafta sonu kayıtları</figcaption>
    {reference ? <>
      <Register />
      <ol className="ledger-readings">{claims.map(claim => {
        const reading = readClaim(claim);
        return <li key={claim.title}><p><strong>{claim.text}</strong></p>
          <Evidence cells={claim.cells} /><p>{verdictNames[reading.verdict]}. {reading.why}</p></li>;
      })}</ol>
    </> : <>
      <fieldset><legend>Haberden bir iddia seç</legend>
        {claims.map((claim, i) => <button key={claim.title} type="button" aria-pressed={i === index}
          onClick={() => setIndex(i)}>{claim.title}</button>)}
      </fieldset>
      <Reader index={index} key={index} />
    </>}
  </figure>;
}
