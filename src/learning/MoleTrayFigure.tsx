import { useState } from "react";
import {
  exactCount,
  molAmount,
  moleTrayTitle,
  quartersFor,
  scientificCount,
  slots,
  trayMaterials,
  trayRows,
} from "./moleTray";
import type { TrayMaterial } from "./moleTray";
import "./moleTray.css";

const kinds: TrayMaterial[] = ["water", "oxygen", "salt"];
const cells = Array.from({ length: 16 }, (_, i) => i);
const materialColors = ["#356667", "#9b452a", "#705976"];
export function TrayDrawing({
  material,
  quarters,
}: {
  material: TrayMaterial;
  quarters: number;
}) {
  const rows = trayRows(material, quarters);
  const height = 49 + 47 * rows.length;
  return (
    <svg
      viewBox={`0 0 350 ${height}`}
      role="img"
      aria-label={
        "Her bölme 0,25 mol. " +
        rows
          .map((r) => r.counted + " için " + r.quarters + " bölme")
          .join(". ") +
        "."
      }
    >
      <rect width="350" height={height} rx="11" fill="#efefe2" />
      <path d={`M15 16 23 9h312l-7 7v${height - 46}l-6 9H15Z`} fill="#adbab2" />
      <path d={`M328 16l7-7v${height - 42}l-7 10Z`} fill="#728884" />
      <rect
        x="15"
        y="16"
        width="313"
        height={height - 46}
        rx="5"
        fill="#d3d9cc"
        stroke="#677e76"
        strokeWidth="1.5"
      />
      {rows.map((r, i) => {
        const y = 33 + i * 47;
        return (
          <g key={r.counted}>
            <text
              x="45"
              y={y + 15}
              fontSize="15"
              fontWeight="700"
              textAnchor="middle"
              fill="#243e41"
            >
              {r.symbol}
            </text>
            <rect
              x="72"
              y={y - 1}
              width="241"
              height="25"
              rx="5"
              fill="#73867e"
            />
            <rect
              x="75"
              y={y + 2}
              width="235"
              height="18"
              rx="4"
              fill="#eceddf"
            />
            <path d={`M75 ${y + 11}h235`} stroke="#93a29a" strokeWidth="2" />
            {cells.map((j) => {
              const x = 77 + j * 14.5;
              if (j >= r.quarters)
                return (
                  <path
                    key={j}
                    d={`M${x} ${y + 18}v-4`}
                    stroke="#737e76"
                    strokeWidth="1.1"
                  />
                );
              return (
                <g key={j} data-filled="true">
                  <rect
                    x={x}
                    y={y + 3}
                    width="11"
                    height="16"
                    rx="3"
                    fill={materialColors[i]}
                  />
                  <path
                    d={`M${x + 2} ${y + 6}h6`}
                    stroke="#eee7c9"
                    strokeOpacity=".66"
                    strokeWidth="1.3"
                  />
                </g>
              );
            })}
          </g>
        );
      })}
      {[24, 320].map((x) => (
        <g key={x}>
          <circle cx={x} cy="22" r="2" fill="#72847c" />
          <path d={`M${x - 1} 23l2-2`} stroke="#f5f5ee" strokeWidth=".7" />
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((k) => {
        const x = 75 + 58 * k;
        return (
          <g key={k}>
            <line
              x1={x}
              x2={x}
              y1={height - 31}
              y2={height - 26}
              stroke="#4a615b"
            />
            <text
              x={x}
              y={height - 8}
              textAnchor="middle"
              fill="#263e39"
              fontSize="13"
            >
              {k}
            </text>
          </g>
        );
      })}
      <text
        x="40"
        y={height - 8}
        textAnchor="middle"
        fill="#263e39"
        fontSize="13"
      >
        mol
      </text>
    </svg>
  );
}
export function MoleTrayFigure({ reference }: { reference?: boolean }) {
  const [kind, setKind] = useState<TrayMaterial>("water"),
    [steps, setSteps] = useState(2);
  const [reverse, setReverse] = useState(false),
    [guess, setGuess] = useState<number>();
  const material = reference ? "salt" : kind,
    quarters = reference ? 3 : steps;
  const spec = trayMaterials[material],
    rows = trayRows(material, quarters);
  const feedback = [
    "Bir O₂ molekülü iki O atomu taşır. Atomların sayısını bulurken molekül adedini ikiyle çarp.",
    "Doğru. 0,50 mol O₂ içinde 1 mol O atomu vardır.",
    "2 mol O atomu için 1 mol O₂ gerekir. Buradaki O₂ miktarı onun yarısı.",
  ];
  return (
    <figure className="mole-tray" data-mode={reference ? "solved" : "try"}>
      <figcaption>
        {moleTrayTitle}
        {reference ? " · çözümlü kayıt" : ""}
      </figcaption>
      {reference ? (
        <p>
          Kristalde 4,51660557 × 10²³ CaCl₂ formül birimi var. Bir bölme 0,25
          mol temsil eder. Üç satırı aynı cetvel üzerinde karşılaştır.
        </p>
      ) : (
        <>
          <fieldset>
            <legend>Madde</legend>
            {kinds.map((k) => (
              <button
                key={k}
                type="button"
                className="secondary"
                aria-pressed={kind === k}
                onClick={() => setKind(k)}
              >
                {trayMaterials[k].label}
              </button>
            ))}
          </fieldset>
          <fieldset>
            <legend>Hangi bilgiden başlayacaksın?</legend>
            <button
              type="button"
              className="secondary"
              aria-pressed={!reverse}
              onClick={() => setReverse(false)}
            >
              Molden tanecik sayısına
            </button>
            <button
              type="button"
              className="secondary"
              aria-pressed={reverse}
              onClick={() => setReverse(true)}
            >
              Tanecik sayısından mole
            </button>
          </fieldset>
          {reverse ? (
            <label>
              Verilen {spec.entity} sayısı
              <select
                value={rows[0].entities.toString()}
                onChange={(e) => setSteps(quartersFor(BigInt(e.target.value)))}
              >
                {slots.map((i) => (
                  <option key={i} value={exactCount(i).toString()}>
                    {scientificCount(exactCount(i))}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <label>
              Örneğin madde miktarı · {molAmount(quarters)} mol
              <input
                type="range"
                min="0"
                max="2"
                step=".25"
                value={quarters / 4}
                aria-valuetext={molAmount(quarters) + " mol"}
                onChange={(e) => setSteps(Number(e.target.value) * 4)}
              />
            </label>
          )}
        </>
      )}
      <p>{spec.description}</p>
      <TrayDrawing material={material} quarters={quarters} />
      <p>Her renkli bölme, o satırda yazan varlıktan 0,25 mol gösterir.</p>
      <p>
        {reference || reverse
          ? `${scientificCount(rows[0].entities)} ${spec.entity} ÷ (6,02214076 × 10²³ mol⁻¹) = ${molAmount(quarters)} mol.`
          : `${molAmount(quarters)} mol × (6,02214076 × 10²³ mol⁻¹) = ${scientificCount(rows[0].entities)} ${spec.entity}.`}
      </p>
      <table>
        <caption>{spec.formula} örneğinde sayılan varlıklar</caption>
        <thead>
          <tr>
            <th scope="col">Varlık</th>
            <th scope="col">Mol</th>
            <th scope="col">Adet</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.counted}>
              <th scope="row">{r.counted}</th>
              <td>{molAmount(r.quarters)}</td>
              <td>{scientificCount(r.entities)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {reference ? (
        <p>
          Cl⁻ satırı iki kat uzundur. 0,75 mol formül biriminde 1,5 mol Cl⁻
          iyonu ve 0,75 mol Ca²⁺ iyonu vardır.
        </p>
      ) : (
        <fieldset>
          <legend>Yeni durumda ne beklersin?</legend>
          <p>0,50 mol O₂ molekülünde kaç mol O atomu vardır?</p>
          {["0,50 mol", "1 mol", "2 mol"].map((label, i) => (
            <button
              key={label}
              type="button"
              className="secondary"
              aria-pressed={guess === i}
              onClick={() => setGuess(i)}
            >
              {label}
            </button>
          ))}
          <p role="status">{guess !== undefined && feedback[guess]}</p>
        </fieldset>
      )}
    </figure>
  );
}
