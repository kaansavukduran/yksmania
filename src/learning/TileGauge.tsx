import type { measureSquare } from "./rootMeasurement";

export function TileGauge({ row }: { row: ReturnType<typeof measureSquare> }) {
  const edge = 30 * row.side;
  const piece = edge / row.across;
  const base = edge + 42;
  const marker = 30 + 3 * row.mark;
  const ink = "#1e3040";
  return <svg viewBox={"0 0 360 " + (base + 72)} role="img" aria-label={row.reading + " " + row.proof}
    fill={ink} fontWeight="700" fontSize="17">
    <rect width="360" height={base + 72} rx="10" fill="#f6f2ea"/>
    <path d={"M30 32v-6h" + edge + "v6"} fill="none" stroke={ink} strokeWidth="2"/>
    <text x="30" y="20">{row.exact} cm</text>
    {Array.from({ length: row.across ** 2 }, (_, i) =>
      <g key={i} transform={"translate(" + (30 + i % row.across * piece) + " " + (42 + Math.floor(i / row.across) * piece) + ")"}>
        <rect data-ceramic={row.area} width={piece} height={piece} stroke={ink} strokeWidth="1.5"
          fill={i === 1 || i === 2 ? "#f7bb82" : "#8cd3c7"}/>
        <path d={"M5 " + (piece - 5) + "H" + (piece - 5) + "V5"} fill="none" stroke={ink} strokeOpacity=".32" strokeWidth="2"/>
        {piece > 64 && <text x={piece/2} y={piece/2 + 5} textAnchor="middle">{row.area} cm²</text>}
      </g>)}
    <g transform={"translate(0 " + base + ")"}>
      <rect x="16" width="328" height="43" rx="3" fill="#eed59c" stroke={ink}/>
      {Array.from({ length: 101 }, (_, i) =>
        <g key={i} transform={"translate(" + (30 + i * 3) + " 0)"}>
          <path d={"M0 0v" + (i%10===0 ? 17 : i%5===0 ? 12 : 6)} stroke={ink}/>
          {i%10 === 0 && <text y="36" textAnchor="middle">{i/10}</text>}
        </g>)}
      <text x="307" y="64">cm</text>
      <path d={"M" + (30 + edge) + " -6v24"} stroke={ink} strokeWidth="2" strokeDasharray="3 2"/>
      <g transform={"translate(" + marker + " 0)"} data-mm={row.mark}>
        <path d="M0 -12V20M-7-19H7L0-10Z" fill="#ae2d19" stroke="#ae2d19" strokeWidth="2"/>
      </g>
    </g>
  </svg>;
}
