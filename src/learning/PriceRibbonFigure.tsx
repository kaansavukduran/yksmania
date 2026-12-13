import { useState } from "react";
import { lira, priceRibbon, ribbonCases, type RibbonKind } from "./priceRibbon";
import "./priceRibbon.css";

function Receipt({ kind, first, second }: { kind: RibbonKind; first: number; second: number }) {
  const { labels, guide, ceiling } = ribbonCases[kind];
  const { prices, target, verdict, reason } = priceRibbon(kind, first, second);
  const span = (value: number) => 300 * value / ceiling;
  const alt = labels.map((label, i) => label + " " + lira(prices[i])).join(", ") + ". " + guide + " " + lira(target) + ".";
  return <>
    <svg role="img" aria-label={alt} viewBox="0 0 360 228">
      <path d="M10 4H350V211L340 221L330 211L320 221L310 211L300 221L290 211L280 221L270 211L260 221L250 211L240 221L230 211L220 221L210 211L200 221L190 211L180 221L170 211L160 221L150 211L140 221L130 211L120 221L110 211L100 221L90 211L80 221L70 211L60 221L50 211L40 221L30 211L20 221L10 211Z"
        stroke="#394456" fill="#ffefd3" strokeWidth="2" strokeLinejoin="round" />
      <rect x="5" y="2" width="350" height="11" rx="5" fill="#49556b" stroke="#77849a" />
      <path d="M22 8H338" fill="none" stroke="#aab8c9" strokeWidth="2" strokeLinecap="round" />
      {prices.map((price, i) => <g key={i} transform={"translate(30 " + (42 + 64 * i) + ")"}>
        {i === 1 && <path d="M-10 -24H286L311 -8L286 7H-10Z" stroke="#835239" strokeWidth="1.7" fill="#ffc089" />}
        <g fontSize="20" fontWeight="700" fill="#213049">
          <text>{labels[i]}</text>
          <text textAnchor="end" x={i === 1 ? 275 : 300}>{lira(price)}</text>
        </g>
        {i === 1 && <circle cx="292" cy="-8" r="4" fill="#ffefd3" stroke="#835239" strokeWidth="1.8" />}
        <rect y="11" width="300" height="16" fill="#e4d6bd" />
        <rect y="11" width={span(price)} height="16" data-amount={i} fill={i === 1 ? "#b74620" : "#247570"} />
        <path d="M0 11H300V27H0Z" fill="none" stroke="#333f53" />
        <path d="M0 8V30" transform={"translate(" + span(target) + " 0)"} stroke="#fdf3de" strokeWidth="5" />
        <path data-threshold="" d="M0 8V30" transform={"translate(" + span(target) + " 0)"} stroke="#17273f" strokeWidth="3" strokeDasharray="5 3" />
      </g>)}
    </svg>
    <div className="ribbon-readout" aria-live="polite">
      <p>Kesik çizgi · {guide} {lira(target)}</p>
      <ol>
        {[first, second].map((percent, i) => {
          const change = prices[i + 1] - prices[i];
          return <li key={i}>
            <strong>{lira(prices[i])}</strong> × %{percent} = {lira(Math.abs(change))}.{" "}
            {lira(prices[i])} {change < 0 ? "−" : "+"} {lira(Math.abs(change))} = {lira(prices[i + 1])}.
          </li>;
        })}
      </ol>
      <p><strong>{verdict}</strong> {reason}</p>
    </div>
  </>;
}

const paperSteps: Record<RibbonKind, number[]> = { restore: [20, 25], profit: [20, 21], yield: [15, 20] };

function Ribbon({ kind, reference }: { kind: RibbonKind; reference?: boolean }) {
  const spec = ribbonCases[kind];
  const [first, select] = useState(spec.firstRates[0]);
  const [second, adjust] = useState(spec.initial);
  if (reference) return <figure className="price-ribbon" data-mode="paper">
    <figcaption>{spec.question}</figcaption>
    <p>{spec.firstName} · %{spec.firstRates[0]}</p>
    <div className="ribbon-pair">
      {paperSteps[kind].map(rate => <div key={rate}>
        <strong>{spec.secondName} · %{rate}</strong>
        <Receipt kind={kind} first={spec.firstRates[0]} second={rate} />
      </div>)}
    </div>
  </figure>;
  return <figure className="price-ribbon" data-mode="explore">
    <figcaption>{spec.question}</figcaption>
    <fieldset>
      <legend>{spec.firstName}</legend>
      {spec.firstRates.map(rate => <button key={rate} type="button" className="secondary"
        aria-pressed={first === rate} onClick={() => select(rate)}>%{rate}</button>)}
    </fieldset>
    <label>{spec.secondName} · <strong>%{second}</strong>
      <input type="range" aria-label={spec.secondName} aria-valuetext={"%" + second}
        min="0" max={spec.limit} step="1" value={second} onChange={e => adjust(e.target.valueAsNumber)} />
    </label>
    <div className="ribbon-actions">
      <button type="button" className="secondary" disabled={second === 0} onClick={() => adjust(second - 1)}>1 puan azalt</button>
      <button type="button" className="secondary" disabled={second === spec.limit} onClick={() => adjust(second + 1)}>1 puan artır</button>
      <button type="button" className="secondary" onClick={() => { select(spec.firstRates[0]); adjust(spec.initial); }}>Başa dön</button>
    </div>
    <p>Ortadaki turuncu etiket ikinci işlemin tabanıdır. Çubukların uzunluğu tutarı gösterir.</p>
    <Receipt kind={kind} first={first} second={second} />
  </figure>;
}

type Props = { reference?: boolean };
export const RollbackFigure = ({ reference }: Props) => <Ribbon kind="restore" reference={reference} />;
export const SaleFloorFigure = ({ reference }: Props) => <Ribbon kind="profit" reference={reference} />;
export const YieldBaseFigure = ({ reference }: Props) => <Ribbon kind="yield" reference={reference} />;
