import { useState, type PointerEvent } from "react";
import {
  altitudeReading, decimal, firstFoot, hypotenuse, lastFoot, type AltitudeReading,
} from "./altitudeFoot";
import "./altitudeFoot.css";

const left = 32;
const baseY = 181;
const scale = 296 / hypotenuse;
const right = left + scale * hypotenuse;

function Drawing({reading, move}: {reading: AltitudeReading; move?: (n: number) => void}) {
  const {bh, hc, ab, ac, ah} = reading;
  const x = left + scale * bh;
  const y = baseY - scale * ah;
  // Each short side of the apex square is parallel to its corresponding leg.
  const towardB = {x: -7 * bh / ab, y: 7 * ah / ab};
  const towardC = {x: 7 * hc / ac, y: 7 * ah / ac};
  const footMarkX = x + (bh < hc ? 9 : -9);
  function movePointer(event: PointerEvent<SVGRectElement>) {
    const svg = event.currentTarget.ownerSVGElement;
    const transform = svg?.getScreenCTM();
    if (!move || !svg || !transform) return;
    const cursor = svg.createSVGPoint();
    cursor.x = event.clientX;
    cursor.y = event.clientY;
    const chartX = cursor.matrixTransform(transform.inverse()).x;
    move(Math.max(firstFoot, Math.min(lastFoot, Math.round(100 * (chartX - left) / scale))));
  }
  return <svg viewBox="0 0 360 221" role="img" focusable="false"
    aria-label={`A açısı dik. BC = 25 cm. H, B’den ${decimal(bh)} cm uzakta. AH ${reading.ahText}.`}>
    <polygon points={`${left},${baseY} ${x},${y} ${x},${baseY}`} className="altitude-foot-left"/>
    <polygon points={`${x},${baseY} ${x},${y} ${right},${baseY}`} className="altitude-foot-right"/>
    <polygon points={`${left},${baseY} ${x},${y} ${right},${baseY}`} className="altitude-foot-edge"/>
    <line x1={x} y1={y} x2={x} y2={baseY} className="altitude-foot-height"/>
    <g className="altitude-foot-marks">
      <polyline points={`${x+towardB.x},${y+towardB.y} ${x+towardB.x+towardC.x},${y+towardB.y+towardC.y} ${x+towardC.x},${y+towardC.y}`}/>
      <polyline points={`${x},${baseY-9} ${footMarkX},${baseY-9} ${footMarkX},${baseY}`}/>
    </g>
    <circle cx={x} cy={baseY} r="4" fill="currentColor"/>
    <g className="altitude-foot-labels" textAnchor="middle" fill="currentColor">
      <text x={x} y={y-11}>A</text><text x={left-9} y={baseY+20}>B</text>
      <text x={x} y={baseY+26}>H</text><text x={right+9} y={baseY+20}>C</text>
    </g>
    {move && <rect x={left} y={baseY-14} width={right-left} height="42" fill="transparent"
      className="altitude-foot-track" aria-hidden="true"
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        movePointer(event);
      }}
      onPointerMove={event => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) movePointer(event);
      }}/>}
  </svg>;
}

function Measures({reading: r}: {reading: AltitudeReading}) {
  return <div className="altitude-foot-measures">
    <p>BH = {decimal(r.bh)} cm · HC = {decimal(r.hc)} cm</p>
    <p>AB {r.abText} · AC {r.acText} · AH {r.ahText}</p>
    <dl>
      <div><dt>AB’nin izdüşümü BH</dt><dd>AB² = 25 × {decimal(r.bh)} = {decimal(r.abSquared)} cm²</dd></div>
      <div><dt>AC’nin izdüşümü HC</dt><dd>AC² = 25 × {decimal(r.hc)} = {decimal(r.acSquared)} cm²</dd></div>
      <div><dt>Yüksekliğin karesi</dt><dd>AH² = {decimal(r.bh)} × {decimal(r.hc)} = {decimal(r.ahSquared)} cm²</dd></div>
      <div><dt>Dik kenarların kareleri toplamı</dt><dd>{decimal(r.abSquared)} + {decimal(r.acSquared)} = 625 = BC² (cm²)</dd></div>
    </dl>
  </div>;
}

function Worked() {
  const start = altitudeReading(firstFoot);
  return <>
    <Drawing reading={start}/>
    <p>AB = 7 cm ve AC = 24 cm verildiğinde Pisagor’dan BC² = 7² + 24² = 625 cm², dolayısıyla BC = 25 cm bulunur.</p>
    <ol>
      <li>Öklid bağıntılarıyla izdüşümleri bul. BH = 7²/25 = {decimal(start.bh)} cm, HC = 24²/25 = {decimal(start.hc)} cm. Toplamları cetvelin boyu olan 25 cm’dir.</li>
      <li>Yüksekliği bul. AH² = BH × HC = {decimal(start.ahSquared)} cm². Pozitif kökü alırsan AH = {decimal(start.ah)} cm çıkar.</li>
      <li>Şimdi H’yi B’den 9 cm uzağa al. HC = 16 cm olur. Aşağıdaki ölçümler ikinci üçgeni verir.</li>
    </ol>
    <Measures reading={altitudeReading(900)}/>
  </>;
}

function Practice() {
  const [foot, setFoot] = useState(firstFoot);
  const reading = altitudeReading(foot);
  return <>
    <p>H’yi cetvel üzerinde kaydır. A köşesi de hareket eder ve A’daki açı dik kalır. Dik kenarların kareleri toplamını izle.</p>
    <Drawing reading={reading} move={setFoot}/>
    <label className="altitude-foot-slider">B’den H’ye uzaklık (cm)
      <input type="range" min={firstFoot/100} max={lastFoot/100} step="0.01" value={foot/100}
        aria-valuetext={`${decimal(reading.bh)} santimetre`}
        onChange={event=>setFoot(Math.round(event.currentTarget.valueAsNumber*100))}/>
    </label>
    <div className="altitude-foot-presets">
      <button type="button" className="secondary" aria-pressed={foot === firstFoot} onClick={()=>setFoot(firstFoot)}>7–24–25 üçgeni</button>
      <button type="button" className="secondary" aria-pressed={foot === 900} onClick={()=>setFoot(900)}>BH = 9 cm</button>
      <button type="button" className="secondary" aria-pressed={foot === 1250} onClick={()=>setFoot(1250)}>Orta nokta</button>
      <button type="button" className="secondary" onClick={()=>setFoot(hypotenuse*100-foot)}>H’yi yansıt</button>
    </div>
    <div role="status" aria-atomic="true"><Measures reading={reading}/></div>
  </>;
}

export default function AltitudeFootFigure({reference=false}: {reference?: boolean}) {
  return <figure className="altitude-foot"><figcaption>25 cm’lik hipotenüs üzerinde H noktası</figcaption>
    {reference ? <Worked/> : <Practice/>}
  </figure>;
}
