import { useId, useState } from "react";
import { mirrorSeat, mirror, source, screen, stops, type RayPoint } from "./mirrorSeat";
import "./mirrorSeat.css";

function Ray({ a, b, ink }: { a: RayPoint; b: RayPoint; ink: string }) {
  const angle = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
  return <g data-ray="" fill={ink}>
    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={ink} strokeWidth={2.6} />
    <path d="M-6 -4 L5 0 L-6 4 Z" transform={`translate(${(a.x+b.x)/2} ${(a.y+b.y)/2}) rotate(${angle})`} />
  </g>;
}

function View({ index, opaque }: { index: number; opaque: boolean }) {
  const id = useId();
  const { point, reason, text, eye, hit, seat, angle } = mirrorSeat(index, opaque);
  const reflected = reason === "visible" || reason === "after";
  const red = "#ad351d";
  return <div className="mirror-view">
    <svg viewBox="0 0 306 234" role="img"
      aria-label={`${seat} koltuğu. ${opaque ? "Opak perde var." : "Perde yok."} ${text}`}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#5689a1"/><stop offset="1" stopColor="#bde3ea"/>
        </linearGradient>
      </defs>
      <rect width="306" height="234" rx="12" fill="#f5f1e5" />
      <g fill="#25354b" fontSize="16" textAnchor="middle" fontWeight="600">
        <text x="50" y="21">Lamba</text>
        <text x={eye.x} y="92">Göz {seat}</text>
        <text x="145" y="223">Ayna</text>
      </g>
      <path d="M12 190H294" stroke="#8d8677" strokeDasharray="3 5"/>
      <rect x={mirror.left} y={mirror.y} width={mirror.right - mirror.left} height="10" rx="2" fill={`url(#${id})`} stroke="#22415c" />
      <path d={`M${source.x} ${source.y}L${point.x} ${point.y}L${eye.x} ${eye.y}`} fill="none"
        stroke="#625d59" strokeWidth="1.8" strokeDasharray="3 5" />
      {reflected && <g stroke="#28526a" fill="none">
        <line x1={point.x} y1="128" x2={point.x} y2={point.y} strokeWidth="1.6" strokeDasharray="6 4" />
        {[-1,1].map(sign => <path key={sign} strokeWidth="2"
          d={`M${point.x} 166 A24 24 0 0 ${sign > 0 ? 1 : 0} ${point.x + sign * 24 * Math.sin(angle)} ${point.y - 24 * Math.cos(angle)}`}/>)}
      </g>}
      <Ray a={source} b={reason === "before" && hit ? hit : point} ink="#b6490b"/>
      {reflected && <Ray a={point} b={hit || eye} ink="#116463"/>}
      <circle cx={source.x} cy={source.y} r="10" fill="#f9c95e" stroke="#9a450f" strokeWidth="2"/>
      <circle cx={source.x} cy={source.y} r="3.6" fill="#fffef2"/>
      <g transform={`translate(${eye.x} ${eye.y})`}>
        <path d="M-14 0Q0 -17 14 0 Q0 17 -14 0Z" fill="white" stroke="#273445" strokeWidth="2"/>
        <circle r="6" fill="#287774"/><circle r="3" fill="#132c37"/><circle r="1.5" cx="-2" cy="-2" fill="white"/>
      </g>
      {opaque && <line x1={screen.left} x2={screen.right} y1={screen.y} y2={screen.y} stroke="#262b40" strokeWidth="6" />}
      {hit || reason === "outside" ? <path d="M-5 -5 L5 5 M5 -5 L-5 5"
        transform={`translate(${(hit || point).x} ${(hit || point).y})`} stroke={red} strokeWidth="3" />
        : <circle cx={point.x} cy={point.y} r="4" fill="#116463"/>}
    </svg>
    <p aria-live="polite" aria-atomic="true"><strong>{seat} koltuğu. </strong>{text}</p>
  </div>;
}

export default function MirrorSeatFigure({ reference = false }: { reference?: boolean }) {
  const [index, select] = useState(1);
  const [opaque, setOpaque] = useState(true);
  return <figure className="mirror-seat" data-mode={reference ? "sheet" : "lesson"}>
    <figcaption>Oklar ışığın izlediği yolu gösterir. Kısa siyah çizgi opak perdeyi, çarpı ise yolun kesildiği yeri gösterir.</figcaption>
    {reference ? <div className="mirror-pair">
      <View index={2} opaque /><View index={4} opaque />
    </div> : <>
      <fieldset><legend>Gözün yeri</legend>
        {stops.map((seat, i) => <button type="button" key={seat} aria-pressed={index === i}
          className="secondary" onClick={() => select(i)}>{seat}</button>)}
      </fieldset>
      <label><input type="checkbox" checked={opaque} onChange={e => setOpaque(e.target.checked)} />Opak perde</label>
      <View index={index} opaque={opaque} />
    </>}
    <p>Kesik gri yol, göze ulaşmak için gereken ama ışığın geçemediği kısmı gösterir. Kesik mavi çizgi aynanın normalidir.</p>
  </figure>;
}
