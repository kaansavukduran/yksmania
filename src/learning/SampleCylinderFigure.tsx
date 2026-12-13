import { useState } from "react";
import {
  cylinderY,
  readSample,
  sampleStart,
  startingWater,
  workedSample,
} from "./sampleCylinder";
import "./sampleCylinder.css";

function Sample({ x, base, size }: { x: number; base: number; size: number }) {
  return (
    <g transform={"translate(" + x + " " + base + ") scale(" + size + ")"}>
      <path
        d="M-29 -10 Q-30 -21 -20 -29 L-5 -38 Q4 -42 15 -34 L28 -19 Q33 -8 22 -3 L9 0 H-13 Q-25 -2 -29 -10Z"
        fill="#98714c"
        stroke="#564732"
        strokeWidth="2"
      />
      <path
        d="M-19 -23 -6 -30 8 -27 M-4 -7 9 -10 17 -19"
        fill="none"
        stroke="#c99f71"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  );
}
export function CylinderBench({ sample }: { sample: typeof sampleStart }) {
  const m = readSample(sample);
  const y = m.surfaceY,
    bottom = cylinderY(0);
  const water = "M204 " + (y - 3) + " Q244 " + (y + 3) + " 284 " + (y - 3);
  return (
    <svg
      viewBox="0 0 380 244"
      role="img"
      aria-label={
        "Havadaki tartım " +
        sample.mass +
        " g. Dereceli kap " +
        m.level +
        " mL. " +
        (sample.immersed
          ? "Numune tamamen su altında."
          : "Başlangıçta yalnız su var.")
      }
    >
      <rect width="380" height="244" rx="12" fill="#f5f0e3" />
      <rect x="13" y="202" width="351" height="5" rx="2" fill="#a99d84" />
      <g>
        <rect x="25" y="185" width="18" height="17" rx="3" fill="#575e57" />
        <rect x="132" y="185" width="18" height="17" rx="3" fill="#575e57" />
        <path
          d="M28 124 Q28 118 35 118 H139 Q146 118 147 125 L156 186 Q157 191 150 191 H23 Q18 191 19 185Z"
          fill="#c5cbbf"
          stroke="#46574f"
          strokeWidth="2"
        />
        <rect x="62" y="107" width="51" height="12" fill="#6a776d" />
        <rect
          x="19"
          y="98"
          width="138"
          height="10"
          rx="4"
          fill="#dde0d3"
          stroke="#46574f"
          strokeWidth="2"
        />
        <Sample x={88} base={97} size={m.size} />
        <rect
          x="34"
          y="133"
          width="107"
          height="38"
          rx="4"
          fill="#e6edd8"
          stroke="#58655a"
          strokeWidth="2"
        />
        <text
          x="87"
          y="159"
          textAnchor="middle"
          fontSize="22"
          fontWeight="700"
          fill="#273d30"
        >
          {sample.mass} g
        </text>
      </g>
      <path
        d={
          "M203 31V" +
          bottom +
          "Q203 201 208 201H280Q285 201 285 " +
          bottom +
          "V31"
        }
        fill="#fdfcf4"
        stroke="#375f68"
        strokeWidth="2.5"
      />
      <path
        data-level={m.level}
        d={water + " V" + bottom + " H204Z"}
        fill="#aed9df"
      />
      {sample.immersed && <Sample x={244} base={bottom - 1} size={m.size} />}
      <path d={water} stroke="#226573" strokeWidth="2" fill="none" />
      <path
        d="M198 32h10 M280 32h10"
        fill="none"
        stroke="#375f68"
        strokeWidth="3"
      />
      {Array.from({ length: 21 }, (_, i) => i * 5).map((ml) => (
        <g key={ml}>
          <line
            x1={ml % 20 === 0 ? 267 : 276}
            x2="285"
            y1={cylinderY(ml)}
            y2={cylinderY(ml)}
            stroke="#375765"
            strokeWidth={ml % 20 === 0 ? 2 : 1}
          />
          {ml % 20 === 0 && (
            <text
              x="300"
              y={cylinderY(ml) + 5}
              fontSize="16"
              fontWeight="650"
              fill="#244450"
            >
              {ml}
            </text>
          )}
        </g>
      ))}
      <text x="300" y="22" fontSize="16" fontWeight="650" fill="#244450">
        mL
      </text>
      <text
        x="87"
        y="229"
        textAnchor="middle"
        fontSize="16"
        fontWeight="650"
        fill="#324137"
      >
        1. Tartım
      </text>
      <text
        x="244"
        y="229"
        textAnchor="middle"
        fontSize="16"
        fontWeight="650"
        fill="#324137"
      >
        2. Hacim ölçümü
      </text>
    </svg>
  );
}

const answers = [
  ["2,5 g/cm³", "Doğru. Seviye 20 mL yükseldi. 50 ÷ 20 = 2,5 g/cm³."],
  [
    "Yaklaşık 0,91 g/cm³",
    "50’yi 55’e böldün. 55 mL, başlangıçtaki suyu da içerir.",
  ],
  [
    "20 g/cm³",
    "20 mL seviye farkıdır. Özkütleyi bulmak için 50 gramı bu hacme böl.",
  ],
] as const;

export default function SampleCylinderFigure({
  reference,
}: {
  reference?: boolean;
}) {
  const [sample, set] = useState(sampleStart);
  const [answer, choose] = useState("");
  const shown = reference ? workedSample : sample;
  const m = readSample(shown);
  return (
    <figure
      className="sample-cylinder"
      data-mode={reference ? "solved" : "try"}
    >
      <figcaption>
        {reference
          ? "120 gramlık numunenin iki ölçümü"
          : "Önce tart, sonra suya batır"}
      </figcaption>
      <p>
        Solda numunenin havadaki tartım kaydı var. Sağdaki kap aynı numunenin
        hacmini ölçüyor. Küçük çizgiler arasında 5 mL bulunuyor.
      </p>
      <CylinderBench sample={shown} />
      {!reference && (
        <>
          <label>
            Numunenin kütlesi · {sample.mass} g
            <input
              type="range"
              min={60}
              max={180}
              step={20}
              value={sample.mass}
              aria-label="Numunenin kütlesi"
              aria-valuetext={sample.mass + " gram"}
              onChange={(e) =>
                set({ ...sample, mass: e.currentTarget.valueAsNumber })
              }
            />
          </label>
          <label>
            Numunenin hacmi · {sample.volume} cm³
            <input
              type="range"
              min={10}
              max={40}
              step={5}
              value={sample.volume}
              aria-label="Numunenin hacmi"
              aria-valuetext={sample.volume + " santimetreküp"}
              onChange={(e) =>
                set({ ...sample, volume: e.currentTarget.valueAsNumber })
              }
            />
          </label>
          <fieldset>
            <legend>Dereceli kapta hangi okumayı yapıyorsun?</legend>
            {[false, true].map((inside) => (
              <button
                key={String(inside)}
                className="secondary"
                type="button"
                aria-pressed={sample.immersed === inside}
                onClick={() => set({ ...sample, immersed: inside })}
              >
                {inside ? "Numuneyi suya batır" : "Başlangıç suyunu oku"}
              </button>
            ))}
          </fieldset>
        </>
      )}
      <div className="cylinder-reading" role="status" aria-atomic="true">
        {m.density === null ? (
          <p>
            İlk okuma {startingWater} mL. Numuneyi suya batır ve ikinci seviyeyi
            oku.
          </p>
        ) : (
          <>
            <p>
              Yer değiştiren su: {m.level} − {startingWater} = {m.displaced} mL.
              Numunenin hacmi {m.displaced} cm³.
            </p>
            <p>Özkütle: {m.equation}.</p>
            <p>
              K numunesi 80 g ve 20 cm³; özkütlesi 4 g/cm³.{" "}
              {m.comparison === 0
                ? "Ölçtüğün özkütle K ile aynı."
                : m.comparison === 1
                  ? "Ölçtüğün özkütle K’den büyük."
                  : "Ölçtüğün özkütle K’den küçük."}
            </p>
          </>
        )}
      </div>
      {reference ? (
        <p>
          120 g, K’nin kütlesinin 1,5 katı. 30 cm³ de K’nin hacminin 1,5 katı.
          İkisini aynı katsayıyla çarpmak oranı korudu.
        </p>
      ) : (
        <fieldset>
          <legend>Başka bir kapta</legend>
          <p>
            50 gramlık bir numune tamamen batınca su seviyesi 35 mL’den 55 mL’ye
            çıkıyor. Özkütlesi kaçtır?
          </p>
          {answers.map(([label]) => (
            <button
              key={label}
              className="secondary"
              type="button"
              aria-pressed={answer === label}
              onClick={() => choose(label)}
            >
              {label}
            </button>
          ))}
          <p role="status">
            {answers.find(([label]) => label === answer)?.[1]}
          </p>
        </fieldset>
      )}
    </figure>
  );
}
