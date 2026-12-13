import { useId } from "react";
import type { Layout } from "./algebraTiles";

const unit = 24;
const translate = (x: number, y: number) => `translate(${x}px, ${y}px)`;

export function AlgebraTileBoard({ layout }: { layout: Layout }) {
  const grid = useId();
  const { x, right, below, stock, bars, squares, spare, missing } = layout;
  const width = unit * layout.width;
  const height = unit * layout.height;
  const left = 198 - width / 2;
  const top = 190 - height / 2;
  const side = unit * x;
  const label = `Bir x² karosu, sağda ${right} ve altta ${below} tane x karosu. ${stock} birim kare. ` +
    `Çerçeve ${layout.widthLabel} ile ${layout.heightLabel}. Boş yer ${missing}, artan kare ${spare}.`;
  return <svg className="algebra-board" role="img" aria-label={label} viewBox="0 0 360 388">
    <defs>
      <pattern id={grid} patternUnits="userSpaceOnUse" x={left} y={top} width={unit} height={unit}>
        <path d="M0 24V0H24" fill="none" stroke="#466473" strokeWidth=".8" />
      </pattern>
    </defs>
    <rect x="1" y="1" width="358" height="386" rx="12" fill="#143545" />
    <rect x="7" y="7" width="346" height="330" fill={`url(#${grid})`} />
    <g className="algebra-piece" style={{ transform: translate(left, top) }}>
      <g stroke="#d2e9ed" strokeWidth="1.5" fill="none">
        <path d={`M0 -5V-12H${width}V-5`} />
        <path d={`M-5 0H-12V${height}H-5`} />
      </g>
      <g textAnchor="middle" fill="#fff" fontWeight="700" fontSize="19">
        <text x={width / 2} y="-18">{layout.widthLabel}</text>
        <text transform={`translate(-19 ${height / 2}) rotate(-90)`}>{layout.heightLabel}</text>
      </g>
      <rect width={side} height={side} rx="4" fill="#9fc4ff" stroke="#132d47" strokeWidth="2" />
      <rect x="5" y="5" width={side - 10} height={side - 10} rx="3" stroke="#dceaff" strokeWidth="2" fill="none" />
      <text x={side / 2} y={side / 2} dy=".32em" textAnchor="middle" fill="#102d55" fontWeight="700" fontSize="30">x²</text>
    </g>
    <rect x="8" y="344" width="344" height="36" rx="7" fill="#0a2432" />
    <text x="18" y="368" fill="#ffde9b" fontSize="17" fontWeight="700">Artan · {spare}</text>
    {squares.map(square => {
      const held = square.kind === "spare";
      const empty = square.kind === "empty";
      const px = (held ? 130 : left) + unit * square.col;
      const py = (held ? 350 : top) + unit * square.row;
      return <g key={square.id} className="algebra-piece" data-cell={square.kind} style={{ transform: translate(px, py) }}>
        {empty ? <>
          <rect x="1.5" y="1.5" width="21" height="21" rx="2" stroke="#ffbdad" strokeWidth="2" strokeDasharray="4 2" fill="#582f30" />
          <path d="M7 12H17M12 7V17" stroke="#ffddd4" strokeWidth="2" />
        </> : <>
          <rect width={unit} height={unit} rx="3" stroke="#5c4020" strokeWidth="1.5" fill="#ffce73" />
          <text x="12" y="17" textAnchor="middle" fontSize="14" fontWeight="700" fill="#49310c">1</text>
        </>}
      </g>;
    })}
    {bars.map(bar => {
      const center = translate(left + (bar.col + bar.w / 2) * unit, top + (bar.row + bar.h / 2) * unit);
      return <g key={bar.id} className="algebra-piece" data-bar={bar.id} data-angle={bar.angle}
        style={{ transform: `${center} rotate(${bar.angle}deg)` }}>
        <rect x={-unit / 2} y={-side / 2} width={unit} height={side} rx="3" fill="#6ddbbe" stroke="#114447" strokeWidth="2" />
        <g stroke="#dbfff5" strokeWidth="2">
          <path d={`M-7 ${-side / 2 + 5}h14`} />
          <path d={`M-7 ${side / 2 - 5}h14`} />
        </g>
        <text className="algebra-piece" style={{ transform: `rotate(${-bar.angle}deg)` }}
          y="5" textAnchor="middle" fill="#102f32" fontSize="17" fontWeight="700">x</text>
      </g>;
    })}
  </svg>;
}
