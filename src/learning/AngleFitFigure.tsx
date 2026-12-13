import { useState } from "react";
import { firstFit, fitAngles, sector } from "./angleFit";
import "./angleFit.css";

export function CornerDrawing({ row }: { row: ReturnType<typeof fitAngles> }) {
  const { A, B, C, angles, a, b, c, left, right, proof } = row;
  const blue = "#81c4ef", rose = "#f0a2bb", ink = "#203347";
  const bPath = sector(-angles.B, angles.B);
  const cPath = sector(-180, angles.C);
  const place = (p: typeof A, turn: boolean) =>
    "translate(" + p.x + "px," + p.y + "px) rotate(" + (turn ? 180 : 0) + "deg)";
  return <svg viewBox="0 0 340 260" role="img" fill={ink} fontWeight="700" fontSize="19" textAnchor="middle"
    aria-label={"A’dan BC’ye paralel doğru. B " + b + "°, A " + a + "°, C " + c + "°. " + proof}>
    <rect width="340" height="260" rx="12" fill="#fbf7ee"/>
    <polygon points={[A,B,C].map(p => p.x + "," + p.y).join(" ")} fill="#fffefa" stroke={ink} strokeWidth="2.5"/>
    <line x1="12" x2="328" y1={A.y} y2={A.y} stroke={ink} strokeDasharray="7 4" strokeWidth="2.5"/>
    <path d={sector(angles.C, angles.A)} fill="#ffca69" stroke={ink} strokeWidth="2"
      transform={"translate(" + A.x + " " + A.y + ")"}/>
    {([["B",B,left,bPath,blue], ["C",C,right,cPath,rose]] as const).map(([name,p,moved,d,fill]) =>
      <g key={name} stroke={ink} fill={fill} strokeWidth="2">
        <path d={d} transform={"translate(" + p.x + " " + p.y + ")"}/>
        <path d={d} className="angle-copy" data-corner={name} data-placed={moved}
          style={{ transform: place(moved ? A : p, moved) }}/>
      </g>)}
    <text x={A.x} y={A.y-13}>A</text>
    <text x={B.x} y="247">B</text>
    <text x={C.x} y="247">C</text>
  </svg>;
}

function Transfer() {
  const [answer, choose] = useState(0);
  return <fieldset>
    <legend>Başka bir üçgende B = 42°, C = 63°. A kaç derece?</legend>
    {[21, 75, 105].map(n => <button className="secondary" key={n} type="button"
      aria-pressed={answer === n} onClick={() => choose(n)}>{n}°</button>)}
    <div role="status">{answer > 0 && <p>{answer === 75 ? "Doğru. İki yandaki açılar 105° tutar. Ortada 180° − 105° = 75° kalır."
      : answer === 21 ? "İki açının farkını buldun. Önce ikisinin kapladığı açıyı topla."
      : "Bu iki yandaki açıların toplamı. Doğru açıdan çıkarınca ortada ne kalır?"}</p>}</div>
  </fieldset>;
}

export default function AngleFitFigure({ reference }: { reference?: boolean }) {
  const [values, set] = useState(firstFit);
  const row = fitAngles(reference ? { ...firstFit, left: true, right: true } : values);
  const { a, b, c, left, right } = row;
  return <figure className="angle-fit" data-mode={reference ? "solved" : "try"}>
    <figcaption>Üç açıyı A köşesinde birleştir</figcaption>
    {!reference && (["b", "c"] as const).map(key => <label key={key}>{key.toUpperCase()} açısı · {values[key]}°
      <input type="range" min={25} max={75} step={5} value={values[key]} aria-label={key.toUpperCase() + " açısı"}
        aria-valuetext={values[key] + " derece"} onChange={event => set({ ...values, [key]: event.currentTarget.valueAsNumber })}/>
    </label>)}
    <CornerDrawing row={row}/>
    {!reference && <>
      <button type="button" className="secondary" aria-pressed={left} onClick={() => set({ ...values, left: !left })}>
        {left ? "B’yi geri al" : "B’yi sola taşı"}</button>
      <button type="button" className="secondary" aria-pressed={right} onClick={() => set({ ...values, right: !right })}>
        {right ? "C’yi geri al" : "C’yi sağa taşı"}</button>
      <button type="button" className="secondary" onClick={() => set(firstFit)}>İlk üçgene dön</button>
    </>}
    <div className="angle-reading" role="status" aria-atomic="true">
      <p>B = {b}° · A = {a}° · C = {c}°</p>
      <p><strong>{[...(left ? [b] : []), a, ...(right ? [c] : [])].join("° + ")}°</strong>
        {(left || right) && " = " + row.placed + "°"} · Kalan {row.gap}°</p>
      <p>{row.proof}</p>
    </div>
    {!reference && <Transfer/>}
  </figure>;
}
