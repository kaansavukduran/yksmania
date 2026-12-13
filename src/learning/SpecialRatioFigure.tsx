import { useId, useState } from "react";
import { ratioSizes, specialAngles, specialRatio, type SpecialAngle, type TriangleReading } from "./specialRatio";
import "./specialRatio.css";

export function RatioSquare({ row }: { row: TriangleReading }) {
  const paper = useId();
  const ink = "#18364c";
  const { angle, adjacent, opposite, hypotenuse } = row;
  // The pin and the centimetre grid stay fixed for every measurement.
  const x = 68, y = 245, unit = 30;
  const dx = unit * adjacent.length, dy = unit * opposite.length;
  const end = x + dx, top = y - dy;
  const cos = adjacent.length / hypotenuse.length, sin = opposite.length / hypotenuse.length;
  const alt = "Sol alt açı " + angle + "°, üst açı " + (90 - angle) + "°, sağ altta dik açı. Yatay kenar " +
    adjacent.label + " cm, karşı kenar " + opposite.label + " cm, hipotenüs " + hypotenuse.label + " cm.";
  return <svg viewBox="0 0 354 286" role="img" aria-label={alt} fill={ink} fontSize="19" fontWeight="700" textAnchor="middle">
    <defs>
      <pattern id={paper} width={unit} height={unit} x={x} y={y} patternUnits="userSpaceOnUse">
        <circle cx="0" cy="0" r="1.4" fill="#8b9892"/>
        <circle cx={unit} cy="0" r="1.4" fill="#8b9892"/>
        <circle cx="0" cy={unit} r="1.4" fill="#8b9892"/>
        <circle cx={unit} cy={unit} r="1.4" fill="#8b9892"/>
      </pattern>
    </defs>
    <rect x="1" y="1" width="352" height="284" rx="12" fill="#f8f1df" stroke="#907958" strokeWidth="2"/>
    <rect x="6" y="6" width="342" height="274" fill={"url(#" + paper + ")"}/>
    <polygon points={x + "," + y + " " + end + "," + y + " " + end + "," + top} fill="#8ad1c4" fillOpacity=".65"/>
    <path d={`M${x} ${y}h21A21 21 0 0 0 ${x+21*cos} ${y-21*sin}Z`} fill="#ffac5c" stroke="#84391e" strokeWidth="2"/>
    <path d={`M${end} ${top}v17A17 17 0 0 1 ${end-17*cos} ${top+17*sin}Z`} fill="#fff4cb" stroke={ink} strokeWidth="1.5"/>
    <path d={`M${end-13} ${y}v-13h13`} stroke={ink} strokeWidth="2" fill="none"/>
    <g strokeLinecap="round">
      <line data-side="adjacent" x1={x} y1={y} x2={end} y2={y} stroke={ink} strokeWidth="3"/>
      <line data-side="opposite" x1={end} y1={y} x2={end} y2={top} stroke="#9b3f1b" strokeWidth="5"/>
      <line data-side="hypotenuse" x1={x} y1={y} x2={end} y2={top} stroke="#006963" strokeWidth="4"/>
      {angle === 45 && <g stroke={ink} strokeWidth="2.5">
        <line x1={x+dx/2} y1={y-6} x2={x+dx/2} y2={y+6}/>
        <line x1={end-6} y1={y-dy/2} x2={end+6} y2={y-dy/2}/>
      </g>}
    </g>
    <circle cx={x} cy={y} r="6" fill="#e89b45" stroke={ink} strokeWidth="2"/>
    <line x1={x-3} y1={y} x2={x+3} y2={y} stroke={ink} strokeWidth="2"/>
    <text x={x-13} y={y+6} textAnchor="end" fill="#873410">{angle}°</text>
    <text x={end} y={top-13}>{90-angle}°</text>
    <text x={x+dx/2} y={y+28}>{adjacent.label}</text>
    <text x={end+14} y={y-dy/2+6} textAnchor="start" fill="#873410">{opposite.label}</text>
    <text x={x+dx/2-29*sin} y={y-dy/2-29*cos+6} fill="#00524e">{hypotenuse.label}</text>
  </svg>;
}

function RatioPanel({ row }: { row: TriangleReading }) {
  return <>
    <RatioSquare row={row}/>
    <div role="status" aria-atomic="true">
      <p><strong>sin {row.angle}° = {row.calculation} = {row.ratio}</strong></p>
      <p>{row.reason}</p>
    </div>
    <table>
      <caption>{row.angle}° için üç boy gönye</caption>
      <thead><tr><th scope="col">{row.angle === 45 ? "Eş dik kenar" : "Kısa dik kenar"} (cm)</th><th scope="col">Karşı kenar (cm)</th>
        <th scope="col">Hipotenüs (cm)</th><th scope="col">Sinüs</th></tr></thead>
      <tbody>{ratioSizes.map(k => {
        const item = specialRatio(row.angle, k);
        return <tr key={k} aria-current={row.k === k}><th scope="row">{k}</th>
          <td>{item.opposite.label}</td><td>{item.hypotenuse.label}</td><td>{item.ratio}</td></tr>;
      })}</tbody>
    </table>
  </>;
}

function Transfer() {
  const [answer, set] = useState("");
  return <fieldset>
    <legend>Hipotenüs 18 cm ise 60° karşısındaki kenar kaç cm?</legend>
    {["9", "9√2", "9√3"].map(choice => <button type="button" key={choice} className="secondary" aria-pressed={answer === choice}
      onClick={() => set(choice)}>{choice}</button>)}
    <div role="status">{answer && <p>{answer === "9" ? "9 cm, 30° karşısındaki kısa kenar. Uzun dik kenarı bulmak için √3 ile çarp."
      : answer === "9√2" ? "√2/2 oranı 45° için geçerli. 60° için sinüs oranını hipotenüsle çarp."
      : "Doğru. Karşı kenar = 18 × (√3/2) = 9√3 cm."}</p>}</div>
  </fieldset>;
}

export default function SpecialRatioFigure({ reference }: { reference?: boolean }) {
  const [angle, choose] = useState<SpecialAngle>(30);
  const [size, resize] = useState(2);
  return <figure className="special-ratio" data-mode={reference ? "paper" : "explore"}>
    <figcaption>Gönyeyi büyüt, sinüsü karşılaştır</figcaption>
    <p>Yatay ve düşey yönde iki komşu nokta arası 1 cm. Sol alttaki açıya göre dikey kenar karşı kenardır. Eğik kenar hipotenüstür.</p>
    {reference ? <>
      <RatioPanel row={specialRatio(60, 4)}/>
      <p>Aynı gönyede üstteki 30° için karşı kenar artık yataydır. sin 30° = 4 ÷ 8 = 1/2.</p>
      <p>45° gönyede iki dik kenar da 4 cm olursa hipotenüs 4√2 cm olur. sin 45° = 4 ÷ (4√2) = √2/2.</p>
    </> : <>
      <fieldset><legend>Sol alt açı</legend>
        {specialAngles.map(n => <button key={n} type="button" className="secondary" aria-pressed={angle === n}
          onClick={() => choose(n)}>{n}°</button>)}
      </fieldset>
      <fieldset><legend>{angle === 45 ? "Eş dik kenarların uzunluğu" : "Kısa dik kenar"}</legend>
        {ratioSizes.map(n => <button key={n} type="button" className="secondary" aria-pressed={size === n}
          onClick={() => resize(n)}>{n} cm</button>)}
      </fieldset>
      <RatioPanel row={specialRatio(angle, size)}/>
      <Transfer/>
    </>}
  </figure>;
}
