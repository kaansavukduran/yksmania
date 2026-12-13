import { useState } from "react";
import { formatPair, pairSets, placement, productBoard, samePair, type Pair, type Product } from "./pairBoard";
import "./pairBoard.css";

type Board = ReturnType<typeof productBoard>;
const ticks = [1, 2, 3, 4, 5];
const chartX = (x: number) => 37 + x * 30;
const chartY = (y: number) => 179 - y * 30;

function PairPlot({ board, marked }: { board: Board; marked: readonly Pair[] }) {
  const labels = marked.map(formatPair).join(", ");
  return <svg viewBox="-6 -10 246 230" role="img" aria-label={board.name + " çarpımı, " + board.points.length +
    " ayrık nokta. Yerleştirilenler: " + (labels || "henüz yok") + "."}>
    <rect x="-6" y="-10" width="246" height="230" rx="8" fill="#f5f4eb" />
    <g stroke="#aabbb5" strokeWidth="1">{ticks.map(n => <g key={n}>
      <line x1={chartX(n)} y1="19" x2={chartX(n)} y2="179" />
      <line x1="37" y1={chartY(n)} x2="198" y2={chartY(n)} />
    </g>)}</g>
    <g stroke="#283b42" strokeWidth="2">
      <line x1="37" y1="14" x2="37" y2="179" /><line x1="37" y1="179" x2="202" y2="179" />
    </g>
    <g fill="#23383d" fontSize="15" fontWeight="650" textAnchor="middle">
      <text x="22" y="200">0</text><text x="215" y="183">x</text><text x="52" y="13">y</text>
      {ticks.map(n => <g key={n}><text x={chartX(n)} y="200">{n}</text><text x="19" y={chartY(n) + 5}>{n}</text></g>)}
    </g>
    {board.points.map(point => {
      const x = chartX(point[0]), y = chartY(point[1]);
      return marked.some(p => samePair(p, point))
        ? <rect key={formatPair(point)} data-pair={formatPair(point)} data-marked="true" x={x - 4.8} y={y - 4.8}
            width="9.6" height="9.6" transform={`rotate(45 ${x} ${y})`} fill="#155653" stroke="#123330" />
        : <circle key={formatPair(point)} data-pair={formatPair(point)} cx={x} cy={y} r="4.8" fill="#fffefa" stroke="#35565f" strokeWidth="2" />;
    })}
  </svg>;
}
function BoardTable({ board, marked, choose, ready = true }: {
  board: Board; marked: readonly Pair[]; choose?: (p: Pair) => void; ready?: boolean;
}) {
  return <table className="pair-matrix">
    <caption>{board.name} · sütun {board.first}, satır {board.second}</caption>
    <thead><tr><th scope="col">Satır y</th>{board.columns.map(x => <th scope="col" key={x}>{x}</th>)}</tr></thead>
    <tbody>{board.rows.map(y => <tr key={y}><th scope="row">{y}</th>{board.columns.map(x => {
      const pair: Pair = [x, y];
      const filled = marked.some(p => samePair(p, pair));
      return <td key={x} data-placed={filled}>{choose
        ? <button type="button" disabled={!ready} aria-label={`Sütun ${x}, satır ${y}` + (filled ? ", yerleştirildi" : "")}
            onClick={() => choose(pair)}>{filled ? "◆" : "○"}</button>
        : <span>{filled && <><span aria-hidden="true">◆ </span><span className="sr-only">İşaretli </span></>}{formatPair(pair)}</span>}</td>;
    })}</tr>)}</tbody>
  </table>;
}
function Worked({ product }: { product: Product }) {
  const board = productBoard(product);
  const pair: Pair = product === "AB" ? [5, 1] : [1, 5];
  return <section>
    <h4>{board.name} içinde {formatPair(pair)}</h4>
    <p>{pair[0]} sütunu ile {pair[1]} satırının kesişimine bak. Tabloda ve düzlemde bu ikili dolu baklavayla işaretli.</p>
    <BoardTable board={board} marked={[pair]} /><PairPlot board={board} marked={[pair]} />
  </section>;
}
function Practice() {
  const [product, setProduct] = useState<Product>("AB");
  const [chosen, setChosen] = useState<Partial<Record<"A" | "B", number>>>({});
  const [placed, setPlaced] = useState<Record<Product, Pair[]>>({ AB: [], BA: [] });
  const [feedback, setFeedback] = useState("");
  const board = productBoard(product);
  const x = chosen[board.first], y = chosen[board.second];
  const target: Pair | undefined = x === undefined || y === undefined ? undefined : [x, y];
  const marked = placed[product];
  function chooseCell(cell: Pair) {
    if (!target) return;
    const result = placement(target, cell);
    setFeedback(result.message);
    if (result.correct) setPlaced(previous => previous[product].some(p => samePair(p, cell))
      ? previous : { ...previous, [product]: [...previous[product], cell] });
  }
  return <>
    <fieldset><legend>Çarpım sırası</legend>{(["AB", "BA"] as const).map(order =>
      <button className="secondary" type="button" key={order} aria-pressed={order === product}
        onClick={() => { setProduct(order); setFeedback(""); }}>{productBoard(order).name}</button>)}</fieldset>
    {([board.first, board.second] as const).map((set, index) => <fieldset key={set}>
      <legend>{index === 0 ? "İlk" : "İkinci"} bileşen · {set} kümesi</legend>
      {pairSets[set].map(value => <button type="button" className="secondary" key={value} aria-pressed={chosen[set] === value}
        onClick={() => { setChosen({ ...chosen, [set]: value }); setFeedback(""); }}>{value}</button>)}
    </fieldset>)}
    <p>{target ? "Yerleştireceğin ikili: " + formatPair(target) + ". Tabloda kesişimini seç." : "Her kümeden bir eleman seç. Sonra ikilinin hücresine dokun veya klavyeyle git."}</p>
    <BoardTable board={board} marked={marked} choose={chooseCell} ready={!!target} />
    <p role="status">{feedback}</p>
    <PairPlot board={board} marked={marked} />
    <p>○ Olası nokta · ◆ Yerleştirilen ikili. {marked.length} / {board.points.length} ikili yerleştirildi.</p>
    <button type="button" className="text-button" disabled={!marked.length} onClick={() => {
      setPlaced({ ...placed, [product]: [] }); setFeedback("");
    }}>Bu ızgarayı temizle</button>
  </>;
}
export default function PairBoardFigure({ reference = false }: { reference?: boolean }) {
  return <figure className="pair-board">
    <figcaption>İki küme, iki çarpım sırası</figcaption>
    <p>A = {"{1, 3, 5}"} · B = {"{1, 3}"}</p>
    {reference ? <><Worked product="AB" /><Worked product="BA" />
      <p>3 × 2 = 2 × 3 = 6. (5, 1) ve (1, 5) farklıdır. İki bileşeni de 1 seçersen sırayı değiştirmek (1, 1) noktasını yerinden oynatmaz.</p>
    </> : <Practice />}
  </figure>;
}
