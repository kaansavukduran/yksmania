import { useState } from "react";
import { choices, numberText, readRule } from "./inputRule";
import "./inputRule.css";

export function RuleGraph({ row }: { row: ReturnType<typeof readRule> }) {
  const X = (x: number) => 170 + 65 * x;
  const Y = (y: number) => 182 - 28 * y;
  const ink = "#243249";
  const [first, , center, , last] = row.points;
  // The quadratic Bézier passes through the measured center at parameter 1/2.
  const mid = 2 * center.output - (first.output + last.output) / 2;
  return <svg viewBox="0 0 340 304" role="img" fill={ink} textAnchor="middle" fontSize="17"
    aria-label={row.rule + ". x = " + numberText(row.x) + " doğrusu grafiği " + row.pair + " noktasında keser."}>
    <rect width="340" height="304" fill="#faf7ef" rx="15"/>
    {row.points.map(({ input }) => <g key={input}>
      <line x1={X(input)} x2={X(input)} y1="32" y2="270" stroke={input ? "#bdc9cb" : ink} strokeWidth={input ? 1 : 2}/>
      <text x={X(input)} y="293">{numberText(input)}</text>
    </g>)}
    {Array.from({ length: 9 }, (_, i) => <g key={i}>
      <line x1="39" x2="314" y1={Y(i-3)} y2={Y(i-3)} stroke={i === 3 ? ink : "#bdc9cb"} strokeWidth={i === 3 ? 2 : 1}/>
      <text x="19" y={Y(i-3) + 6}>{numberText(i-3)}</text>
    </g>)}
    <text x="170" y="21">y</text>
    <text x="327" y="187">x</text>
    <line x1={X(row.x)} x2={X(row.x)} y1="32" y2="270" stroke="#a13a17" strokeWidth="2.5" strokeDasharray="5 4"/>
    <path fill="none" stroke="#095d75" strokeWidth="3.5"
      d={"M40 " + Y(first.output) + " Q170 " + Y(mid) + " 300 " + Y(last.output)}/>
    {row.points.map(({ input, output }) => <circle key={input} cx={X(input)} cy={Y(output)} r="4" fill="#095d75"/>)}
    <circle cx={X(row.x)} cy={Y(row.y)} r="8" fill="#ffbc73" stroke="#802f10" strokeWidth="3"/>
  </svg>;
}

function Match() {
  const [answer, set] = useState("");
  return <fieldset>
    <legend>h(x) = x² − 4 için hangi eşleme doğru?</legend>
    {["−2 → −8", "−2 → 0", "−2 → 4"].map(item => <button className="secondary" key={item}
      type="button" aria-pressed={answer === item} onClick={() => set(item)}>{item}</button>)}
    <div role="status">{answer && <p>{answer === "−2 → 0" ? "Doğru. (−2)² − 4 = 4 − 4 = 0."
      : answer === "−2 → −8" ? "−2’yi kendisiyle çarp. İki eksi çarpıldığında sonuç pozitiftir."
      : "4, kare alma adımının sonucu. Şimdi 4 çıkar."}</p>}</div>
  </fieldset>;
}

function InputRule({ reference, factor }: { reference?: boolean; factor: boolean }) {
  const [x, setX] = useState(-1);
  const [square, select] = useState(factor);
  const row = readRule(x, square);
  return <figure className="input-rule" data-mode={reference ? "solved" : "try"}>
    <figcaption>Girdi, kural ve çıktı</figcaption>
    {!reference && <>
      {choices.map((item,i) => <button type="button" className="secondary" key={item} aria-pressed={i === Number(square)}
        onClick={() => select(Boolean(i))}>{item}</button>)}
      <label>Girdi · {numberText(x)}
        <input type="range" min={-2} max={2} step={1} value={x} aria-label="Girdi"
          onChange={event => setX(event.currentTarget.valueAsNumber)}/>
      </label>
    </>}
    <div role="status" aria-atomic="true" className="rule-explanation">
      <strong>{row.rule}</strong>
      <p className="rule-chain"><b>{numberText(x)}</b> → <span>{row.calculation}</span> → <b>{numberText(row.y)}</b></p>
      <p>Nokta {row.pair}. {row.reason}</p>
    </div>
    <RuleGraph row={row}/>
    <p>Bir fonksiyonda her girdinin tek çıktısı vardır. Yine de iki farklı girdi aynı çıktıyı verebilir.</p>
    <table>
      <caption>Beş örnek girdi</caption>
      <thead><tr><th scope="col">x</th><th scope="col">{square ? "g(x)" : "f(x)"}</th></tr></thead>
      <tbody>{row.points.map(({ input, output }) => <tr key={input} aria-current={x === input}>
        <th scope="row">{numberText(input)}</th><td>{numberText(output)}</td>
      </tr>)}</tbody>
    </table>
    {reference ? <p>{factor ? "Girdi 1 olduğunda ilk çarpan sıfırlanır. İkinci kesişim (1, 0)."
      : "Girdi 0 olduğunda f(0) = 1. Grafikte düşey eksenle kesişim (0, 1)."}</p> : <Match/>}
  </figure>;
}

export function InputRuleFigure({ reference }: { reference?: boolean }) {
  return <InputRule reference={reference} factor={false}/>;
}

export function FactorRuleFigure({ reference }: { reference?: boolean }) {
  return <InputRule reference={reference} factor/>;
}
