import { gateText, tickValues, type gateReading } from "./intervalGates";

type Reading = ReturnType<typeof gateReading>;
const x = (n: number) => 180 + 30 * n;
const ink = "#203043";
const paper = "#f6f2e9";
const lowColor = "#a04b22";
const highColor = "#126d68";

function Boundary({ pos, level, closed, color }: { pos: number; level: number; closed: boolean; color: string }) {
  return <circle cx={pos} cy={level} r="8" stroke={color} strokeWidth="3"
    fill={closed ? color : paper} data-closed={String(closed)}/>;
}

export function GateStage({ row }: { row: Reading }) {
  const a = x(row.low), b = x(row.high);
  const mid = (a + b) / 2;
  return <svg role="img" viewBox="0 0 360 230" aria-label={row.label} fill={ink} fontWeight="700" fontSize="16" textAnchor="middle">
    <rect width="360" height="230" rx="10" fill={paper}/>
    <text x="21" y="40" fill={lowColor}>Alt</text>
    <text x="21" y="120">Ve</text>
    <text x="21" y="202" fill={highColor}>Üst</text>
    {[34,115,196].map(y => <g key={y} transform={"translate(0 " + y + ")"}>
      <path d="M40 0H342" stroke="#596775" strokeWidth="1.5"/>
      {tickValues.map(n => <path key={n} d={"M" + x(n) + " -5v10"} stroke={ink} strokeWidth="1.5"/>)}
    </g>)}
    {tickValues.map(n => <text key={n} x={x(n)} y="148" fontSize="18">{gateText(n)}</text>)}
    <g fill="none" strokeWidth="2" strokeDasharray="4 4">
      <path stroke={lowColor} d={"M" + a + " 45V108"}/>
      <line x1={b} y1="185" x2={b} y2="158" stroke={highColor}/>
      <line x1={b} y1="128" x2={b} y2="123" stroke={highColor}/>
    </g>
    <g fill="none" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      <path stroke={lowColor} d={"M" + a + " 34H340m-8-7 8 7-8 7"}/>
      <path stroke={highColor} d={"M" + b + " 196H39m8-7-8 7 8 7"}/>
    </g>
    <Boundary pos={a} level={34} closed={row.lowClosed} color={lowColor}/>
    <Boundary pos={b} level={196} closed={row.highClosed} color={highColor}/>
    {!row.empty && <g data-interval={row.notation}>
      {a !== b && <>
        <path d={"M" + a + " 115H" + b} stroke={ink} strokeWidth="6"/>
        <path d={"M" + mid + " 105l-8-14h16Z"} fill={ink} data-midpoint={row.midpoint}/>
        <Boundary pos={a} level={115} closed={row.lowClosed} color={ink}/>
      </>}
      <Boundary pos={b} level={115} closed={row.highClosed} color={ink}/>
    </g>}
  </svg>;
}
