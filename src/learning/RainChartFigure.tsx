import { useState } from "react";
import { rainReading, rainStart } from "./rainChart";
import "./rainChart.css";

export function RainGraph({ bars, day }: Pick<ReturnType<typeof rainReading>, "bars" | "day">) {
  const ink = "#16364a";
  const y = (litres: number) => 232 - litres * 5;
  const x = (d: number) => 42 + 31 * d;
  const level = y(bars[day / 2 - 1]);
  const alt = bars.map((amount, i) => (2 * i + 2) + ". gün " + amount / 5 + " aralık").join(", ");
  return <svg viewBox="0 0 342 296" role="img" fontSize="18" fontWeight="700" fill={ink}
    aria-label={"Yağmur suyu. Düşeyde 10 litrede iki aralık. " + alt + ". İşaret " + day + ". günde."}>
    <rect width="342" height="296" rx="14" fill="#faf6ef"/>
    <text x="47" y="21">Su (L)</text>
    {Array.from({ length: 9 }, (_, i) => <g key={i}>
      <line x1="42" y1={y(i*5)} x2="321" y2={y(i*5)} stroke={i ? "#869ba0" : ink}
        strokeDasharray={i % 2 ? "3 4" : undefined} strokeWidth={i ? 1 : 2}/>
      {i % 2 === 0 && <text x="33" y={y(i*5) + 6} textAnchor="end">{i*5}</text>}
    </g>)}
    <line x1="42" y1="32" x2="42" y2="232" stroke={ink} strokeWidth="2"/>
    {bars.map((value,i) => {
      const center = x(2 * i + 2);
      const selected = (i + 1) * 2 === day;
      return <g key={i} data-day={(i+1)*2}>
        <rect x={center-18} y={y(value)} width="36" height={value*5} fill={selected ? "#fac07d" : "#89cbd0"} stroke={ink} strokeWidth="2"/>
        <text x={center} y="257" textAnchor="middle">{(i+1)*2}</text>
      </g>;
    })}
    <text x="178" y="281" textAnchor="middle">Gün</text>
    <line x1="42" y1={level} x2={x(day)} y2={level}
      stroke="#982f15" strokeWidth="2.5" strokeDasharray="6 4"/>
    <circle cx={x(day)} cy={level} r="6" stroke="#982f15" strokeWidth="4" fill="white"/>
  </svg>;
}

function Transfer() {
  const [answer, choose] = useState("");
  return <fieldset>
    <legend>Başka bir bahçede 2. gün 20 L, 4. gün 40 L su kullanılmış. Başka ölçüm yok. 3. gün kaç litre kullanılmış?</legend>
    {["0 L", "30 L", "Bilinmiyor"].map(item => <button type="button" className="secondary" key={item}
      aria-pressed={answer === item} onClick={() => choose(item)}>{item}</button>)}
    <div role="status">{answer && <p>{answer === "0 L" ? "Eksik bir ölçüm, sıfır litre kullandığımız anlamına gelmez."
      : answer === "30 L" ? "Bu, 2. ve 4. günün ortalaması. Arada su kullanımının düzenli değiştiğini bilmiyoruz."
      : "Doğru. 3. gün için ölçüm kaydı yok."}</p>}</div>
  </fieldset>;
}

export default function RainChartFigure({ reference }: { reference?: boolean }) {
  const [values, set] = useState(rainStart);
  const [checked, check] = useState(false);
  const { read, index, steps } = reference ? { ...rainStart, steps: 5 } : values;
  const row = rainReading({ read, index, steps });
  const change = (input: Partial<typeof values>) => { set({ ...values, ...input }); check(false); };
  return <figure className="rain-chart" data-mode={reference ? "solved" : "try"}>
    <figcaption>Bahçede kullanılan yağmur suyu</figcaption>
    {!reference && <div>
      {["Tablodan grafiğe", "Grafikten tabloya"].map((label, i) => <button key={label} type="button"
        className="secondary" aria-pressed={read === Boolean(i)} onClick={() => change({ read: Boolean(i), steps: 0 })}>{label}</button>)}
      <p>{read ? "Halkalı sütunun yüksekliğini oku. Tahminini tabloya yazmak için kaydırıcıyı kullan."
        : "Bir gün seç. Halkayı o günün su miktarına getir."}</p>
    </div>}
    <table>
      <caption>{read ? "Seçilen satırda tahminin var" : "Ölçüm defteri"}</caption>
      <thead><tr><th scope="col">Gün</th><th scope="col">Su (L)</th></tr></thead>
      <tbody>{row.cells.map((amount, i) => <tr key={i}>
        <th scope="row">{reference ? (i+1)*2 :
          <button className="secondary" type="button" aria-pressed={index === i}
            onClick={() => change({ index: i, steps: 0 })}>{(i+1)*2}. gün</button>}</th>
        <td>{amount}{read && index === i ? " (tahmin)" : ""}</td>
      </tr>)}</tbody>
    </table>
    <RainGraph bars={row.bars} day={row.day}/>
    {!reference && <label>Düşey aralık sayısı · {steps}
      <input type="range" min={0} max={8} step={1} value={steps} aria-label="Düşey aralık sayısı"
        onChange={event => change({ steps: event.currentTarget.valueAsNumber })}/>
    </label>}
    <div role="status" className="rain-reading" aria-atomic="true">
      <p>{row.day}. gün · {steps} × 5 = {row.guess} L</p>
      {checked && <p>{row.feedback}</p>}
    </div>
    {reference ? <p>6. gün 25 L kullandık. 4. gün 35 L kullanmıştık. İki sütun arasında 10 L fark var.</p> : <>
      <button type="button" className="secondary" onClick={() => check(true)}>Tahminimi kontrol et</button>
      <Transfer/>
    </>}
  </figure>;
}
