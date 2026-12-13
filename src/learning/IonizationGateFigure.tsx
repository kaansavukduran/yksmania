import { useState } from "react";
import {
  admits,
  atomThresholds,
  ev,
  gateExplanation,
  gatePair,
  ionizationGateTitle,
  pairTrial,
  walks,
} from "./ionizationGate";
import type { AtomSymbol, Walk } from "./ionizationGate";
import "./ionizationGate.css";

function Chamber({
  symbol,
  open,
  offset,
}: {
  symbol: AtomSymbol;
  open: boolean;
  offset: number;
}) {
  return (
    <g transform={`translate(0,${offset})`}>
      <path d="M19 20 30 12H301L291 20Z" fill="#cbd5d1" />
      <path d="M291 20 301 12v55l-10 8Z" fill="#829996" />
      <rect
        x="19"
        y="20"
        width="272"
        height="55"
        rx="5"
        fill="#b8c7c4"
        stroke="#495e60"
      />
      <rect x="29" y="30" width="55" height="33" rx="4" fill="#e7ece1" />
      <text
        x="57"
        y="53"
        textAnchor="middle"
        fontSize="19"
        fontWeight="700"
        fill="#223b3e"
      >
        {symbol}
      </text>
      <rect x="94" y="29" width="17" height="37" rx="4" fill="#496563" />
      {[100, 105].map((x) => (
        <path key={x} d={`M${x} 32v31`} stroke="#a4bab4" />
      ))}
      <rect
        x="113"
        y="27"
        width="143"
        height="40"
        rx="17"
        fill="#eaf1e6"
        stroke="#596f6f"
        strokeWidth="2"
      />
      <path
        d="M124 37q42-7 116-2"
        stroke="#fffefa"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M110 49q4-9 8 0t8 0t8 0t8 0l8 0"
        fill="none"
        stroke="#935620"
        strokeWidth="2.4"
      />
      <circle
        cx="170"
        cy="49"
        r="12"
        fill="#679197"
        stroke="#2c565d"
        strokeWidth="2"
      />
      <ellipse cx="167" cy="45" rx="4.5" ry="2" fill="#a1c1c1" />
      {open && (
        <path
          d="M183 49h32"
          stroke="#99522f"
          strokeWidth="1.6"
          strokeDasharray="3 4"
        />
      )}
      <circle
        cx={open ? 225 : 181}
        cy={open ? 49 : 42}
        r="5"
        fill="#a13e28"
        stroke="#fff6e8"
        strokeWidth="1.8"
      />
      <rect x="257" y="33" width="11" height="28" rx="2" fill="#536969" />
      <rect x="257" y="35" width="3" height="24" fill="#a9b8ac" />
      {[
        [24, 24],
        [284, 24],
        [24, 70],
        [284, 70],
      ].map(([x, y]) => (
        <g key={x + "." + y}>
          <circle cx={x} cy={y} r="2" fill="#5b7372" />
          <path
            d={`M${x - 1} ${y + 1}l2-2`}
            stroke="#c0cbc7"
            strokeWidth=".8"
          />
        </g>
      ))}
      <path d="M39 75v4h13v-4 M255 75v4h13v-4" fill="#617373" />
    </g>
  );
}
export function GateBench({
  pair,
  energy,
}: {
  pair: readonly [AtomSymbol, AtomSymbol];
  energy: number;
}) {
  const readout = (s: AtomSymbol) =>
    s +
    " için eşik " +
    ev(atomThresholds[s].mev) +
    " eV, " +
    (admits(s, energy) ? "enerji yeterli" : "enerji yetersiz");
  return (
    <svg
      viewBox="0 0 320 213"
      role="img"
      aria-label={
        ev(energy) + " eV enerjide. " + pair.map(readout).join(". ") + "."
      }
    >
      <rect width="320" height="213" rx="10" fill="#f1f0e4" />
      {pair.map((symbol, i) => (
        <Chamber
          key={symbol}
          symbol={symbol}
          open={admits(symbol, energy)}
          offset={4 + i * 75}
        />
      ))}
      <path d="M28 169h264v13H28z" fill="#849e98" />
      <path d="M34 171h252" stroke="#384e50" strokeWidth="2" />
      {Array.from({ length: 33 }, (_, i) => (
        <line
          key={i}
          x1={36 + i * 7.75}
          x2={36 + i * 7.75}
          y1="172"
          y2={i % 4 === 0 ? 181 : 176}
          stroke="#374d4e"
        />
      ))}
      <path
        d="M-4 0h8l-4 6Z"
        transform={`translate(${36 + (248 * energy) / 16000} 164)`}
        fill="#a13e28"
      />
      <g fill="#233c3c" fontSize="13" fontWeight="700" textAnchor="middle">
        <text x="36" y="202">
          0
        </text>
        <text x="160" y="202">
          8 eV
        </text>
        <text x="284" y="202">
          16
        </text>
      </g>
    </svg>
  );
}
function EnergyTable({
  pair,
  energy,
}: {
  pair: readonly [AtomSymbol, AtomSymbol];
  energy: number;
}) {
  return (
    <table>
      <caption>Bir foton {ev(energy)} eV taşıdığında</caption>
      <thead>
        <tr>
          <th scope="col">Gaz atomu</th>
          <th scope="col">İlk eşik (eV)</th>
          <th scope="col">Elektron ayrılması</th>
        </tr>
      </thead>
      <tbody>
        {pair.map((s) => (
          <tr key={s}>
            <th scope="row">
              {atomThresholds[s].name} ({s})
            </th>
            <td>{ev(atomThresholds[s].mev)}</td>
            <td>{admits(s, energy) ? "Mümkün" : "Enerji yetersiz"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export function IonizationGateFigure({ reference }: { reference?: boolean }) {
  const [walk, setWalk] = useState<Walk>("period"),
    [index, setIndex] = useState(0),
    [energy, setEnergy] = useState(6000),
    [guess, setGuess] = useState<number>();
  const pair = reference ? gatePair("period", 4) : gatePair(walk, index);
  const selected = reference ? 10420 : energy;
  const feedback = [
    "Yeniden karşılaştır. 7 eV, Mg’nin 7,646 eV eşiğinin altında kalır.",
    "Doğru. Al için eşik 5,986 eV. Aynı foton Mg’nin 7,646 eV eşiğine ulaşmaz.",
    "7 eV, Al için yeterlidir. Mg için gereken enerji daha yüksektir.",
  ];
  return (
    <figure
      className="ionization-gate"
      data-mode={reference ? "solved" : "try"}
    >
      <figcaption>
        {ionizationGateTitle}
        {reference ? " · çözümlü kayıt" : ""}
      </figcaption>
      {reference ? (
        <p>
          Fosfor ve kükürt komşudur. İki bölmeye de 10,42 eV’lik foton
          gönderildiğinde hangi atomun ilk iyonlaşma eşiği aşılır?
        </p>
      ) : (
        <>
          <fieldset>
            <legend>Cetvelde izle</legend>
            {(["period", "group"] as const).map((k) => (
              <button
                key={k}
                type="button"
                className="secondary"
                aria-pressed={walk === k}
                onClick={() => {
                  setWalk(k);
                  setIndex(0);
                }}
              >
                {k === "period" ? "3. periyotta sağa" : "2. grupta aşağı"}
              </button>
            ))}
          </fieldset>
          <label>
            Komşu atomlar
            <select
              value={index}
              onChange={(e) => setIndex(Number(e.target.value))}
            >
              {walks[walk].slice(0, -1).map((s, i) => (
                <option key={s} value={i}>
                  {s} → {walks[walk][i + 1]}
                </option>
              ))}
            </select>
          </label>
          <label>
            Foton başına enerji · {ev(selected)} eV
            <input
              type="range"
              min="0.01"
              max="16"
              step=".01"
              value={selected / 1000}
              aria-valuetext={ev(selected) + " eV"}
              onChange={(e) =>
                setEnergy(Math.round(Number(e.target.value) * 1000))
              }
            />
          </label>
          <button
            type="button"
            className="secondary"
            onClick={() => setEnergy(pairTrial(walk, index))}
          >
            İki eşiğin arasına ayarla
          </button>
        </>
      )}
      <GateBench pair={pair} energy={selected} />
      <EnergyTable pair={pair} energy={selected} />
      <p>
        Küçük noktanın atomdan ayrı çizilmesi, tek bir fotonla elektron
        ayrılmasının enerji bakımından mümkün olduğunu gösterir.
      </p>
      <p>{gateExplanation(reference ? "period" : walk, pair[0])}</p>
      {reference ? (
        <p>
          10,42 eV, fosforun eşiğinin altında, kükürdünkünün üstündedir. Bu
          durumda yalnız kükürtten elektron ayrılması mümkündür.
        </p>
      ) : (
        <fieldset>
          <legend>Yeni durumda ne beklersin?</legend>
          <p>
            Mg ve Al örnekleri 7 eV’lik fotonlarla karşılaşırsa hangi atomdan
            elektron ayrılabilir?
          </p>
          {["Yalnız Mg", "Yalnız Al", "Her ikisi"].map((s, i) => (
            <button
              key={s}
              type="button"
              className="secondary"
              aria-pressed={guess === i}
              onClick={() => setGuess(i)}
            >
              {s}
            </button>
          ))}
          <p role="status">{guess !== undefined && feedback[guess]}</p>
        </fieldset>
      )}
    </figure>
  );
}
