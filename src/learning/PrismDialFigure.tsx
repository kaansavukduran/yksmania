import { useState } from "react";
import { angleText, prismColors, prismVertices, traceDial, type Point, type PrismColor } from "./prismDial";
import "./prismDial.css";

type Selection = PrismColor | "both";
const colors: readonly PrismColor[] = ["red", "violet"];
const ink = { red: "#9d2737", violet: "#50258c" };
const origin: Point = { x: 0, y: 0 };
const screen = (p: Point) => `${110 + 86 * p.x},${110 - 86 * p.y}`;
const shift = (p: Point, axis: Point, step: number) => ({ x: p.x + step * axis.x, y: p.y + step * axis.y });

function normal(p: Point, axis: Point) {
  return `${screen(shift(p, axis, -.31))} ${screen(shift(p, axis, .44))}`;
}

function arrow(from: Point, to: Point) {
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  const dir = { x: (to.x - from.x) / length, y: (to.y - from.y) / length };
  const side = { x: -dir.y, y: dir.x };
  const tip = shift(from, dir, .76 * length);
  const back = shift(tip, dir, -.085);
  return [shift(back, side, .046), tip, shift(back, side, -.046)].map(screen).join(" ");
}

function result(color: PrismColor, turn: number) {
  const { exit } = traceDial(turn, color);
  return exit === null ? "Sağ yüzde tam yansıma." : `Sağ yüzden çıkış açısı ${angleText(exit)}.`;
}

function Observation({ turn, selection = "both" }: { turn: number; selection?: Selection }) {
  const visible = selection === "both" ? colors : [selection];
  const first = traceDial(turn, visible[0]);
  const description = visible.map(c => prismColors[c].name + ". " + result(c, turn)).join(" ");
  return <div className="prism-dial-observation">
    <svg role="img" viewBox="0 0 344 248" aria-label={`Tabla ${angleText(turn)}. Giriş solda, cam prizma ortada. ${description}`}>
      <rect x="1" y="1" width="342" height="246" rx="12" fill="#faf6e9" stroke="#6f7168" />
      <polygon points={prismVertices(turn).map(screen).join(" ")} fill="#c6e5e5" stroke="#34565e" strokeWidth="2.2" />
      <g fill="none" stroke="#545b55" strokeWidth="1.5" strokeDasharray="2 4">
        <polyline points={normal(origin, first.entryNormal)} />
        {visible.map(c => {
          const ray = traceDial(turn, c);
          return <polyline key={c} points={normal(ray.contact, ray.exitNormal)} />;
        })}
      </g>
      <path d="M25 110H110 M64 106L71 110L64 114" stroke="#303b38" fill="none" strokeWidth="2.5" />
      <rect x="9" y="104" width="17" height="12" rx="2" fill="#485552" />
      {visible.map(c => {
        const ray = traceDial(turn, c);
        return <g key={c} data-ray={c} fill="none" stroke={ink[c]}>
          <polyline points={[origin, ray.contact, ray.end].map(screen).join(" ")}
            strokeWidth={c === "red" ? 3.3 : 2.5} strokeDasharray={c === "violet" ? "6 3" : undefined} />
          <polyline points={arrow(ray.contact, ray.end)} strokeWidth="2.6" />
        </g>;
      })}
      <circle cx="110" cy="110" r="3.9" fill="#faf6e9" stroke="#253635" strokeWidth="2" />
    </svg>
    <p className="prism-dial-key">Halka girişteki dönme noktasıdır. Noktalı doğrular yüzey normallerini gösterir. Kırmızı iz düz, mor iz kesiklidir.</p>
    <div role="status" aria-atomic="true">
      <p><strong>İlk yüze geliş {angleText(first.incidence)}</strong></p>
      {visible.map(c => {
        const ray = traceDial(turn, c);
        return <p key={c}><strong>{prismColors[c].name}</strong> · Camda ilk kırılma {angleText(ray.internalEntry)}.
          {" "}Sağ yüze geliş {angleText(ray.internalExit)}, sınır {angleText(ray.critical)}. {result(c, turn)}</p>;
      })}
    </div>
  </div>;
}

export default function PrismDialFigure({ reference = false }: { reference?: boolean }) {
  const [turn, setTurn] = useState(-10);
  const [selection, setSelection] = useState<Selection>("both");
  if (reference) return <figure className="prism-dial">
    <figcaption>Çözümlü gözlem · Sağ yüzde iki konum</figcaption>
    <div className="prism-dial-pair">{[-10, 0].map(value =>
      <div key={value}><strong>Tabla {angleText(value)}</strong><Observation turn={value} /></div>,
    )}</div>
    <p>0° konumunda mor ışının camdaki geliş açısı kendi sınırını aşar. Mor iz tabanda sonlanacak kadar çizilmiştir. Kırmızı iz sağ yüzden havaya geçer.</p>
  </figure>;

  return <figure className="prism-dial">
    <figcaption>Optik deney tablası</figcaption>
    <label>Tablanın dönüş açısı <strong>{angleText(turn)}</strong>
      <input type="range" min={-20} max={5} step={1} value={turn} aria-label="Tablanın dönüş açısı"
        aria-valuetext={angleText(turn)} onChange={e => setTurn(Number(e.currentTarget.value))} />
    </label>
    <fieldset><legend>İzlenecek ışın</legend>
      {(["both", ...colors] as const).map(c =>
        <button key={c} type="button" aria-pressed={selection === c} onClick={() => setSelection(c)}>
          {c === "both" ? "İki renk" : prismColors[c].name}
        </button>,
      )}
    </fieldset>
    <Observation turn={turn} selection={selection} />
    <details><summary>Deney tablası açıları nasıl buluyor?</summary>
      <p>Hava indisi 1 alınır. Bu örnek cam için model indisleri kırmızıda 1,50 ve morda 1,54’tür. Tepe açısı 60°’dir. Tabla artı yönde dönerken sabit ışının ilk yüze geliş açısı küçülür.</p>
      <p>İlk yüzde Snell yasası sin(i) = n · sin(r₁) verir. Sağ yüzde camdaki geliş açısı r₂ = 60° − r₁ olur. n · sin(r₂) değeri 1’i aşmıyorsa çıkış açısı e için sin(e) = n · sin(r₂) kullanılır. Değer 1’i aşarsa tam yansıma olur. Çıkış açısı sağ yüzün dış normalinden ölçülür.</p>
    </details>
  </figure>;
}
