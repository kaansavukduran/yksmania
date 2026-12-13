import { useId, useState } from "react";
import {
  readTrace,
  toBoard,
  traceStart,
  type TracePoint,
  type TraceScale,
} from "./tracingTriangle";
import "./tracingTriangle.css";

const format = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });
function Marks({
  points,
  original,
}: {
  points: readonly TracePoint[];
  original: boolean;
}) {
  const [a, b, c] = points.map(toBoard);
  const r = original ? 6.2 : 3.7;
  return (
    <g
      fill={original ? "none" : "#1a6964"}
      stroke={original ? "#684227" : "#1a6964"}
      strokeWidth="1.8"
    >
      <circle cx={a.x} cy={a.y} r={r} />
      <rect x={b.x - r} y={b.y - r} width={2 * r} height={2 * r} />
      <polygon
        points={[
          [c.x, c.y - r * 1.3],
          [c.x + r, c.y],
          [c.x, c.y + r * 1.3],
          [c.x - r, c.y],
        ]
          .map((p) => p.join(","))
          .join(" ")}
      />
    </g>
  );
}
export function TracingBoard({
  model,
}: {
  model: ReturnType<typeof readTrace>;
}) {
  const id = useId();
  const coords = (points: readonly TracePoint[]) =>
    points
      .map(toBoard)
      .map((p) => p.x + "," + p.y)
      .join(" ");
  const alt = model.samePlace
    ? "Üç köşe çakışıyor."
    : model.congruent
      ? "Kalıpların ölçüleri eş; çizgileri ayrı konumlarda."
      : "Kesikli asıl ve düz kopyanın boyları farklı.";
  return (
    <svg
      viewBox="0 0 360 216"
      role="img"
      aria-label={
        "Aydınger. " + alt + " Daire A, kare B, baklava C köşesini gösterir."
      }
    >
      <defs>
        <pattern
          id={id}
          width="18"
          height="18"
          patternUnits="userSpaceOnUse"
          x="4"
          y="8"
        >
          <path d="M0 18V0H18" stroke="#dbd2bd" strokeWidth="1" fill="none" />
        </pattern>
      </defs>
      <rect width="360" height="216" rx="10" fill="#f8f1df" />
      <rect
        x="6"
        y="6"
        width="348"
        height="169"
        rx="6"
        fill={"url(#" + id + ")"}
      />
      <polygon
        data-outline="copy"
        points={coords(model.copy)}
        fill="#a8ded2"
        fillOpacity=".62"
        stroke="#17675d"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <polygon
        data-outline="original"
        points={coords(model.original)}
        fill="none"
        stroke="#734526"
        strokeWidth="2.3"
        strokeDasharray="5 4"
        strokeLinejoin="round"
      />
      <Marks points={model.original} original />
      <Marks points={model.copy} original={false} />
      <text x="16" y="202" fill="#463d2f" fontWeight="650" fontSize="17">
        1 cm
      </text>
      <path d="M75 194h18" stroke="#463d2f" strokeWidth="2" />
      {[75, 93].map((x) => (
        <line
          key={x}
          x1={x}
          x2={x}
          y1="189"
          y2="200"
          stroke="#463d2f"
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}

const transferAnswers = [
  [
    "Eş ve benzer",
    "Doğru. Üç kenar da aynı uzunlukta kalmış. Yalnız yönün değişmesi eşliği bozmaz.",
  ],
  ["Yalnız benzer", "Kenarların hepsi korunmuşsa K.K.K. ile eşlik de kurulur."],
  [
    "Benzerlik bozulur",
    "Dönme açıları ve uzunlukları korur. Kenar oranlarının hepsi 1 kalır.",
  ],
] as const;
const workedState = { slide: 6, turn: 90, scale: 1.5 as const };
export default function TracingTriangleFigure({
  reference,
}: {
  reference?: boolean;
}) {
  const [state, set] = useState(traceStart);
  const [answer, choose] = useState("");
  const shown = reference ? workedState : state;
  const model = readTrace(shown);
  const { originalMeasures: left, copyMeasures: right } = model;
  const rows = [
    ...["AB / A′B′", "BC / B′C′", "CA / C′A′"].map((label, i) => ({
      label,
      left: left.sides[i],
      right: right.sides[i],
      unit: " cm",
    })),
    ...["A / A′", "B / B′", "C / C′"].map((label, i) => ({
      label,
      left: left.angles[i],
      right: right.angles[i],
      unit: "°",
    })),
    { label: "Alan", left: left.area, right: right.area, unit: " cm²" },
  ];
  return (
    <figure
      className="tracing-triangle"
      data-mode={reference ? "solved" : "try"}
    >
      <figcaption>
        {reference
          ? "Bir buçuk kat büyütülmüş kalıp"
          : "Aydınger üzerinde üçgen kalıbı"}
      </figcaption>
      <p>
        Kesikli kenar asıl çizimi, düz kenar kopyayı gösterir. Daire A’yı, kare
        B’yi, baklava C’yi işaretler. Her kare 1 cm genişliğinde.
      </p>
      <TracingBoard model={model} />
      {!reference && (
        <>
          <label>
            Sağa ötele · {state.slide} cm
            <input
              type="range"
              aria-label="Sağa ötele"
              aria-valuetext={state.slide + " santimetre"}
              min={0}
              max={8}
              step={1}
              value={state.slide}
              onChange={(e) =>
                set({ ...state, slide: e.currentTarget.valueAsNumber })
              }
            />
          </label>
          <label>
            Saat yönünün tersine döndür · {state.turn}°
            <input
              type="range"
              aria-label="Döndür"
              aria-valuetext={state.turn + " derece"}
              min={0}
              max={330}
              step={30}
              value={state.turn}
              onChange={(e) =>
                set({ ...state, turn: e.currentTarget.valueAsNumber })
              }
            />
          </label>
          <fieldset>
            <legend>Kopyanın ölçeği</legend>
            {([0.5, 1, 1.5] as TraceScale[]).map((scale, i) => (
              <button
                key={scale}
                className="secondary"
                type="button"
                aria-pressed={scale === state.scale}
                onClick={() => set({ ...state, scale })}
              >
                {["Yarı boy", "Asıl boy", "Bir buçuk kat"][i]}
              </button>
            ))}
          </fieldset>
          <button
            className="secondary"
            type="button"
            onClick={() => set({ ...state, slide: 0, turn: 0 })}
          >
            Konumu ve yönü eşleştir
          </button>
        </>
      )}
      <div className="trace-reading" role="status" aria-atomic="true">
        <p>
          {model.congruent
            ? "Eş ve benzer. Karşılıklı kenarların oranı 1."
            : "Benzer. Karşılıklı kenarların oranı " +
              format.format(shown.scale) +
              ". Kenar uzunlukları farklı."}
        </p>
        <p>
          {model.samePlace
            ? "Üç çift köşe de çakıştı."
            : shown.slide === 0 && shown.turn === 0
              ? "Merkezler ve yönler aynı. Boylar farklı olduğu için üç köşe çakışmıyor."
              : "Kopya " +
                shown.slide +
                " cm sağda, dönüş " +
                shown.turn +
                "°. İşaretleri izleyerek karşılıklı köşeleri bul."}
        </p>
      </div>
      <table>
        <caption>İki kalıbın ölçüleri · açılar 0,1° hassasiyetle</caption>
        <thead>
          <tr>
            <th scope="col">Ölçü</th>
            <th scope="col">Asıl</th>
            <th scope="col">Kopya</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td>
                {format.format(row.left)}
                {row.unit}
              </td>
              <td>
                {format.format(row.right)}
                {row.unit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {reference ? (
        <p>
          Kopyanın dik kenarları 6 ve 4,5 cm. Alanı 6 × 4,5 ÷ 2 = 13,5 cm².
          Çeyrek tur döndürmek bu ölçüleri değiştirmez.
        </p>
      ) : (
        <fieldset>
          <legend>Başka bir kalıp</legend>
          <p>
            5, 7 ve 8 cm kenarlı bir üçgen yalnız 120° döndürülüyor. İlk üçgenle
            ilişkisi nedir?
          </p>
          {transferAnswers.map(([label]) => (
            <button
              className="secondary"
              type="button"
              key={label}
              aria-pressed={answer === label}
              onClick={() => choose(label)}
            >
              {label}
            </button>
          ))}
          <p role="status">
            {transferAnswers.find(([label]) => label === answer)?.[1]}
          </p>
        </fieldset>
      )}
    </figure>
  );
}
