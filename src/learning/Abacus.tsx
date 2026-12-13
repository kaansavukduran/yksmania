import { changeBoard, places, readBoard, rods, type Board, type Place } from "./beadExchange";

type Props = { board: Board; source?: Place | null; pick?: (place: Place) => void };
const colors = [
  ["#a14621", "#f48346", "#ffcf8f"],
  ["#165a5d", "#2ca09b", "#98efe5"],
  ["#343f92", "#697bd9", "#bfccff"],
];

export function Abacus({ board, source = null, pick }: Props) {
  const { counts, total, pending } = readBoard(board);
  const heights = [0, 0, 0];
  const x = (place: Place) => 300 - 120 * place;
  const parts = rods.map(p => counts[p] + " " + places[p].unit);
  return <div className="bead-stage">
    <svg viewBox="0 0 360 288" role="img" aria-label={parts.join(", ") + ". Toplam " + total + "."}>
      <rect x="4" y="4" width="352" height="280" rx="16" fill="#aa643a" stroke="#532e22" strokeWidth="3" />
      <rect x="11" y="11" width="338" height="266" rx="11" fill="#e3ac6a" />
      {rods.map(p => <g key={p} transform={`translate(${x(p)} 0)`}>
        <rect x="-48" y="17" rx="9" width="96" height="197" fill="#fcf0d1" stroke="#683818" strokeWidth="2" />
        <path d="M-4 18H4V213H-4Z" fill="#85664a" />
        <path d="M-1 18V213" stroke="#eac89a" strokeWidth="3" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M-46 ${204 - i * 18}h${i === 4 ? 13 : 7}`} stroke="#88582b" strokeWidth="2" />)}
        <rect x="-47" y="221" rx="7" width="94" height="50" fill="#fff3d3" />
        <g fill="#3f281e" textAnchor="middle" fontSize="17" fontWeight="700">
          <text y="241">{places[p].name}</text>
          <text y="262">{counts[p]} × {places[p].weight}</text>
        </g>
      </g>)}
      {board.beads.map(({ place, id }) => {
        const level = ++heights[place];
        const raised = place === source && level === counts[place];
        const palette = colors[place];
        const y = 222 - 18 * level - (raised ? 13 : 0);
        return <g key={id} className="abacus-bead" data-place={place} data-level={level}
          style={{ transform: `translate(${x(place)}px, ${y}px)` }}>
          {raised && <rect x="-36" y="-12" width="72" height="24" rx="12" fill="#ffdb52" stroke="#312415" strokeWidth="2" />}
          <rect x="-29" y="-8" width="58" height="16" rx="8" fill={palette[0]} stroke="#392f24" strokeWidth="1.4" />
          <rect x="-27" y="-7" width="54" height="12" rx="6" fill={palette[1]} />
          <path d="M-18 -4H5M10 -4H13" fill="none" stroke={palette[2]} strokeWidth="3" strokeLinecap="round" />
        </g>;
      })}
      {pending !== null && <rect x={x(pending) - 35} y="28" width="70" height="187" rx="10" stroke="#49271a"
        strokeDasharray="5 3" strokeWidth="2.5" fill="none" />}
    </svg>
    {pick && <div className="bead-rods">
      {rods.map(p => <button type="button" key={p} aria-label={places[p].name} aria-pressed={source === p}
        disabled={pending !== null || (source === null ? !counts[p] : source !== p && changeBoard(board, { kind: "move", from: source, to: p }) === board)}
        onClick={() => pick(p)} />)}
    </div>}
  </div>;
}
