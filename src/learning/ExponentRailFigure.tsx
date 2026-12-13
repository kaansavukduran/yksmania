import { useState } from "react";
import { exponentFrame, railPowers, railTasks, raised, type RailHold } from "./exponentRail";
import "./exponentRail.css";

type Frame = ReturnType<typeof exponentFrame>;
const x = (column: number) => 28 + 36 * column + (column >= 4 ? 16 : 0);

function Rail({ row, label, fill }: { row: Frame["top"]; label: string; fill: string }) {
  return <>
    <text x="10" y="22" fontSize="21" fontWeight="650" fill="currentColor">{label}</text>
    <rect x="4" y="29" width="352" height="58" rx="9" fill="#242e43" stroke="#9aa7b6" />
    {[...row.digits].map((digit, i) => {
      const active = digit !== "0";
      return <g key={i} transform={"translate(" + x(i) + " 58)"}>
        <rect x="-16" y="-22" width="32" height="44" rx="4" fill="#354259" />
        {!active && <text y="9" textAnchor="middle" fontSize="26" fill="#c8d3dc">0</text>}
      </g>;
    })}
    <path d="M158 65Q162 74 154 79" stroke="#fff1d8" strokeWidth="5" strokeLinecap="round" fill="none" />
    {[0, 1].map(offset => {
      const column = row.first + offset;
      return <g key={offset} className="rail-type" data-column={column}
        style={{ transform: "translate(" + x(column) + "px,58px)" }}>
        <rect x="-16" y="-22" width="32" height="44" rx="4" fill={fill} />
        <g stroke="#405260" strokeWidth="1.5">
          <line x1="-11" x2="11" y1="-18" y2="-18" />
          <line x1="-11" x2="11" y1="18" y2="18" />
        </g>
        <text y="9" textAnchor="middle" fontWeight="700" fontSize="26" fill="#13263b">{row.digits[column]}</text>
      </g>;
    })}
  </>;
}

function Reading({ frame }: { frame: Frame }) {
  return <>
    <svg role="img" aria-label={"Katsayı " + frame.top.decimal + ", 10’un üssü " + frame.exponent + ", sayı " + frame.bottom.decimal + "."}
      viewBox="0 0 360 191">
      <Rail row={frame.top} label="Katsayı" fill="#ffba81" />
      <g transform="translate(0 100)"><Rail row={frame.bottom} label="Sayı" fill="#a6e2d8" /></g>
    </svg>
    <div className="rail-reading" aria-live="polite">
      <p className="rail-equation"><strong>{frame.equation}</strong></p>
      <p>Üs farkı · {frame.difference}<br />Ölçek çarpanı · 10{raised(frame.step)} = {frame.factorText}</p>
      <p>{frame.explanation}</p>
      <p>{frame.standard
        ? "Katsayı en az 1 ve 10’dan küçük. Yazım standart."
        : "Değer doğru ama katsayı " + (frame.top.first < 3 ? "10’dan küçük olmalı." : "en az 1 olmalı.") +
          " Standart yazım " + frame.normalized + "."}</p>
    </div>
  </>;
}

const modes = [["coefficient", "Katsayı"], ["value", "Sayı"]] as const;
const answers = [
  ["0,064", "0,064 × 10⁻² = 0,00064. Katsayıyı da üssü de küçülttüğün için sayı iki kez yüze bölündü."],
  ["6,4", "Bu katsayıyla 6,4 × 10⁻² elde edersin. Sayı başlangıç değerinin yüzde birine düşer."],
  ["640", "640 × 10⁻² = 6,4. Üs iki azalırken katsayıyı 100 ile çarptın. Standart yazım 6,4 × 10⁰."],
] as const;

export default function ExponentRailFigure({ reference = false }: { reference?: boolean }) {
  const [hold, setHold] = useState<RailHold>("coefficient");
  const [exponent, setExponent] = useState<number>(railTasks[0].start);
  const [trial, setTrial] = useState<typeof answers[number]>();
  if (reference) return <figure className="exponent-rail">
    <figcaption>3,2 × 10⁻¹ = 0,32 ile başla. Üssü 1 yapınca ne değişir?</figcaption>
    <div className="rail-comparison">
      {modes.map(([mode, label]) => <div key={mode}>
        <strong>{label} sabit</strong>
        <Reading frame={exponentFrame(railTasks[0], 1, mode)} />
      </div>)}
    </div>
    <p>Üs farkı iki olduğu için ölçek 100 katına çıkar. Değeri korumak için 3,2’yi 100’e böl. Böylece 0,032 × 10¹ = 0,32 olur.</p>
  </figure>;
  const frame = exponentFrame(railTasks[0], exponent, hold);
  return <figure className="exponent-rail">
    <figcaption>Başlangıç · {frame.start}</figcaption>
    <p>Virgüller sabit. Her satırda iki rakamın yerini izle. Boş basamakları sıfırla doldurduk.</p>
    <fieldset>
      <legend>Hangisi sabit kalsın?</legend>
      {modes.map(([key, label]) => <button key={key} type="button" className="secondary"
        aria-pressed={hold === key} onClick={() => setHold(key)}>{label}</button>)}
    </fieldset>
    <label>10’un yeni üssü · <strong>{exponent}</strong>
      <input type="range" min={railPowers[0]} max={railPowers.at(-1)} step="1" value={exponent}
        aria-label="10’un yeni üssü" onChange={event => setExponent(event.target.valueAsNumber)} />
    </label>
    <div className="rail-actions">
      <button type="button" className="secondary" onClick={() => setExponent(exponent - 1)} disabled={exponent === railPowers[0]}>Üssü azalt</button>
      <button type="button" className="secondary" onClick={() => setExponent(exponent + 1)} disabled={exponent === railPowers.at(-1)}>Üssü artır</button>
      <button type="button" className="secondary" onClick={() => { setExponent(railTasks[0].start); setHold("coefficient"); }}>Başlangıca dön</button>
    </div>
    <Reading frame={frame} />
    <fieldset>
      <legend>6,4 × 10⁰ değerini koruyarak üssü −2 yapmak için hangi katsayı gerekir?</legend>
      {answers.map(answer => <button key={answer[0]} type="button" className="secondary"
        aria-pressed={trial === answer} onClick={() => setTrial(answer)}>{answer[0]}</button>)}
    </fieldset>
    <p role="status">{trial?.[1]}</p>
    {trial === answers[2] && <Reading frame={exponentFrame(railTasks[1], -2, "value")} />}
  </figure>;
}
