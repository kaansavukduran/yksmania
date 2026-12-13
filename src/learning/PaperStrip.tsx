import { layers, type readStrip } from "./foldedStrip";

const span = 320;
const left = 20;

export function FoldStack({ folds }: { folds: number }) {
  const count = layers(folds);
  const width = span / count;
  const hinge = left + width;
  return <svg viewBox="0 0 360 165" role="img" aria-label={`${folds} katlama. Üst üste ${count} katman. Kapladığı genişlik bütünün 1/${count} kadarı.`}>
    <rect x="3" y="7" width="354" height="155" rx="12" fill="#143f49" />
    <rect x={left} y="64" width={span} height="46" fill="#245661" stroke="#b6e3d8" strokeDasharray="5 4" />
    {Array.from({ length: count }, (_, i) => {
      const offset = (count - 1 - i) * 2.7;
      return <rect key={i} data-layer={i} x={left + offset * .6} y={64 + offset} width={width} height="46"
        stroke="#5e4129" fill={i % 2 ? "#fcd680" : "#fff1c9"} />;
    })}
    {folds > 0 && <g key={folds} transform={`translate(${hinge} 64)`}>
      <g className="paper-flap">
        <rect width={width} height="46" fill="#ffe8a5" stroke="#694b27" />
        <path d={`M${width - 9} 6V40`} stroke="#d36645" strokeWidth="3" />
        <path d="M4 1V45" stroke="#ae773c" strokeDasharray="3 3" />
      </g>
    </g>}
    {Array.from({ length: count + 1 }, (_, i) => <path key={i}
      d={`M${left + i * width} 139v10`} stroke="#c7ebdf" strokeWidth="1.8" />)}
    <path d="M20 144H340" stroke="#c7ebdf" />
    <path d={`M20 144h${width}`} stroke="#ffca60" strokeWidth="4" />
    {folds > 0 && <g stroke="#ffe2a8" strokeWidth="2.5" fill="none" strokeLinecap="round">
      <path d={`M${hinge + width * .68} 51q${-width * .68} -59 ${-width * 1.36} 0`} />
      <path d={`M${hinge - width * .68} 51l3 -10m-3 10l11 -1`} />
    </g>}
  </svg>;
}

export function MarkedStrip({ view, checked }: { view: ReturnType<typeof readStrip>; checked: boolean }) {
  const edge = span * view.painted / view.parts;
  const x = span * view.marker / 1000;
  const aligned = checked && view.comparison === 0;
  return <svg viewBox="0 0 360 172" role="img"
    aria-label={`${view.parts} eş parçanın ${view.painted} tanesi boyalı. İşaretin ${view.guess}.${aligned ? " Aynı noktada." : ""}`}>
    <rect x="3" y="4" width="354" height="164" rx="12" fill="#143f49" />
    <g transform="translate(20 0)">
      <rect y="28" width={span} height="50" fill="#fff1c9" />
      <rect y="28" width={edge} height="50" fill="#5cd3b8" />
      {Array.from({length: view.parts - 1}, (_, i) => <path key={i} data-crease={i}
        d={`M${span * (i + 1) / view.parts} 28v50`} stroke="#493e30" strokeWidth="1.5" strokeDasharray="4 3" />)}
      {Array.from({length: view.painted}, (_, i) => <path key={i}
        d={`M${span * (i + .5) / view.parts - 6} 54l4 4 9 -11`} stroke="#114b49" strokeWidth="3" fill="none" />)}
      <path d="M0 121H320" stroke="#f2fffe" strokeWidth="2" />
      {Array.from({length: 41}, (_, i) => <path key={i}
        d={`M${i * 8} 121v${i % 4 ? 5 : 10}`} stroke="#f2fffe" strokeWidth="1.5" />)}
      <g fill="#f2fffe" fontSize="18" textAnchor="middle">
        <text y="154">0</text><text x="320" y="154">1</text>
      </g>
      <g className="paper-edge" style={{ transform: `translateX(${edge}px)` }}>
        <path d="M0 21V78" stroke="#432f21" strokeWidth="3" />
        <path d="M0 78V121" stroke="#fff" strokeWidth="2" strokeDasharray="3 3" />
      </g>
      <g className="decimal-pin" style={{ transform: `translateX(${x}px)` }}>
        <path d="M-8 99H8L0 112Z" fill="#ffcf68" />
        <circle cy="121" r={aligned ? 9 : 6} fill="#ffcf68" stroke="#382c1c" strokeWidth="2" />
        {aligned && <path d="M-5 121l4 4 6 -8" stroke="#352102" fill="none" strokeWidth="2.5" />}
      </g>
    </g>
  </svg>;
}
