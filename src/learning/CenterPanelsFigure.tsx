import { useState, type PointerEvent } from "react";
import { centerPanels, centerStart, type Construction } from "./centerPanels";
import { geometry031Bounds } from "./geometryFoundation031Model";
import "./centerPanels.css";

const x = (n: number) => 22 + 20*n;
const y = (n: number) => 186 - 20*n;
type Point = typeof centerStart;

export function CenterSketch({ panel, vertices, show, move }: {
  panel: Construction; vertices: Point[]; show: boolean; move?: (p: Point) => void;
}) {
  const drag = (event: PointerEvent<SVGCircleElement>) => {
    const hit = event.currentTarget;
    if (!move || !hit.hasPointerCapture(event.pointerId)) return;
    const matrix = hit.ownerSVGElement?.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    move({ x: geometry031Bounds(Math.round((p.x - 22)/20), 2, 8), y: geometry031Bounds(Math.round((186 - p.y)/20), 3, 8) });
  };
  const { name, center, lines, extensions, where, helpers } = panel;
  const A = vertices[0];
  return <div>
    <strong>{name}</strong>
    <svg viewBox="0 0 244 264" role="img" aria-label={name + ". " + where + ". " + (show ? helpers + " çizildi." : "")}>
      <rect width="244" height="264" fill="#fcf6ed" rx="14"/>
      <polygon points={vertices.map(p => x(p.x) + "," + y(p.y)).join(" ")} stroke="#25334d" strokeWidth="4" fill="#e2eff1"/>
      {show && extensions?.map(([p,q], i) => <line key={i} stroke="#25334d" strokeWidth="3" strokeDasharray="6 4"
        x1={x(p.x)} y1={y(p.y)} x2={x(q.x)} y2={y(q.y)}/>)}
      {show && lines.map(([p,q], i) => <line data-guide={i} key={i} stroke="#006657" strokeWidth="3"
        x1={x(p.x)} y1={y(p.y)} x2={x(q.x)} y2={y(q.y)}/>)}
      <circle cx={x(A.x)} cy={y(A.y)} r="13" strokeWidth="3" fill="none" stroke="#25334d"/>
      <polygon transform={"translate("+x(center.x)+" "+y(center.y)+")"} points="0,-10 10,0 0,10 -10,0"
        fill="#ffad56" stroke="#712c11" strokeWidth="3"/>
      {move && <circle className="center-grip" cx={x(A.x)} cy={y(A.y)} r="38" fill="transparent"
        onPointerDown={event => event.currentTarget.setPointerCapture(event.pointerId)} onPointerMove={drag}/>}
    </svg>
    <div>{show && helpers + " · "}<strong>{where}</strong></div>
  </div>;
}

function Compare() {
  const [choice, select] = useState("");
  return <fieldset>
    <legend>Bir üçgenin yalnız iki merkezi dışarıda. Bunlar hangileri?</legend>
    {["G ve H", "I ve O", "O ve H"].map(item => <button className="secondary" type="button" key={item}
      aria-pressed={choice === item} onClick={() => select(item)}>{item}</button>)}
    <div role="status">{choice && <p>{choice === "O ve H" ? "Doğru. Geniş açılı üçgende O ve H dışarıdadır."
      : choice === "G ve H" ? "G, kenarortayların kesişimi. Her zaman içeride kalır."
      : "I, iç açıortayların kesişimi. Üçgenin içine çizilen çemberin merkezidir."}</p>}</div>
  </fieldset>;
}

export default function CenterPanelsFigure({ reference }: { reference?: boolean }) {
  const [point, set] = useState(centerStart);
  const [show, toggle] = useState(true);
  const row = centerPanels(point);
  return <figure className="center-panels" data-mode={reference ? "solved" : "try"}>
    <figcaption>Dört çizimin ölçeği aynı</figcaption>
    <p>Halka tepedeki A köşesini, baklava işareti merkezi gösterir. Tabanın sol ucu B, sağ ucu C. BC uzunluğu 10 birim.</p>
    {!reference && <>
      <p>Halkayı sürükle veya kaydırıcıları kullan. Dört çizim birlikte değişir.</p>
      {(["x", "y"] as const).map(key => {
        const label = key === "x" ? "B’den sağa" : "Tabandan yukarı";
        return <label key={key}>{label} · {point[key]} birim
          <input type="range" min={key === "x" ? 2 : 3} max={8} step={1} value={point[key]} aria-label={label}
            onChange={event => set({ ...point, [key]: event.currentTarget.valueAsNumber })}/>
        </label>;
      })}
      {(["Dar", "Dik", "Geniş"]).map((kind,i) => {
        const height = [7,4,3][i];
        return <button className="secondary" type="button" key={kind} aria-pressed={point.x === 2 && point.y === height}
          onClick={() => set({ x: 2, y: height })}>{kind} açılı</button>;
      })}
      <button type="button" className="secondary" aria-pressed={show} onClick={() => toggle(!show)}>
        {show ? "Yardımcı çizgileri gizle" : "Yardımcı çizgileri göster"}</button>
    </>}
    <div className="center-grid">{row.panels.map(panel =>
      <CenterSketch key={panel.name} panel={panel} vertices={row.vertices} show={show} move={reference ? undefined : set}/>
    )}</div>
    <p className="center-reading" role="status" aria-atomic="true"><strong>{row.type} üçgen.</strong> {row.reason}</p>
    {reference ? <p>Halkayla merkez işaretinin çakıştığı çizimde H = A. O ile B ve C arasındaki uzaklıklar beşer birimdir.</p> : <Compare/>}
  </figure>;
}
