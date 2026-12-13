import { useState } from "react";
import { secretionAt, secretionSteps, secretionTitle } from "./secretion";
import "./secretion.css";

const end = secretionSteps.length - 1;
function Section({ index, blocked }: { index: number; blocked: boolean }) {
  const { x, y, name, released, held } = secretionAt(index, blocked);
  const membrane = released
    ? "M8 224H105C118 224 97 203 128 200C159 203 138 224 151 224H292"
    : "M8 224H292";
  return (
    <svg
      viewBox="0 0 300 289"
      className="protein-map"
      role="img"
      aria-label={`Yıldızla izlenen proteinin yeri. ${name}.${held ? " Kesecik kapalı." : released ? " Kesecik dış ortama açıldı." : ""}`}
    >
      <g
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinejoin="round"
      >
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0,${i * 29})`}>
            <path
              d="M18 23Q40 14 64 24T110 23Q128 17 121 36Q99 48 68 40T18 44Q4 41 18 23Z"
              fill="var(--accent)"
              fillOpacity=".15"
            />
            {[
              [23, 17],
              [37, 16],
              [52, 18],
              [84, 24],
              [103, 21],
              [117, 17],
            ].map(([u, v]) => (
              <circle key={u} cx={u} cy={v} r="2.6" fill="currentColor" />
            ))}
          </g>
        ))}
        {[-2, -1, 0, 1, 2].map((i) => (
          <path
            key={i}
            transform={`translate(0,${i * 18})`}
            d="M184 103Q226 129 273 103Q288 102 275 117Q228 147 181 117Q164 103 184 103Z"
            fill="var(--accent)"
            fillOpacity=".22"
          />
        ))}
        <path
          d="M121 55Q143 55 145 68M139 62L145 68L150 60M162 86l10 -4m-7 -4l7 4l-3 7M226 177Q210 195 158 192m8 -6l-8 6l8 6"
          strokeWidth="2"
        />
        <circle
          cx="145"
          cy="90"
          r="14"
          fill="var(--accent)"
          fillOpacity=".12"
        />
        {!released && (
          <circle
            cx="128"
            cy="192"
            r="20"
            fill="var(--accent)"
            fillOpacity=".12"
          />
        )}
        <path d={membrane} strokeWidth="7" />
        <path d={membrane} stroke="var(--accent)" strokeWidth="3" />
        {held && (
          <path d="M105 216H151" strokeWidth="4" strokeDasharray="6 3" />
        )}
        {released && <path d="M128 214v32m-5-7 5 7 5-7" strokeWidth="2" />}
        <path
          data-protein=""
          transform={`translate(${x} ${y})`}
          d="M0 -9L3 -3L10 -3L5 2L6 9L0 5L-6 9L-5 2L-10 -3L-3 -3Z"
          fill="var(--accent)"
          strokeWidth="1.3"
        />
      </g>
      <g fill="currentColor" fontSize="16" fontWeight="600">
        <text x="12" y="128">
          Granüllü ER
        </text>
        <text x="208" y="58">
          Golgi
        </text>
        <text x="12" y="192">
          Kesecik
        </text>
        <text x="190" y="215">
          Hücre zarı
        </text>
        <text x="164" y="269">
          Hücre dışı
        </text>
      </g>
    </svg>
  );
}
export default function SecretionFigure({
  reference = false,
}: {
  reference?: boolean;
}) {
  const [index, set] = useState(0);
  const [blocked, block] = useState(false);
  const state = secretionAt(index, blocked);
  return (
    <figure className="protein-journey">
      <figcaption>{secretionTitle}</figcaption>
      {reference ? (
        <>
          <Section index={end} blocked={false} />
          <p>{secretionSteps.join(" → ")}</p>
          <p>
            Ekzositozda kesecik zarı hücre zarına katılır. Kaynaşma durursa ürün
            kapalı kesecikte kalır.
          </p>
        </>
      ) : (
        <>
          <Section index={index} blocked={blocked} />
          <div role="status" aria-atomic="true">
            <strong>
              {index + 1}/{end + 1} · {state.name}
            </strong>
            <p>{state.explanation}</p>
          </div>
          <div className="protein-actions">
            <button
              type="button"
              className="secondary"
              disabled={!index}
              onClick={() => set(index - 1)}
            >
              Geri
            </button>
            <button
              type="button"
              className="primary"
              onClick={() => set(index === end ? 0 : index + 1)}
            >
              {index === end ? "Başa dön" : "İleri"}
            </button>
          </div>
          <button
            type="button"
            className="secondary secretion-gate"
            aria-pressed={blocked}
            onClick={() => block((value) => !value)}
          >
            Son kaynaşmayı engelle
          </button>
          <p>
            {blocked
              ? "Engel etkin. Kaldırmak için düğmeye tekrar bas."
              : "Yıldız tek bir salgı proteinini gösteriyor."}{" "}
            Boyutlar temsilî.
          </p>
        </>
      )}
    </figure>
  );
}
