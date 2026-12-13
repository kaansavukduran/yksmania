import { useState } from "react";
import { Abacus } from "./Abacus";
import { boardFor, changeBoard, groupLabel, places, readBoard, transfer, type Board, type Place } from "./beadExchange";
import "./beadExchange.css";

function Reading({ board }: { board: Board }) {
  const { expression, pending, total } = readBoard(board);
  return <>
    <p><b>Sayı {total} · {board.beads.length} boncuk</b></p>
    <p>{expression}</p>
    {board.note && <p>{board.note}</p>}
    {pending !== null && <p>{places[pending].name} çubuğundaki 10 boncuk bir elde oluşturur. Bu basamağa 10 yazılmaz.</p>}
  </>;
}

function Practice() {
  const [answer, setAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  return <div className="bead-practice">
    <p><strong>Özgün alıştırma</strong></p>
    <fieldset><legend>{transfer.prompt}</legend>
      <div className="bead-actions">{transfer.choices.map((option, index) =>
        <button key={option.label} type="button" className="secondary" aria-pressed={answer === index}
          onClick={() => { setAnswer(index); setChecked(false); }}>{option.label}</button>
      )}</div>
    </fieldset>
    <button type="button" className="primary" disabled={answer === null} onClick={() => setChecked(true)}>Yanıtımı kontrol et</button>
    <div role="status" aria-atomic="true">
      {checked && answer !== null && <p><strong>{answer === transfer.correct ? "Doğru." : "Yeniden incele."}</strong> {transfer.choices[answer].why}</p>}
    </div>
  </div>;
}

function Playground() {
  const [past, setPast] = useState(() => [boardFor(189)]);
  const [source, setSource] = useState<Place | null>(null);
  const board = past[past.length - 1];
  const { pending, total } = readBoard(board);
  function update(next: Board[]) {
    setSource(null);
    setPast(next);
  }
  function selectRod(place: Place) {
    if (source === null || source === place) setSource(source === place ? null : place);
    else update([...past, changeBoard(board, { kind: "move", from: source, to: place })]);
  }
  return <>
    <div className="bead-actions">{[189, 199].map(n =>
      <button type="button" className="secondary" key={n} onClick={() => update([boardFor(n)])}>{n} ile başla</button>
    )}</div>
    <p>Önce bir çubuk seç. En üst boncuğu taşımak için başka bir çubuğu, bırakmak için aynı çubuğu seç.</p>
    <Abacus board={board} source={source} pick={selectRod} />
    <div aria-live="polite" aria-atomic="true">
      {source !== null && <p>{places[source].name} çubuğundan değeri {places[source].weight} olan bir boncuk seçtin.</p>}
      <Reading board={board} />
    </div>
    <div className="bead-actions">
      {pending === null
        ? <button type="button" className="primary" disabled={source !== null || total === 999}
          onClick={() => update([...past, changeBoard(board, { kind: "add" })])}>1 birlik ekle</button>
        : <button type="button" className="primary"
          onClick={() => update([...past, changeBoard(board, { kind: "group" })])}>{groupLabel(pending)}</button>}
      <button type="button" className="secondary" disabled={past.length === 1}
        onClick={() => update(past.slice(0, -1))}>Geri al</button>
    </div>
    <p>Üç çubukla en fazla 999 gösterilir. Bu sınırı aşan işlemler kapalıdır.</p>
    <Practice />
  </>;
}

function WorkedSteps() {
  const first = boardFor(189);
  const moved = changeBoard(first, { kind: "move", from: 0, to: 1 });
  const tenOnes = changeBoard(boardFor(199), { kind: "add" });
  const tenTens = changeBoard(tenOnes, { kind: "group" });
  const grouped = changeBoard(tenTens, { kind: "group" });
  return <>{([
    ["Başlangıç", first], ["Birlerden onlara bir boncuk taşı", moved],
    ["199’a bir birlik ekle", tenOnes], [groupLabel(0), tenTens], [groupLabel(1), grouped],
  ] as const).map(([label, board]) => <div className="bead-step" key={label}>
    <h3>{label}</h3>
    <Abacus board={board} />
    <Reading board={board} />
  </div>)}</>;
}

export default function BeadExchangeFigure({ reference = false }: { reference?: boolean }) {
  return <figure className="bead-exchange">
    <figcaption>Bir boncuk bulunduğu çubukta kaç birlik eder?</figcaption>
    {reference ? <WorkedSteps /> : <Playground />}
  </figure>;
}
