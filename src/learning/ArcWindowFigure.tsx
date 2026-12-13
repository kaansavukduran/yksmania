import { useState } from "react";
import {
  arcCenter,
  arcPoint,
  arcRadius,
  arcStart,
  readArcWindow,
  upperArcs,
  type ArcSettings,
} from "./arcWindow";
import "./arcWindow.css";

export function ArcDrawing({
  settings,
  tangent,
}: {
  settings: ArcSettings;
  tangent: boolean;
}) {
  const m = readArcWindow(settings);
  const points = [m.a, m.b, m.c];
  const labels = [m.first, m.last, m.atC];
  return (
    <svg
      viewBox="0 0 350 260"
      role="img"
      aria-label={
        "C " +
        m.occupied +
        " yayda. Gördüğü " +
        m.viewed +
        " yay " +
        m.intercepted +
        "°, ACB " +
        m.angle +
        "°." +
        (tangent ? " A’daki işaretli teğet-kiriş açısı " + m.angle + "°." : "")
      }
    >
      <rect width="350" height="260" rx="12" fill="#f8f2df" />
      <circle
        cx={arcCenter.x}
        cy={arcCenter.y}
        r={arcRadius}
        fill="#fffbed"
        stroke="#9c9788"
        strokeWidth="2.5"
      />
      <line
        x1={m.a.x}
        y1={m.a.y}
        x2={m.b.x}
        y2={m.b.y}
        stroke="#706957"
        strokeDasharray="7 4"
        strokeWidth="2"
      />
      <path
        d={m.arcPath}
        data-arc={m.viewedSide}
        data-degrees={m.intercepted}
        stroke="#975124"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <path d={m.sight.sector} fill="#ddba81" />
      <polyline
        points={[m.a, m.c, m.b].map((p) => p.x + "," + p.y).join(" ")}
        stroke="#294c5e"
        strokeWidth="2.8"
        fill="none"
        strokeLinejoin="round"
      />
      <path d={m.sight.arc} stroke="#70430e" strokeWidth="2" fill="none" />
      {tangent && (
        <g data-tangent={m.angle}>
          <line
            x1={m.a.x}
            y1={m.a.y}
            x2={m.tangentEnd.x}
            y2={m.tangentEnd.y}
            stroke="#663b64"
            strokeWidth="3"
          />
          <path
            d={m.contact.arc}
            stroke="#663b64"
            strokeWidth="2.5"
            strokeDasharray="3 2"
            fill="none"
          />
        </g>
      )}
      {[m.a, m.b].map((p, i) => (
        <circle cx={p.x} cy={p.y} r="4.5" fill="#45372d" key={i} />
      ))}
      <circle
        cx={m.c.x}
        cy={m.c.y}
        r="5.5"
        fill="#fffbed"
        stroke="#254d61"
        strokeWidth="2.5"
      />
      {points.map((_, i) => {
        const label = arcPoint(arcCenter, labels[i], 110);
        return (
          <text
            key={i}
            x={label.x}
            y={label.y + 6}
            textAnchor="middle"
            fill="#2e3b40"
            fontSize="18"
            fontWeight="700"
          >
            {"ABC"[i]}
          </text>
        );
      })}
    </svg>
  );
}

const transfer = [
  [
    "36°",
    "36° alttan bakan birinin açısı olurdu. Burada köşe 72°’lik yayın üzerinde.",
  ],
  [
    "72°",
    "72°, köşenin üzerinde durduğu yayın derece ölçüsü. Önce diğer yayı bul.",
  ],
  ["144°", "Doğru. Diğer yay 360° − 72° = 288°. Çevre açı bunun yarısı, 144°."],
] as const;
const solved: ArcSettings = { upper: 120, side: "upper", position: 2 };
export default function ArcWindowFigure({
  reference,
}: {
  reference?: boolean;
}) {
  const [state, set] = useState(arcStart);
  const [tangent, showTangent] = useState(false);
  const [answer, choose] = useState("");
  const settings = reference ? solved : state,
    show = reference || tangent;
  const m = readArcWindow(settings);
  return (
    <figure className="arc-window" data-mode={reference ? "solved" : "try"}>
      <figcaption>
        {reference
          ? "Üst yaydan sahneye bakış"
          : "Dairesel sahnede görüş açısı"}
      </figcaption>
      <p>
        A ve B kapılar, C gözlemci. Kesikli doğru parçası AB kirişi. Kalın
        çizilmiş yay C’nin gördüğü yaydır.
      </p>
      <ArcDrawing settings={settings} tangent={show} />
      {!reference && (
        <>
          <fieldset>
            <legend>Üst A–B yayının ölçüsü</legend>
            {upperArcs.map((n) => (
              <button
                className="secondary"
                type="button"
                key={n}
                aria-pressed={state.upper === n}
                onClick={() => set({ ...state, upper: n })}
              >
                {n}°
              </button>
            ))}
          </fieldset>
          <fieldset>
            <legend>Gözlemci hangi yayda?</legend>
            {(["upper", "lower"] as const).map((side) => (
              <button
                className="secondary"
                type="button"
                key={side}
                aria-pressed={state.side === side}
                onClick={() => set({ ...state, side })}
              >
                {side === "upper" ? "C üst yayda" : "C alt yayda"}
              </button>
            ))}
          </fieldset>
          <label>
            C’yi seçtiğin yayda taşı · {state.position + 1} / 5
            <input
              type="range"
              min={0}
              max={4}
              step={1}
              value={state.position}
              aria-label="C’nin yaydaki konumu"
              aria-valuetext={state.position + 1 + ". konum, toplam 5"}
              onChange={(e) =>
                set({ ...state, position: e.currentTarget.valueAsNumber })
              }
            />
          </label>
          <button
            className="secondary"
            type="button"
            aria-pressed={tangent}
            onClick={() => showTangent(!tangent)}
          >
            A’daki teğet ışını
          </button>
        </>
      )}
      <div className="arc-reading" role="status" aria-atomic="true">
        <p>
          C {m.occupied} yayda. Gördüğü {m.viewed} yay {m.intercepted}°. ACB ={" "}
          {m.intercepted}° ÷ 2 = {m.angle}°.
        </p>
        {settings.upper === 180 && (
          <p>
            AB artık çap. Hangi yarım çemberden bakarsan bak ACB bir dik açıdır.
          </p>
        )}
        {show && (
          <p>
            A’da yayla işaretli teğet-kiriş açısı da {m.angle}°. Teğetin bu
            ışını ile kiriş, C’nin gördüğü aynı yayı görür.
          </p>
        )}
      </div>
      {reference ? (
        <p>
          C üstteyken görülen yay 240°. C alta geçerse gördüğü yay 120°, açısı
          60° olur.
        </p>
      ) : (
        <fieldset>
          <legend>Başka bir sahnede</legend>
          <p>Üst A–B yayı 72° ve C bu üst yayda. ACB kaç derecedir?</p>
          {transfer.map(([label]) => (
            <button
              className="secondary"
              type="button"
              key={label}
              aria-pressed={label === answer}
              onClick={() => choose(label)}
            >
              {label}
            </button>
          ))}
          <p role="status">
            {transfer.find(([label]) => label === answer)?.[1]}
          </p>
        </fieldset>
      )}
    </figure>
  );
}
