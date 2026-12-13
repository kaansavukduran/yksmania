import { useId, useState } from "react";
import { features, featureIds, geometry, type Feature } from "./cellSection";
import "./cellSection.css";

function Cutaway({
  animal,
  angle,
  gap,
  feature,
  choose,
}: {
  animal: boolean;
  angle: number;
  gap: number;
  feature: Feature;
  choose?: (part: Feature) => void;
}) {
  const id = useId();
  const { grains, dna, nucleus, center } = geometry(animal, angle, gap);
  const color = (key: Feature) => (key === feature ? 1 : 0.78);
  const name = animal ? "Hayvan hücresi" : "Bakteri";
  const location = animal
    ? "Ana DNA çekirdek zarıyla çevrili."
    : "Nükleoit çevresinde çekirdek zarı yok.";
  const detail =
    feature === "envelope"
      ? animal
        ? "Çekirdek zarı var"
        : "Çekirdek zarı yok"
      : feature === "dna"
        ? animal
          ? "Çekirdekte"
          : "Nükleoitte"
        : features[feature][0] + " var";
  return (
    <div>
      <strong>{name}</strong>
      <svg
        viewBox="0 0 240 246"
        role="img"
        aria-label={
          name +
          ". " +
          location +
          " Hücre zarı dış sınır. Noktalar ribozomları, kıvrımlı çizgi DNA’yı gösterir."
        }
      >
        <defs>
          <linearGradient id={id + "-shell"}>
            <stop stopColor="#227168" />
            <stop offset=".32" stopColor="#69c1b0" />
            <stop offset=".8" stopColor="#398785" />
            <stop offset="1" stopColor="#135254" />
          </linearGradient>
          <radialGradient id={id + "-fluid"} cx=".39" cy=".33" r=".7">
            <stop stopColor="#f4fff1" />
            <stop offset="1" stopColor="#a5ded2" />
          </radialGradient>
          <radialGradient id={id + "-grain"} cx=".28" cy=".3" r=".77">
            <stop stopColor="#ffda82" />
            <stop offset="1" stopColor="#942905" />
          </radialGradient>
        </defs>
        <rect width="240" height="246" rx="16" fill="#edf3f4" />
        <ellipse
          cx="120"
          cy="224"
          rx="79"
          ry="11"
          fill="#284b4d"
          opacity=".1"
        />
        <g data-part="membrane" onClick={() => choose?.("membrane")}>
          <path
            d="M22 145a98 84 0 0 0 196 0Z"
            fill={"url(#" + id + "-shell)"}
            stroke="#0b4c48"
            strokeWidth="2"
          />
          <ellipse
            cx="120"
            cy="145"
            rx="96"
            ry="60"
            fill={"url(#" + id + "-fluid)"}
            stroke={feature === "membrane" ? "#0b5047" : "#418681"}
            strokeWidth={feature === "membrane" ? 7 : 3}
          />
          <ellipse
            cx="120"
            cy="145"
            rx="91"
            ry="56"
            fill="none"
            stroke="#fff"
            opacity=".8"
          />
        </g>
        {gap > 0 && (
          <g stroke="#486d74" strokeDasharray="3 4" strokeWidth="1.5">
            {grains.map(([x, y], i) => (
              <path
                key={i}
                d={
                  "M" +
                  x +
                  " " +
                  y +
                  "v" +
                  gap * 0.36 * Math.sqrt(1 - 0.62 ** 2)
                }
              />
            ))}
            <path
              d={
                "M" +
                center.join(" ") +
                "v" +
                gap * 1.21 * Math.sqrt(1 - 0.62 ** 2)
              }
            />
          </g>
        )}
        {nucleus && (
          <g
            transform={"translate(" + nucleus.join(" ") + ")"}
            data-part="envelope"
            opacity={color("envelope")}
            onClick={() => choose?.("envelope")}
          >
            <path d="M-36 0a36 30 0 0 0 72 0Z" fill="#9376af" />
            <ellipse
              rx="36"
              ry="23"
              fill="#eadffc"
              stroke="#56376e"
              strokeWidth="2"
            />
            <ellipse
              rx="32"
              ry="20"
              fill="none"
              stroke="#765793"
              strokeWidth="1.7"
            />
          </g>
        )}
        <g
          data-part="ribosome"
          opacity={color("ribosome")}
          onClick={() => choose?.("ribosome")}
        >
          {grains.map(([x, y], i) => (
            <circle
              key={i}
              r={feature === "ribosome" ? 5 : 4}
              cx={x}
              cy={y}
              fill={"url(#" + id + "-grain)"}
              stroke="#822409"
              strokeWidth="1.4"
            />
          ))}
        </g>
        <g data-part="dna" onClick={() => choose?.("dna")}>
          <polyline
            points={dna.map((p) => p.join(",")).join(" ")}
            stroke="#303272"
            strokeWidth={feature === "dna" ? 3 : 2}
            fill="none"
            strokeLinejoin="round"
          />
        </g>
      </svg>
      <span>{detail}</span>
    </div>
  );
}

export default function CellSectionFigure({
  reference = false,
}: {
  reference?: boolean;
}) {
  const [angle, turn] = useState(0);
  const [gap, split] = useState(0);
  const [feature, choose] = useState<Feature>("envelope");
  const [guess, pick] = useState<boolean>();
  return (
    <figure className="cell-section">
      <figcaption>
        Bir bakteriyi tipik bir hayvan hücresiyle karşılaştır
      </figcaption>
      <p>
        Yeşil kenar hücre zarı, turuncu noktalar ribozom, kıvrımlı çizgi DNA.
        Mor çift çizgi çekirdek zarını gösterir.
      </p>
      {!reference && (
        <fieldset>
          <legend>İzlemek istediğin yapı</legend>
          {featureIds.map((key) => (
            <button
              type="button"
              key={key}
              className="secondary"
              aria-pressed={feature === key}
              onClick={() => choose(key)}
            >
              {features[key][0]}
            </button>
          ))}
        </fieldset>
      )}
      <div className="cell-pair">
        {[false, true].map((animal) => (
          <Cutaway
            key={String(animal)}
            {...{ animal, angle, gap, feature }}
            choose={reference ? undefined : choose}
          />
        ))}
      </div>
      <p role="status" aria-atomic="true">
        {features[feature][1]}
      </p>
      {!reference && (
        <>
          <label>
            Kesiti döndür · {angle}°
            <input
              type="range"
              step={5}
              min={0}
              max={360}
              value={angle}
              onChange={(e) => turn(e.currentTarget.valueAsNumber)}
            />
          </label>
          <label>
            Parçaları ayır · %{gap}
            <input
              type="range"
              step={5}
              min={0}
              max={100}
              value={gap}
              onChange={(e) => split(e.currentTarget.valueAsNumber)}
            />
          </label>
          <button
            type="button"
            className="text-button"
            onClick={() => {
              turn(0);
              split(0);
              choose("envelope");
              pick(undefined);
            }}
          >
            Başlangıca dön
          </button>
        </>
      )}
      <p>
        Şema yalnız seçili yapıları gösterir. Boyutlar ve tanecik sayıları
        temsilîdir. Parçaların ayrılması çizimi okumayı kolaylaştırır. Hücrede
        böyle bir ayrılma gerçekleşmez.
      </p>
      {!reference && (
        <fieldset>
          <legend>
            Ribozom gördüğünde hücrenin ökaryot olduğuna karar verebilir misin?
          </legend>
          {[true, false].map((value) => (
            <button
              type="button"
              key={String(value)}
              className="secondary"
              aria-pressed={guess === value}
              onClick={() => {
                pick(value);
                choose("ribosome");
              }}
            >
              {value ? "Evet" : "Hayır"}
            </button>
          ))}
          {guess !== undefined && (
            <p role="status">
              {guess
                ? "İki kesitte de turuncu tanecikler var. Bakteride hangisine karşılık geliyorlar?"
                : "Doğru. Ribozom iki hücrede de var. Ayırt etmek için çekirdek zarına bak."}
            </p>
          )}
        </fieldset>
      )}
    </figure>
  );
}
