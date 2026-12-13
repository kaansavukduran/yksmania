import { clock, km, minuteLimit, type Chase } from "./coastalChase";

const busInk = "#993924";
const bikeInk = "#00655d";
const roadX = (position: number) => 36 + 26 * position;
const graphX = (minute: number) => 36 + 13 * minute;
const graphY = (position: number) => 350 - 13 * position;
const move = (x: number, y: number) => ({ transform: `translate(${x}px, ${y}px)` });

function Shore() {
  return <>
    <rect x="1" y="1" width="374" height="157" rx="12" fill="#fff2d0" />
    <circle cx="288" cy="23" r="16" fill="#ffb356" />
    <path d="M1 26Q48 4 86 22T176 19Q212 6 253 34H1Z" fill="#a6c7a3" />
    <path d="M1 31H375V53H1Z" fill="#8cd6dc" />
    <path d="M25 39h54m25 5h34m39-8h43m44 8h55m-13-9h40" fill="none" stroke="#effff4" strokeWidth="2" />
    <path d="M122 13q4-4 9 0q3-5 9-2m15 5q4-3 7 0q2-4 7-2" fill="none" stroke="#444453" strokeWidth="1.5" />
    <path d="M67 32L72 8H81L86 32ZM69 21H84" stroke="#6c3934" strokeWidth="1.5" fill="#fff8e2" />
    <path d="M66 9L76 3L87 9ZM70 16H83L84 22H69ZM64 30H91V34H64Z" fill="#ae3927" />
    <path d="M243 34V8M242 10L223 32H242ZM246 14V32H258Z" stroke="#425765" strokeWidth="1.3" fill="#fffbe2" />
    <path d="M221 35H261L254 41H229Z" fill="#3a4d64" />
    <path d="M1 51H375V91H1Z" fill="#cae8d9" />
    <path d="M1 92H375V133H1Z" fill="#455369" />
    <path d="M1 91H375M1 132H375" stroke="#fff9cc" strokeDasharray="10 7" strokeWidth="2" />
    {[0, 3, 6, 9, 12].map(pos => <g key={pos} transform={`translate(${roadX(pos)} 0)`}>
      <path d="M0 52V133" stroke="#102d47" strokeOpacity=".45" strokeDasharray="3 4" />
      <text y="151" fill="#25364a" textAnchor="middle" fontSize="15">{pos} km</text>
    </g>)}
  </>;
}

function Coach() {
  return <g stroke="#202731" strokeWidth="1.7">
    <path d="M-25 8V-9Q-25-14-20-14H14Q20-14 21-9L25 2V10H-25Z" fill="#ff9258" />
    <path d="M-21-10H17L20-2H-21ZM-10-10V-2M2-10V-2M12-10V-2" fill="#d9f5fa" />
    <path d="M-25 3H24" stroke="#fff1c7" strokeWidth="3" />
    {[-15, 14].map(x => <g key={x}><circle cx={x} cy="10" r="5" fill="#172333" /><circle cx={x} cy="10" r="2" fill="white" stroke="none" /></g>)}
  </g>;
}

function Rider() {
  return <g stroke="#153846" strokeWidth="2" fill="none">
    <circle cx="-11" cy="8" r="7" /><circle cx="11" cy="8" r="7" />
    <path d="M-11 8L-5-2H7L0 8H-11M-7-5L0 8M11 8L6-6H10" stroke={bikeInk} />
    <path d="M-5-4L0-12L7-5M-5-4L2 1L0 8" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="2" cy="-15" r="4" strokeWidth="1.4" fill="#fdce96" />
    <path d="M-3-15Q-2-24 8-16Z" fill={bikeInk} stroke="none" />
  </g>;
}

export function CoastalChaseDrawing({ state }: { state: Chase }) {
  const { minute, coach, cyclist, gap } = state;
  const cursor = graphX(minute);
  const track = (v: typeof coach) =>
    `M36 ${graphY(v.origin)}H${graphX(v.start)}L${graphX(minuteLimit)} ${graphY(v.end)}`;
  return <svg className="coastal-drawing" viewBox="0 0 376 384" role="img"
    aria-label={`Saat ${clock(minute)}. Otobüs ${km(coach.position)} km, bisikletli ${km(cyclist.position)} km konumunda. ${state.reading} Grafikte kare otobüsü, daire bisikletliyi gösterir.`}>
    <Shore />
    {gap === 0 && <path d={`M${roadX(coach.position)} 52v80`} stroke="#ffe047" strokeWidth="6" />}
    <g data-car="bike" style={move(roadX(cyclist.position), 73)}><Rider /></g>
    <g data-car="bus" style={move(roadX(coach.position), 111)}><Coach /></g>
    <rect x="1" y="164" width="374" height="219" rx="12" fill="#fffdf6" />
    <g fill="#233147" fontSize="15">
      <text x="45" y="181" fontWeight="700">Konum (km)</text>
      <text x="356" y="181" textAnchor="end">08.00’den sonra (dk)</text>
      {[0, 3, 6, 9, 12].map(pos => <g key={pos} transform={`translate(0 ${graphY(pos)})`}>
        <path d="M36 0H348" stroke="#c6d2d5" /><text x="29" y="5" textAnchor="end">{pos}</text>
      </g>)}
      {[0, 4, 8, 12, 16, 20, 24].map(t => <g key={t} transform={`translate(${graphX(t)} 0)`}>
        <path d="M0 194V350" stroke="#c6d2d5" /><text y="372" textAnchor="middle">{t}</text>
      </g>)}
    </g>
    <path d="M36 194V350H348" stroke="#283e50" strokeWidth="2" fill="none" />
    <path data-track="bus" d={track(coach)} stroke={busInk} strokeWidth="3.5" fill="none" />
    <path data-track="bike" d={track(cyclist)} stroke={bikeInk} strokeWidth="3.5" strokeDasharray="8 3" fill="none" />
    <path className="coastal-time" d="M0 194V350" style={move(cursor, 0)} stroke="#31435b" strokeWidth="2" strokeDasharray="3 3" />
    <g data-point="bus" style={move(cursor, graphY(coach.position))}>
      <rect x="-7" y="-7" width="14" height="14" stroke={busInk} strokeWidth="3" fill="#ffcfac" />
    </g>
    <g data-point="bike" style={move(cursor, graphY(cyclist.position))}>
      <circle r="5" stroke={bikeInk} strokeWidth="2.5" fill="#d2fff6" />
    </g>
  </svg>;
}
