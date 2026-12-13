import type { readPulse } from "./stripPulse";

type Pulse = ReturnType<typeof readPulse>;
const ink = "#233141";

export function Ribbons({ row }: { row: Pulse }) {
  const scale = 276 / Math.max(...row.strips.map(s => s.length));
  return <svg viewBox="0 0 340 148" role="img" aria-label={row.cutting} fill={ink} fontSize="17" fontWeight="700">
    <rect width="340" height="148" rx="10" fill="#f5f1e7"/>
    {row.strips.map((s,i) => <g key={s.label} transform={"translate(44 " + (34 + 67 * i) + ")"}>
      <text y="-9">{s.length} cm</text>
      <text x="-28" y="21">{s.label}</text>
      {Array.from({ length: s.full }, (_,k) =>
        <g key={k} transform={"translate(" + k * row.size * scale + " 0)"} data-piece={row.size}>
          <rect width={row.size * scale} height="30" fill={i ? "#87d5cc" : "#fac788"} stroke={ink} strokeWidth="1.5"/>
          <path d={"M3 25H" + (row.size * scale - 3)} stroke={ink} strokeDasharray="3 3"/>
        </g>)}
      {!!s.rem && <g transform={"translate(" + s.full * row.size * scale + " 0)"} data-extra={s.rem}>
        <rect width={s.rem * scale} height="30" stroke={ink} fill="#ffe6df"/>
        {Array.from({ length: s.rem }, (_, j) =>
          <path key={j} d={"M" + (scale * j + 2) + " 28L" + (scale * (j+1) - 2) + " 2"} stroke="#982e21" strokeWidth="2"/>)}
      </g>}
    </g>)}
  </svg>;
}

export function PulseTrack({ row }: { row: Pulse }) {
  const x = (time: number) => 48 + 268 * time / row.period;
  const pos = x(row.time);
  return <svg viewBox="0 0 340 144" role="img" aria-label={row.history + ". " + row.rhythm} fill={ink} fontSize="17" fontWeight="700">
    <rect width="340" height="144" rx="10" fill="#f5f1e7"/>
    <text y="24" x={Math.min(292,pos)} textAnchor="middle">{row.time} sn</text>
    <path d={"M" + pos + " 32V130"} stroke={ink} strokeWidth="2" strokeDasharray="5 3"/>
    {row.strips.map((s,i) => <g key={s.label} transform={"translate(0 " + (55+i*53) + ")"}>
      <text x="16" y="6">{s.label}</text>
      <path d="M48 0H316" stroke="#536377" strokeWidth="2"/>
      {s.pulses.map(time => <g key={time} transform={"translate(" + x(time) + " 0)"} data-pulse={time}
        fill={i ? "#87d5cc" : "#fac788"} stroke={ink} strokeWidth="2">
        {i ? <rect x="-6" y="-6" width="12" height="12"/> : <circle r="7"/>}
        {time === row.time && <circle className="strip-hit" r="10" fill="none"/>}
      </g>)}
    </g>)}
  </svg>;
}
