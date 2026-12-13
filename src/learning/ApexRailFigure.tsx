import { useState, type PointerEvent } from "react";
import {
  compareRails, maxHeight, maxX, minHeight, minX, railBase, railMeasurement, type RailMeasurement,
} from "./apexRail";
import "./apexRail.css";

const origin = 78;
const baseY = 165;
const scale = 20;

function Diagram({reading, move, ghost}: {ghost?: RailMeasurement; reading: RailMeasurement; move?: (x: number) => void}) {
  const {x, height, foot} = reading;
  const end = origin + scale*railBase;
  const cx = origin + scale*x;
  const cy = baseY - scale*height;
  const labelBase = ghost ? Math.min(cy, baseY - scale * ghost.height) : cy;
  const mark = x >= railBase ? -8 : 8;
  function slide(event: PointerEvent<SVGRectElement>) {
    const svg = event.currentTarget.ownerSVGElement;
    const transform = svg?.getScreenCTM();
    if (!move || !svg || !transform) return;
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const localX = point.matrixTransform(transform.inverse()).x;
    move(Math.max(minX, Math.min(maxX, Math.round((localX-origin)/scale))));
  }
  return <svg viewBox="0 0 316 205" role="img" focusable="false"
    aria-label={`ABC üçgeni. AB = 8 cm, dikme CH = ${height} cm. ${foot}${ghost ? ` Kesikli çizgi tutulan ölçümü gösteriyor. x = ${ghost.x} cm, h = ${ghost.height} cm.` : ""}`}>
    <line x1="19" x2="298" y1={cy} y2={cy} className="apex-rail-guide"/>
    <line x1="19" x2={origin} y1={baseY} y2={baseY} className="apex-rail-extension"/>
    <line x1={end} x2="298" y1={baseY} y2={baseY} className="apex-rail-extension"/>
    <polygon points={`${origin},${baseY} ${end},${baseY} ${cx},${cy}`} className="apex-rail-triangle"/>
    {ghost && <polyline className="apex-prior" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5"
      points={`${origin},${baseY} ${origin+scale*ghost.x},${baseY-scale*ghost.height} ${end},${baseY}`}/>}
    <line x1={cx} x2={cx} y1={cy} y2={baseY} className="apex-rail-height"/>
    <polyline points={`${cx},${baseY-8} ${cx+mark},${baseY-8} ${cx+mark},${baseY}`} className="apex-rail-square"/>
    {labelBase < cy && <line x1={cx} y1={labelBase} x2={cx} y2={cy} stroke="currentColor" strokeWidth="1"/>}
    <circle cx={cx} cy={cy} r="4" fill="currentColor"/>
    <g className="apex-rail-labels" textAnchor="middle" fill="currentColor">
      <text x={cx} y={labelBase-12}>C</text>
      <text x={origin} y={baseY+23}>{x === 0 ? "A = H" : "A"}</text>
      <text x={end} y={baseY+23}>{x === railBase ? "B = H" : "B"}</text>
      {x !== 0 && x !== railBase && <text x={cx} y={baseY+23}>H</text>}
    </g>
    {move && <rect x="17" y={cy-12} width="282" height="26" fill="transparent" className="apex-rail-hit" aria-hidden="true"
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        slide(event);
      }}
      onPointerMove={event => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) slide(event);
      }}/>}
  </svg>;
}

const formula = ({height,area}: RailMeasurement) => `8 × ${height} / 2 = ${area} cm²`;

function Practice() {
  const [x, setX] = useState(3);
  const [height, setHeight] = useState(4);
  const [first, setFirst] = useState(() => railMeasurement(3,4));
  const [compare, setCompare] = useState(false);
  const current = railMeasurement(x,height);
  return <>
    <Diagram reading={current} move={setX} ghost={compare ? first : undefined}/>
    <button type="button" className="secondary" aria-pressed={compare}
      onClick={() => setCompare(!compare)}>Tutulan ölçümü kesikli çizgiyle göster</button>
    <label>Tepeyi rayda kaydır (cm)
      <input type="range" min={minX} max={maxX} step="1" value={x}
        aria-valuetext={`A’dan sağa doğru ölçülen konum: ${x} santimetre`}
        onChange={event => setX(event.currentTarget.valueAsNumber)}/>
    </label>
    <label>Rayın tabandan yüksekliği (cm)
      <input type="range" min={minHeight} max={maxHeight} step="1" value={height}
        aria-valuetext={`${height} santimetre`} onChange={event => setHeight(event.currentTarget.valueAsNumber)}/>
    </label>
    <p>A’nın yatay konumu 0, B’ninki 8 cm. Eksi değer A’nın solunu gösterir.</p>
    <button type="button" className="secondary" onClick={() => setFirst(current)}>Bu ölçümü karşılaştırmaya al</button>
    <div role="status" aria-atomic="true" className="apex-rail-readings">
      <p><strong>Tutulan ölçüm</strong> · x = {first.x} cm, h = {first.height} cm, alan {first.area} cm².</p>
      <p><strong>Şimdiki ölçüm</strong> · x = {x} cm, h = {height} cm, alan {formula(current)}. {current.foot}</p>
      <p>{compareRails(first,current)}</p>
    </div>
  </>;
}

function Worked() {
  const first = railMeasurement(3,4);
  const slide = railMeasurement(10,4);
  const lift = railMeasurement(10,6);
  return <>
    <Diagram reading={slide}/>
    <ol>
      <li>C, A’nın {first.x} cm sağında ve tabandan {first.height} cm yukarıda. Kalıbın alanı {formula(first)}.</li>
      <li>C’yi aynı rayda B’nin 2 cm sağına kaydır. Şekilde H, AB’nin uzantısında. Taban yine AB = 8 cm, dikme CH = {slide.height} cm. Alan {formula(slide)}.</li>
      <li>Konumu koruyup rayı {lift.height} cm yüksekliğe çıkar. Alan {formula(lift)}. {compareRails(slide,lift)}</li>
    </ol>
  </>;
}

export default function ApexRailFigure({reference=false}: {reference?: boolean}) {
  return <figure className="apex-rail"><figcaption>Üçgen yelken kalıbı · AB = 8 cm</figcaption>
    {reference ? <Worked/> : <Practice/>}
  </figure>;
}
