import { useState, type PointerEvent } from "react";
import { gridMarks, signed, slopeRuler, slopeStart, type GridPoint } from "./slopeRuler";
import "./slopeRuler.css";

type PointName = keyof typeof slopeStart;
type Reading = ReturnType<typeof slopeRuler>;
const ink = "#213550";
const X = (x: number) => 190 + 42 * x;
const Y = (y: number) => 190 - 42 * y;
const snap = (v: number) => Math.max(-3, Math.min(3, Math.round(v)));

function lineEnd(a: GridPoint, dx: number, dy: number) {
  const limit = (p: number, d: number) => d ? (3.5 * Math.sign(d) - p) / d : Infinity;
  const t = Math.min(limit(a.x, dx), limit(a.y, dy));
  return { x: X(a.x + t*dx), y: Y(a.y + t*dy) };
}

type Move = (key: PointName, point: GridPoint) => void;

export function SlopePlot({ row, active = "B", move }: { row: Reading; active?: PointName; move?: Move }) {
  const { A, B, dx, dy, triangle, distance } = row;
  const ax = X(A.x), ay = Y(A.y), bx = X(B.x), by = Y(B.y);
  const start = distance ? lineEnd(A, -dx, -dy) : null;
  const end = distance ? lineEnd(A, dx, dy) : null;

  function drag(e: PointerEvent<SVGSVGElement>) {
    const svg = e.currentTarget;
    const matrix = svg.getScreenCTM();
    if (!move || !matrix || !e.isPrimary) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    const position = { x: snap((p.x - 190)/42), y: snap((190 - p.y)/42) };
    if (e.type === "pointerdown") {
      if (e.button !== 0) return;
      svg.setPointerCapture(e.pointerId);
      if (distance && Math.hypot(p.x - ax, p.y - ay) <= 21) return move("A", A);
      if (distance && Math.hypot(p.x - bx, p.y - by) <= 21) return move("B", B);
    }
    if (svg.hasPointerCapture(e.pointerId)) move(active, position);
  }

  const tag = (p: GridPoint, label: string, color: string) => {
    const width = label === "AB" ? 40 : 32;
    return <g data-label-plate="" data-handle={label} transform={`translate(${X(p.x)} ${Y(p.y)})`}>
      <rect x={-width/2} y="-16" width={width} height="32" rx={label === "A" ? 16 : 7} fill={color}/>
      <text y="6" fill="white">{label}</text>
    </g>;
  };

  return <svg viewBox="0 0 380 380" role="img" aria-label={row.points + ". " +
    (triangle ? "Yatay kenar " + Math.abs(dx) + ", düşey kenar " + Math.abs(dy) + " birim." : row.incline)}
    textAnchor="middle" fontSize="18" fontWeight="700" fill={ink}
    onPointerDown={move && drag} onPointerMove={move && drag} onPointerUp={move && drag}>
    <rect width="380" height="380" rx="16" fill="#f4f6ee"/>
    {gridMarks.map(n => <g key={n}>
      <g stroke={n ? "#b9c5cc" : ink} strokeWidth={n ? 1.5 : 2.5}>
        <line x1={X(n)} y1="43" x2={X(n)} y2="337"/>
        <line x1="43" y1={Y(n)} x2="337" y2={Y(n)}/>
      </g>
      <text x={X(n)} y="364">{signed(n)}</text>
      <text x="22" y={Y(n)+6}>{signed(n)}</text>
    </g>)}
    <path d="M182 46 L190 34 L198 46Z"/>
    <path d="M334 182 L346 190 L334 198Z"/>
    <text x="190" y="24">y</text>
    <text x="362" y="196">x</text>
    {triangle && <>
      <polygon points={`${ax},${ay} ${bx},${ay} ${bx},${by}`} fill="#337978" fillOpacity=".12"/>
      <line data-leg="x" x1={ax} y1={ay} x2={bx} y2={ay} stroke="#03685c" strokeWidth="4" strokeDasharray="10 4"/>
      <line data-leg="y" x1={bx} y1={ay} x2={bx} y2={by} stroke="#03685c" strokeWidth="4" strokeDasharray="4 3"/>
      <path d={`M${bx - 9*Math.sign(dx)} ${ay}v${-9*Math.sign(dy)}h${9*Math.sign(dx)}`} fill="none" stroke={ink} strokeWidth="2"/>
    </>}
    {start && end ? <>
      <line data-line="AB" x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="#9f4021" strokeWidth="2.5"/>
      <line data-segment="AB" x1={ax} y1={ay} x2={bx} y2={by} stroke="#9f4021" strokeWidth="5"/>
      {tag(A, "A", ink)}{tag(B, "B", "#913213")}
    </> : tag(A, "AB", ink)}
  </svg>;
}

export default function SlopeRulerFigure({ reference }: { reference?: boolean }) {
  const [points, update] = useState(slopeStart);
  const [active, select] = useState<PointName>("B");
  const row = slopeRuler(points);
  const move: Move = (key, point) => {
    select(key);
    update(current => ({ ...current, [key]: point }));
  };
  return <figure className="slope-ruler" data-mode={reference ? "paper" : "explore"}>
    <figcaption>İki durak arasındaki düz yol</figcaption>
    <p>Bir kare kenarı 1 km. Kalın çizgi düz yolu gösterir. Üçgen oluştuğunda kesik çizgiler yatay ve düşey adımları gösterir.</p>
    {!reference && <p>A veya B’yi sürükle. Dilersen noktayı seçip kaydırıcıları ok tuşlarıyla değiştir.</p>}
    <SlopePlot row={row} active={active} move={reference ? undefined : move}/>
    {!reference && <fieldset>
      <legend>Hangi durak taşınsın?</legend>
      {(["A", "B"] as const).map(k => <button key={k} className="secondary" type="button"
        aria-pressed={active === k} onClick={() => select(k)}>{k} noktası</button>)}
      {(["x", "y"] as const).map(axis => <label key={axis}>{active} · {axis} = {signed(points[active][axis])}
        <input type="range" min="-3" max="3" step="1" aria-label={active + " noktası " + axis}
          value={points[active][axis]} onChange={e => move(active, { ...points[active], [axis]: Number(e.currentTarget.value) })}/>
      </label>)}
      <button className="secondary" type="button" onClick={() => { update(slopeStart); select("B"); }}>İlk konuma dön</button>
    </fieldset>}
    <div role={reference ? undefined : "status"} aria-atomic="true">
      <strong>{row.points}</strong>
      <p>{row.changes}</p>
      <p>Uzaklık = {row.length} km</p>
      <p>{row.incline}</p>
    </div>
    {reference && <p>B’yi (−2; −1) konumuna taşırsan yol düşey olur. Uzaklık 3 km, eğim tanımsız. B, A ile çakışırsa uzaklık 0 olur. Bir noktadan sonsuz sayıda doğru geçer.</p>}
  </figure>;
}
