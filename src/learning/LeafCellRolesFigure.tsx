import { useState } from "react";
import {
  cellMineralTitle,
  cellWaterTitle,
  evaluateRole,
  regions,
  roleChoices,
  stationList,
} from "./leafCellRoles";
import type { CellRegion, CellRoute } from "./leafCellRoles";
import "./leafCellRoles.css";

function Plastid({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <ellipse
        rx="24"
        ry="12"
        fill="#54836f"
        stroke="#386953"
        strokeWidth="1.8"
      />
      <ellipse rx="21" ry="9" fill="#a0c28e" />
      {[-12, 0, 12].map((dx) => (
        <g key={dx} stroke="#426c4e" strokeWidth="2" strokeLinecap="round">
          {[-3, 0, 3].map((h) => (
            <line key={h} x1={dx - 3} x2={dx + 3} y1={h} y2={h} />
          ))}
        </g>
      ))}
    </g>
  );
}
const cellOutline =
  "M40 56Q43 41 68 34L209 19Q226 18 238 23L291 48Q305 55 308 73L309 122Q307 142 293 154L252 178Q242 185 224 186L88 178Q69 177 58 166L35 136Q29 127 30 109Z";
const vacShape =
  "M108 76Q125 61 158 59L215 58Q235 59 237 74Q238 91 254 104Q266 117 258 134Q249 148 224 151L156 154Q119 151 108 139Q98 126 94 110Q89 88 108 76Z";
export function LeafOverview({
  region,
  low = false,
}: {
  region: CellRegion;
  low?: boolean;
}) {
  const r = regions[region];
  return (
    <svg
      role="img"
      aria-label={`Yaprak hücresi kesiti. Seçilen bölge: ${r.name}.`}
      viewBox="0 0 342 216"
    >
      <rect width="342" height="216" rx="12" fill="#f3f1e2" />
      <path
        d={cellOutline}
        transform="translate(3 6)"
        fill="#819b77"
        stroke="#536d55"
        strokeWidth="3"
      />
      <path
        d={cellOutline}
        fill="#dbe2ad"
        stroke="#66815b"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d={cellOutline}
        transform="translate(7 5) scale(.956)"
        fill="#ebd9a6"
        stroke="#907e4c"
        strokeWidth="2.2"
      />
      <g
        transform={
          low ? "translate(175 107) scale(.78) translate(-175 -107)" : undefined
        }
      >
        <path
          data-vacuole=""
          d={vacShape}
          fill="#a6d2d4"
          stroke="#447f88"
          strokeWidth="2.4"
        />
        <path
          d="M110 86q20-24 64-21"
          stroke="#d8eeeb"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      <Plastid x={76} y={139} angle={32} />
      <Plastid x={165} y={39} angle={-6} />
      <Plastid x={274} y={119} angle={-69} />
      <g transform="translate(265 76) rotate(14)">
        <ellipse
          rx="22"
          ry="18"
          fill="#b6a1bb"
          stroke="#70536f"
          strokeWidth="2"
        />
        <ellipse rx="19" ry="15.5" fill="#cfc1cc" stroke="#987e9a" />
        <path
          d="M-15 5q6-15 10-5t12-5"
          fill="none"
          stroke="#855e84"
          strokeWidth="1.8"
        />
        <ellipse cx="7" cy="4" rx="6.5" ry="5.5" fill="#8d6c91" />
      </g>
      {[
        [93, 45],
        [109, 51],
        [126, 46],
        [135, 49],
        [66, 88],
        [76, 80],
        [188, 165],
        [202, 161],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="1.6" fill="#867650" />
      ))}
      <ellipse
        cx={r.x}
        cy={r.y}
        rx={r.rx + 4}
        ry={r.ry + 4}
        stroke="#fffdf1"
        strokeWidth="5"
        fill="none"
      />
      <ellipse
        data-focus={region}
        cx={r.x}
        cy={r.y}
        rx={r.rx + 4}
        ry={r.ry + 4}
        stroke="#75401f"
        strokeDasharray="5 3"
        strokeWidth="2.4"
        fill="none"
      />
      <text
        x="171"
        y="207"
        textAnchor="middle"
        fill="#273e39"
        fontSize="13"
        fontWeight="700"
      >
        {r.name}
      </text>
    </svg>
  );
}

function Hydration() {
  return (
    <g>
      <circle
        cx="165"
        cy="69"
        r="15"
        fill="#8b7197"
        stroke="#664d75"
        strokeWidth="2"
      />
      <path d="M159 69h12m-6-6v12" stroke="#fff" strokeWidth="2.5" />
      {[15, 75, 135, 195, 255, 315].map((a) => (
        <g key={a} transform={`translate(165 69) rotate(${a})`}>
          <path
            d="M35 0l6-8m-6 8 6 8"
            fill="none"
            stroke="#73969a"
            strokeWidth="2"
          />
          <circle
            cx="35"
            cy="0"
            r="6"
            fill="#b66451"
            stroke="#844337"
            strokeWidth="1"
          />
          <circle cx="41" cy="-8" r="3.6" fill="#eef7f6" stroke="#657f81" />
          <circle cx="41" cy="8" r="3.6" fill="#eef7f6" stroke="#657f81" />
        </g>
      ))}
    </g>
  );
}
function Pressure({ low }: { low: boolean }) {
  return (
    <g>
      <rect
        x="87"
        y="16"
        width="158"
        height="103"
        rx="25"
        fill="#dfe5bb"
        stroke="#657d54"
        strokeWidth="5"
      />
      <rect
        x="92"
        y="21"
        width="148"
        height="93"
        rx="22"
        fill="#e9d7a2"
        stroke="#907e4c"
        strokeWidth="1.5"
      />
      <ellipse
        cx="166"
        cy="68"
        rx={low ? 37 : 56}
        ry={low ? 22 : 34}
        fill="#a4cfd4"
        stroke="#3e7d86"
        strokeWidth="2"
      />
      {[0, 90, 180, 270].map((a) => {
        const vertical = a % 180 === 90,
          tip = vertical ? 43 : 70,
          from = tip - (low ? 8 : 19);
        return (
          <g
            key={a}
            transform={`translate(166 68) rotate(${a})`}
            stroke="#804d25"
            strokeWidth="2.5"
            fill="none"
          >
            <line x1={from} x2={tip} y1="0" y2="0" />
            <path d={`M${tip - 4} -3.5l4 3.5-4 3.5`} />
          </g>
        );
      })}
    </g>
  );
}
function Pigment({ identified }: { identified: boolean }) {
  return (
    <g>
      <path
        d="M133 36 158 20 188 31 210 56 204 87 179 101 147 97 124 73Z"
        fill="#d4e2af"
        stroke="#487454"
        strokeWidth="3"
      />
      <path
        d="M128 73l-13 11 5 12-18 9 3 9-18 7"
        stroke="#6b8252"
        strokeWidth="3"
        strokeLinejoin="round"
        fill="none"
      />
      {[0, 90, 180, 270].map((a) => (
        <g key={a} transform={`translate(166 62) rotate(${a})`}>
          <path
            d="M13 0h13l7-10"
            fill="none"
            stroke="#54765a"
            strokeWidth="2"
          />
          <circle cx="23" cy="0" r="4" fill="#8296b3" stroke="#4b5e7a" />
        </g>
      ))}
      <circle
        cx="166"
        cy="62"
        r="13"
        fill={identified ? "#826096" : "#adb7ad"}
        stroke="#505b58"
        strokeWidth="2"
      />
      <text
        x="166"
        y="67"
        textAnchor="middle"
        fill={identified ? "#fff" : "#263d39"}
        fontSize="13"
        fontWeight="700"
      >
        {identified ? "Mg" : "?"}
      </text>
    </g>
  );
}
function Backbone({ identified }: { identified: boolean }) {
  return (
    <g>
      <path
        d="M52 88 90 65 166 89 242 65 285 89"
        fill="none"
        stroke="#536b76"
        strokeWidth="3"
      />
      {[90, 242].map((x) => (
        <g key={x} transform={`translate(${x} 65)`}>
          <rect
            x="6"
            y="-35"
            width="30"
            height="13"
            rx="3"
            fill="#9fafb9"
            stroke="#566c7a"
          />
          <line
            x1="7"
            x2="17"
            y1="-9"
            y2="-23"
            stroke="#536b76"
            strokeWidth="2"
          />
          <polygon
            points="-17,-4 -3,-16 14,-9 12,11 -8,16"
            fill="#e2c38d"
            stroke="#8e7042"
            strokeWidth="2"
          />
        </g>
      ))}
      <circle
        cx="166"
        cy="89"
        r="14"
        fill={identified ? "#9f6849" : "#adb7ad"}
        stroke="#584d48"
        strokeWidth="2"
      />
      <text
        x="166"
        y="94"
        textAnchor="middle"
        fill={identified ? "#fff" : "#233e37"}
        fontSize="15"
        fontWeight="700"
      >
        {identified ? "P" : "?"}
      </text>
    </g>
  );
}

export function CellDetail({
  region,
  low = false,
  identified = false,
}: {
  region: CellRegion;
  low?: boolean;
  identified?: boolean;
}) {
  const alt =
    region === "cytosol"
      ? "Bir pozitif iyonun çevresinde altı temsili su molekülü. Oksijen uçları iyona dönük."
      : region === "vacuole"
        ? low
          ? "Daha küçük koful ve daha kısa basınç okları."
          : "Daha büyük koful ve çeper yönünde daha uzun basınç okları."
        : region === "chloroplast"
          ? "Bir pigment halkasının merkezindeki işaret ve bağlandığı dört bölge."
          : "Aynı DNA zincirinde iki şekerin arasındaki işaretli grup.";
  return (
    <svg
      role="img"
      aria-label={
        alt + (identified ? " Eşleşme: " + regions[region].answer + "." : "")
      }
      viewBox="0 0 336 137"
    >
      <rect width="336" height="137" rx="12" fill="#f3f1e2" />
      {region === "cytosol" ? (
        <Hydration />
      ) : region === "vacuole" ? (
        <Pressure low={low} />
      ) : region === "chloroplast" ? (
        <Pigment identified={identified} />
      ) : (
        <Backbone identified={identified} />
      )}
    </svg>
  );
}

function CellWorkshop({
  route,
  reference,
}: {
  route: CellRoute;
  reference?: boolean;
}) {
  const [index, select] = useState(0),
    [choice, choose] = useState(""),
    [low, water] = useState(false);
  const title = route === "water" ? cellWaterTitle : cellMineralTitle;
  if (reference)
    return (
      <figure className="leaf-cell-roles" data-mode="solved">
        <figcaption>{title} · çözümlü kesitler</figcaption>
        {stationList[route].map((k) => (
          <section key={k} aria-label={regions[k].name}>
            <h4>{regions[k].name}</h4>
            <LeafOverview region={k} />
            <CellDetail region={k} identified />
            <p>{regions[k].explanation}</p>
          </section>
        ))}
      </figure>
    );
  const k = stationList[route][index],
    site = regions[k],
    answer = choice ? evaluateRole(k, choice) : null;
  return (
    <figure className="leaf-cell-roles" data-mode="try">
      <figcaption>{title}</figcaption>
      <fieldset>
        <legend>Kesitte büyütülecek bölge</legend>
        {stationList[route].map((key, i) => (
          <button
            key={key}
            type="button"
            className="secondary"
            aria-pressed={i === index}
            onClick={() => {
              select(i);
              choose("");
              water(false);
            }}
          >
            {regions[key].name}
          </button>
        ))}
      </fieldset>
      <LeafOverview region={k} low={k === "vacuole" && low} />
      <p>
        Kesik halka seçtiğin bölgeyi gösteriyor. Aşağıda bu bölgenin bir
        ayrıntısı büyütüldü.
      </p>
      <CellDetail region={k} low={low} identified={answer?.correct} />
      {k === "vacuole" && (
        <fieldset>
          <legend>Kofulun su içeriğini karşılaştır</legend>
          {[false, true].map((v) => (
            <button
              key={String(v)}
              type="button"
              className="secondary"
              aria-pressed={low === v}
              onClick={() => water(v)}
            >
              {v ? "Daha az su" : "Daha fazla su"}
            </button>
          ))}
          <p>
            {low
              ? "Bu hücre modelinde koful küçüldü. Çepere doğru basınç da azaldı."
              : "Bu hücre modelinde koful genişledi. Çepere doğru basınç daha yüksek."}
          </p>
        </fieldset>
      )}
      <p>{site.seen}</p>
      <fieldset>
        <legend>{site.prompt}</legend>
        {roleChoices[route].map((c) => (
          <button
            key={c}
            className="secondary"
            type="button"
            aria-pressed={choice === c}
            onClick={() => choose(c)}
          >
            {c}
          </button>
        ))}
        <p role="status">{answer?.text}</p>
      </fieldset>
    </figure>
  );
}
export function CellWaterFigure({ reference }: { reference?: boolean }) {
  return <CellWorkshop route="water" reference={reference} />;
}
export function CellMineralFigure({ reference }: { reference?: boolean }) {
  return <CellWorkshop route="mineral" reference={reference} />;
}
