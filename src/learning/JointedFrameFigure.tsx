import { useState } from "react";
import { frameModes, frameNumber as fmt, jointedFrame, type FrameMode, type Lock, type Locks } from "./jointedFrame";
import "./jointedFrame.css";

type Pin = { x: number; y: number };
const ink = "#22374b";
function angleMark(p: Pin, a: Pin, b: Pin) {
  const step = (q: Pin) => {
    const dx = q.x - p.x, dy = q.y - p.y, f = 13 / Math.hypot(dx, dy);
    return { x: dx * f, y: dy * f };
  };
  const u = step(a), v = step(b);
  return <polyline fill="none" stroke={ink} strokeWidth="2.3" points={[
    [p.x + u.x, p.y + u.y], [p.x + u.x + v.x, p.y + u.y + v.y], [p.x + v.x, p.y + v.y],
  ].join(" ")} />;
}

function Beam({ from, to, arrows, name }: { from: Pin; to: Pin; arrows: number; name: string }) {
  const dx = to.x - from.x, dy = to.y - from.y;
  return <g transform={"translate(" + from.x + " " + from.y + ") rotate(" + Math.atan2(dy, dx) * 180 / Math.PI + ")"}>
    <line data-rail={name} x2={Math.hypot(dx, dy)} stroke={arrows === 1 ? "#146b71" : arrows === 2 ? "#99471a" : "#566477"}
      strokeWidth="11" strokeLinecap="round" />
    {Array.from({ length: arrows }, (_, i) =>
      <polyline key={i} points="-3,-4 2,0 -3,4" fill="none" stroke="#fff" strokeWidth="2.2"
        transform={"translate(" + (Math.hypot(dx, dy) / 2 + 8 * i - 4 * (arrows - 1)) + " 0)"} />)}
  </g>;
}

function Drawing({ locks, setting }: { locks: Locks; setting: number }) {
  const m = jointedFrame(locks, setting);
  const xs = m.points.map(p => p.x);
  const mid = (Math.min(...xs) + Math.max(...xs)) / 2;
  const pins = m.points.map(p => ({ x: 180 + (p.x - mid) * 30, y: 215 - p.y * 30 }));
  const [A, B, C, D] = pins;
  const O = { x: (B.x + D.x) / 2, y: (B.y + D.y) / 2 };
  const classification = m.families.join(", ") || "genel dörtgen";
  const pairs = [m.bases ? "AB ∥ DC" : "", m.sides ? "AD ∥ BC" : ""].filter(Boolean).join(", ") || "Paralel çift yok";
  return <>
    <svg viewBox="0 0 360 250" role="img" aria-label={"ABCD çerçevesi. A açısı " + m.angle + " derece. " + pairs + ". " + classification + "."}>
      <rect width="360" height="250" rx="16" fill="#f7efdc" />
      <polygon points={pins.map(p => [p.x, p.y]).join(" ")} fill="#e7dfcb" />
      <g stroke="#4e596a" strokeWidth="1.8" strokeDasharray="6 4">
        <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} />
        <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} />
      </g>
      {m.perpendicular && angleMark(O, C, B)}
      {m.angle === 90 && angleMark(A, B, D)}
      <Beam from={A} to={B} arrows={m.bases ? 1 : 0} name="AB" />
      <Beam from={D} to={C} arrows={m.bases ? 1 : 0} name="DC" />
      <Beam from={A} to={D} arrows={m.sides ? 2 : 0} name="AD" />
      <Beam from={B} to={C} arrows={m.sides ? 2 : 0} name="BC" />
      {pins.map((p, i) => <g key={i}>
        <circle data-hinge={"ABCD"[i]} cx={p.x} cy={p.y} r="8" fill="#ffbe69" stroke={ink} strokeWidth="2" />
        <circle cx={p.x} cy={p.y} r="3" fill={ink} />
        <text x={p.x + (i === 0 || i === 3 ? -13 : 13)} y={p.y + (i < 2 ? 24 : -13)} textAnchor="middle"
          fontWeight="bold" fontSize="21" fill={ink}>{"ABCD"[i]}</text>
      </g>)}
    </svg>
    <div aria-live="polite">
      <p><strong>{pairs}</strong> · {classification}</p>
      <p>{m.reason}</p>
      <p>A = {m.angle}°. AB = 6, AD = {m.length}, BC {fmt(m.bc)}, DC {fmt(m.cd)} cm.</p>
      <p>AC {fmt(m.ac)}, BD {fmt(m.bd)} cm. Köşegenler {m.perpendicular ? "dik." : "dik değil."}</p>
      <p>Çevre {fmt(m.perimeter)} cm · Alan {fmt(m.area)} cm².</p>
    </div>
  </>;
}

const keys: [Lock, string][] = [["bases", "AB ∥ DC"], ["sides", "AD ∥ BC"], ["right", "A = 90°"], ["equal", "AD = AB"]];

function Frame({ mode, reference }: { mode: FrameMode; reference?: boolean }) {
  const { start, paper } = frameModes[mode];
  const [locks, set] = useState<Locks>(start);
  const [setting, tilt] = useState(60);
  return <figure className="jointed-frame" data-mode={reference ? "paper" : "explore"}>
    <figcaption>Tek oklar bir paralel çifti, çift oklar diğerini gösterir. Küçük kare dik açı demektir.</figcaption>
    {reference ? <div className="frame-pair">
      {paper.map((props, i) => <div key={i}><Drawing locks={props} setting={60} /></div>)}
    </div> : <>
      <div className="frame-locks" role="group" aria-label="Çerçeve kilitleri">
        {keys.map(([key, name]) => <button type="button" key={key} className="secondary" aria-pressed={locks[key]}
          onClick={() => set({ ...locks, [key]: !locks[key] })}>
          {name}<span aria-hidden="true">{locks[key] ? "Kilitli" : "Serbest"}</span>
        </button>)}
      </div>
      <label>A açısı · <strong>{locks.right ? 90 : setting}°</strong>
        <input type="range" aria-label="A açısı" min="60" max="120" step="5" disabled={locks.right}
          value={locks.right ? 90 : setting} aria-valuetext={(locks.right ? 90 : setting) + " derece"} onChange={e => tilt(e.target.valueAsNumber)} />
      </label>
      {locks.right && <p>Açıyı değiştirmek için A = 90° kilidini kaldır.</p>}
      <Drawing locks={locks} setting={setting} />
      <button type="button" className="secondary" onClick={() => { set(start); tilt(60); }}>Başa dön</button>
    </>}
  </figure>;
}

type Props = { reference?: boolean };
export const FrameFamilyFigure = (props: Props) => <Frame mode="family" {...props} />;
export const FrameKiteFigure = (props: Props) => <Frame mode="kite" {...props} />;
export const FrameSquareFigure = (props: Props) => <Frame mode="square" {...props} />;
