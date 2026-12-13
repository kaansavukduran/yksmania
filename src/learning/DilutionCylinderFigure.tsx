import { useState } from "react";
import {
  aliquotMl,
  cylinderReading,
  dilutionCylinderTitle,
  ethanolMl,
  firstMl,
  lastMl,
  meniscusY,
  referenceMl,
  volumeStep,
  volumeText,
} from "./dilutionCylinder";
import "./dilutionCylinder.css";

function Cylinder({
  x,
  volume,
  name,
}: {
  x: number;
  volume: number;
  name: string;
}) {
  const y = meniscusY(volume);
  return (
    <g transform={`translate(${x} 0)`}>
      <path
        d="M-36 187l10-5h51l11 5v5h-72z"
        fill="#819895"
        stroke="#475f61"
        strokeWidth="1.3"
      />
      <rect
        x="-13"
        y="171"
        width="26"
        height="13"
        rx="3"
        fill="#a9bfba"
        stroke="#516a6a"
      />
      <path
        d="M-27 26q27-4 54 0v145q0 5-5 5h-44q-5 0-5-5z"
        fill="#f7faed"
        stroke="#66817e"
        strokeWidth="2"
      />
      <path
        data-volume={volume}
        data-meniscus={y}
        d={`M-26 ${y - 2}Q0 ${y + 2} 26 ${y - 2}V170q0 3-4 3h-44q-4 0-4-3Z`}
        fill="#a5d3d3"
      />
      <path
        d={`M-26 ${y - 2}Q0 ${y + 2} 26 ${y - 2}`}
        stroke="#246572"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M-21 35v132"
        stroke="#ffffff"
        strokeWidth="2"
        strokeOpacity=".67"
      />
      {Array.from({ length: 13 }, (_, i) => (
        <line
          key={i}
          x1={14 + (i % 4 === 0 ? 0 : 7)}
          x2="25"
          y1={meniscusY(25 * i)}
          y2={meniscusY(25 * i)}
          stroke="#455e63"
          strokeWidth={i % 4 === 0 ? 1.7 : 1}
        />
      ))}
      <path
        d="M-32 25q4-4 13-3h40l9 2"
        fill="none"
        stroke="#617b77"
        strokeWidth="2"
      />
      <text
        x="0"
        y="213"
        fontSize="16"
        textAnchor="middle"
        fill="#203e42"
        fontWeight="700"
      >
        {name}
      </text>
    </g>
  );
}
export function CylinderPair({ finalMl }: { finalMl: number }) {
  const b = cylinderReading(finalMl);
  return (
    <svg
      role="img"
      viewBox="0 0 350 227"
      aria-label={`A’nın son hacmi 100 mL, B’ninki ${finalMl} mL. İki kabın her birinde 30 mL saf etanol eşdeğeri var.`}
    >
      <rect width="350" height="227" rx="12" fill="#f0f1e5" />
      <Cylinder x={96} volume={referenceMl} name="A" />
      <Cylinder x={248} volume={b.finalMl} name="B" />
      <g fill="#314b4b" textAnchor="middle" fontSize="13" fontWeight="650">
        <text x="171" y="26">
          mL
        </text>
        {[0, 100, 200, 300].map((v) => (
          <g key={v}>
            <line
              x1="133"
              x2="150"
              y1={meniscusY(v)}
              y2={meniscusY(v)}
              stroke="#99aaa0"
              strokeWidth="1.2"
            />
            <line
              x1="192"
              x2="209"
              y1={meniscusY(v)}
              y2={meniscusY(v)}
              stroke="#99aaa0"
              strokeWidth="1.2"
            />
            <text x="171" y={meniscusY(v) + 4}>
              {v}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
export function SampleGauge({ finalMl }: { finalMl: number }) {
  const examples = [cylinderReading(referenceMl), cylinderReading(finalMl)];
  return (
    <svg
      role="img"
      viewBox="0 0 350 111"
      aria-label={`25 mL örnekte saf etanol eşdeğeri. A’da 7,5 mL, B’de ${volumeText(examples[1].equivalentMl)} mL.`}
    >
      <rect width="350" height="111" rx="10" fill="#f0f1e5" />
      {examples.map((r, i) => {
        const y = 23 + 33 * i;
        const x = 66 + 24 * r.equivalentMl;
        return (
          <g key={i}>
            <text
              x="29"
              y={y + 8}
              fill="#314b4b"
              fontWeight="700"
              fontSize="16"
            >
              {i === 0 ? "A" : "B"}
            </text>
            <rect
              x="61"
              y={y - 6}
              width="249"
              height="16"
              rx="5"
              fill="#d7dfd3"
              stroke="#61756a"
            />
            <path d={`M66 ${y}h240`} stroke="#99aaa0" strokeWidth="2" />
            {Array.from({ length: 11 }, (_, j) => (
              <line
                key={j}
                x1={66 + j * 24}
                x2={66 + j * 24}
                y1={y + 3}
                y2={y + 7}
                stroke="#55675c"
              />
            ))}
            <path
              data-sample-ml={r.equivalentMl}
              transform={`translate(${x} ${y})`}
              d="M-4 -4h8l-4 8z"
              fill={i ? "#984426" : "#25616a"}
            />
          </g>
        );
      })}
      <g textAnchor="middle" fontSize="14" fill="#314b4b">
        {[0, 5, 10].map((t) => (
          <text key={t} x={66 + t * 24} y="94">
            {t} mL
          </text>
        ))}
      </g>
    </svg>
  );
}
export function DilutionCylinderFigure({ reference }: { reference?: boolean }) {
  const [target, setTarget] = useState(150),
    [checked, setChecked] = useState(false),
    [aliquots, setAliquots] = useState(false);
  const b = cylinderReading(reference ? 150 : target);
  const a = cylinderReading(referenceMl);
  const showSample = reference || aliquots;
  const change = (v: number) => {
    setTarget(v);
    setChecked(false);
  };
  return (
    <figure
      className="dilution-cylinder"
      data-mode={reference ? "solved" : "try"}
    >
      <figcaption>
        {dilutionCylinderTitle}
        {reference ? " · çözümlü kayıt" : ""}
      </figcaption>
      <p>
        A her deneyde 100 mL’ye tamamlanır.{" "}
        {reference
          ? "Bu örnekte B’nin son hacmi 150 mL."
          : "B’yi hazırlarken son hacim çizgisini sen seç."}{" "}
        Çizgiler arasındaki her aralık 25 mL’dir.
      </p>
      {!reference && (
        <label>
          B’nin son çözelti hacmi · {b.finalMl} mL
          <input
            type="range"
            min={firstMl}
            max={lastMl}
            step={volumeStep}
            value={target}
            aria-valuetext={b.finalMl + " mL"}
            onChange={(e) => change(Number(e.target.value))}
          />
        </label>
      )}
      {!reference && (
        <div className="dilution-targets" role="group" aria-label="B kabı için son hacim seç">
          {[referenceMl, 2 * referenceMl, 3 * referenceMl].map(ml =>
            <button key={ml} type="button" className="secondary" aria-pressed={target === ml}
              onClick={() => change(ml)}>{ml} mL</button>
          )}
        </div>
      )}
      <CylinderPair finalMl={b.finalMl} />
      <table>
        <caption>Kapların tamamında ölçülenler</caption>
        <thead>
          <tr>
            <th scope="col">Ölçü</th>
            <th scope="col">A</th>
            <th scope="col">B</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Başta saf etanol</th>
            <td>{ethanolMl} mL</td>
            <td>{ethanolMl} mL</td>
          </tr>
          <tr>
            <th scope="row">Son çözelti hacmi</th>
            <td>{a.finalMl} mL</td>
            <td>{b.finalMl} mL</td>
          </tr>
          <tr>
            <th scope="row">Hacimce yüzde</th>
            <td>%{volumeText(a.percent)}</td>
            <td>%{volumeText(b.percent)}</td>
          </tr>
        </tbody>
      </table>
      <p>
        B’nin etanol yüzdesini bulmak için 30 mL’yi {b.finalMl} mL’ye bölüp 100
        ile çarp. Sonuç %{volumeText(b.percent)}
        {(ethanolMl * 100) % b.finalMl === 0 ? "." : " (yaklaşık)."}
      </p>
      {!reference && (
        <button
          type="button"
          className="secondary"
          aria-expanded={aliquots}
          onClick={() => setAliquots(!aliquots)}
        >
          {aliquots
            ? "Örnek karşılaştırmasını kapat"
            : "25 mL örnekleri karşılaştır"}
        </button>
      )}
      {showSample && (
        <section aria-label="Eşit hacimli örnekler">
          <SampleGauge finalMl={b.finalMl} />
          <p>
            Her çözeltiden {aliquotMl} mL alınsaydı, A örneğinde{" "}
            {volumeText(a.equivalentMl)} mL, B örneğinde{" "}
            {volumeText(b.equivalentMl)} mL saf etanole eşdeğer miktar
            bulunurdu. Ondalıklı sonuçlar gerekirse iki basamağa yuvarlanır.
          </p>
        </section>
      )}
      {reference ? (
        <p>
          İki kap da 30 mL saf etanol ile hazırlandı. B’de aynı etanol miktarı
          daha büyük hacme yayıldığından eşit hacimli örneklerden A’nınki daha
          fazla etanol taşır.
        </p>
      ) : (
        <fieldset>
          <legend>Hedef etiketi tuttur</legend>
          <p>
            Hacimce %12 etanol etiketi taşıyacak B çözeltisinin son hacmini
            ayarla.
          </p>
          <button
            type="button"
            className="secondary"
            onClick={() => setChecked(true)}
          >
            Etiketi kontrol et
          </button>
          <p role="status">
            {checked &&
              (b.percent === 12
                ? "Doğru. 30 mL saf etanol 250 mL son çözeltide hacimce %12 eder."
                : b.percent > 12
                  ? "Şu anda %12’den daha derişik. Aynı etanolü daha büyük son hacme yaymayı dene."
                  : "Şu anda %12’den daha seyreltik. Daha küçük bir son hacim için yeni bir B hazırlamayı dene.")}
          </p>
        </fieldset>
      )}
    </figure>
  );
}
