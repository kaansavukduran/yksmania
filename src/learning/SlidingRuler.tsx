import { useId } from "react";
import { anchors, signed, type readRuler } from "./movingZero";

const unit = 27;
const position = (n: number) => 195 + unit * n;
const windowLeft = 14;
const windowRight = 376;
const windowWidth = windowRight - windowLeft;
const ticks = Array.from({ length: 25 }, (_, i) => i - 12);

const pins = [
  { id: "A", value: anchors.a, color: "#ad4217", row: 164 },
  { id: "B", value: anchors.b, color: "#14518b", row: 192 },
];

export function SlidingRuler({ view }: { view: ReturnType<typeof readRuler> }) {
  const clip = useId();
  // Reserve half a division on either side of a number, including its sign.
  const firstLabel = Math.ceil((windowLeft + unit / 2 - position(0)) / unit) - view.shift;
  const lastLabel = Math.floor((windowRight - unit / 2 - position(0)) / unit) - view.shift;
  const shift = { transform: `translateX(${view.shift * unit}px)` };
  return <svg className="sliding-ruler" viewBox="0 0 390 220" role="img"
    aria-label={`A ${signed(view.left)}, B ${signed(view.right)}. Aralarındaki uzaklık ${view.gap} birim. A’dan sıfıra ${view.first}, sıfırdan B’ye ${view.second} birim.`}>
    <defs><clipPath id={clip}><rect x={windowLeft} y="80" width={windowWidth} height="58" rx="3" /></clipPath></defs>
    <rect x="2" y="3" width="386" height="214" rx="15" fill="#b67a4e" stroke="#5f3a27" strokeWidth="2" />
    <rect x="8" y="9" width="374" height="201" rx="10" fill="#f8e7c9" />
    <g stroke="#e6cd9e" strokeWidth="2" strokeLinecap="round">
      <line x1="21" y1="22" x2="96" y2="22" />
      <line x1="32" y1="31" x2="76" y2="31" />
      <line x1="41" y1="61" x2="92" y2="61" />
      <line x1="327" y1="33" x2="365" y2="33" />
      <line x1="335" y1="44" x2="354" y2="44" />
    </g>
    <g stroke="#403330" strokeWidth="2" fill="none">
      <path d={`M${position(anchors.a)} 42V28H${position(anchors.b)}V42`} />
    </g>
    <rect x="183" y="13" width="78" height="30" rx="9" fill="#46332a" />
    <text x="222" y="34" fill="#fff3de" textAnchor="middle" fontWeight="700" fontSize="17">{view.gap} birim</text>
    <g clipPath={`url(#${clip})`}>
      <g className="ruler-tape" style={shift}>
        <rect x="-141" y="80" width="672" height="58" fill="#ffce6d" />
        <path d="M-141 83H531" stroke="#ffe39b" strokeWidth="5" />
        <rect x="183" y="80" width="24" height="58" fill="#154e50" />
        {ticks.map(n => <g key={n} transform={`translate(${position(n)} 80)`}>
          <g stroke={n === 0 ? "#fff8e9" : "#342315"} strokeWidth="2">
            <line x1="0" y1="0" x2="0" y2="18" />
            <line x1={unit / 2} y1="0" x2={unit / 2} y2="8" />
          </g>
          {n >= firstLabel && n <= lastLabel && (
            <text textAnchor="middle" y="42" fill={n === 0 ? "#fff8e9" : "#342315"} fontSize={n < -9 ? 12 : 15} fontWeight="700">{signed(n)}</text>
          )}
        </g>)}
      </g>
    </g>
    <rect x={windowLeft} y="80" width={windowWidth} height="58" rx="3" fill="none" stroke="#6b4525" strokeWidth="2" />
    {pins.map(pin => <g key={pin.id} transform={`translate(${position(pin.value)} 0)`}>
      <g data-pin={pin.id}>
        <path d="M-11 66L0 80L11 66Z" fill={pin.color} />
        <circle cy="56" r="16" fill={pin.color} />
        <text y="62" textAnchor="middle" fontWeight="700" fontSize="18" fill="#fff">{pin.id}</text>
        <path d={`M0 138V${pin.row}`} stroke={pin.color} strokeWidth="2" strokeDasharray="4 3" />
      </g>
      <rect className="ruler-segment" y={pin.row - 3} width={unit} height="6" fill={pin.color}
        style={{ transform: `scaleX(${view.shift - pin.value})` }} />
      <circle cy={pin.row} r="5" fill={pin.color} />
    </g>)}
    <g className="ruler-origin" style={shift}>
      <path d="M195 138V201" stroke="#154e50" strokeWidth="3" />
      {pins.map(pin => <circle key={pin.id} cx="195" cy={pin.row} r="5" fill="white" stroke="#154e50" strokeWidth="2" />)}
    </g>
  </svg>;
}
