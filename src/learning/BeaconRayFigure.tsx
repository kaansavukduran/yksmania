import { useState } from "react";
import { BeaconMap } from "./BeaconMap";
import { beaconRay, coordinate, crossingQuestion, paths, startPair, type BeaconView, type Path } from "./beaconRay";
import "./beaconRay.css";

function Reading({ view }: { view: BeaconView }) {
  const { angle, ab } = view;
  const size = (n: number) => Number.isInteger(n) ? "= " + n : "≈ " + n.toFixed(1).replace(".", ",");
  return <div className="beacon-reading">
    <p><strong>{view.outcome}</strong> {view.explanation}</p>
    <p>|AB| {size(ab)} birim. {angle === null ? "Açı için A’dan iki yön belirlenmeli."
      : <>m(∠BAF) {size(angle)}°. {angle === 180 ? "Kollar zıt yönlü." : angle === 0 ? "Kollar aynı yönde." : "Kesikli çizgi A’dan F’ye yönü gösterir."}</>}</p>
  </div>;
}

function WorkedBeacon() {
  const { A, B } = startPair;
  return <figure className="beacon-ray" data-mode="sheet">
    <figcaption>A ile B yer değiştirince ışın yön değiştirir</figcaption>
    <p>Mavi daire A, turuncu kare B. Fener F(2, 2) noktasında. Her kare bir birim.</p>
    <div className="beacon-pair">
      {[beaconRay(A, B, "ray"), beaconRay(B, A, "ray")].map(view => <div key={view.A.x}>
        <strong>A{coordinate(view.A)} · B{coordinate(view.B)}</strong>
        <BeaconMap view={view} /><Reading view={view} />
      </div>)}
    </div>
    <p>AB doğrusu iki yöne de uzanır. İki çizimde de F bu doğru üzerindedir. [AB] parçasının uçları (0, 2) ve (1, 2) olduğu için F parçanın dışında kalır.</p>
  </figure>;
}

function Crossing() {
  const [answer, choose] = useState<number>();
  const [checked, check] = useState(false);
  return <div className="beacon-crossing">
    <fieldset>
      <legend>{crossingQuestion.prompt}</legend>
      {crossingQuestion.options.map(({ text }, i) => <button key={text} type="button" className="secondary"
        aria-pressed={answer === i} onClick={() => { choose(i); check(false); }}>{text}</button>)}
    </fieldset>
    <button type="button" disabled={answer === undefined || checked} onClick={() => check(true)}>İskeleleri kontrol et</button>
    <p role="status">{checked && answer !== undefined && <>
      <strong>{answer === crossingQuestion.correct ? "Doğru." : "Tekrar dene."}</strong> {crossingQuestion.options[answer].why}
    </>}</p>
  </div>;
}

export default function BeaconRayFigure({ reference = false }: { reference?: boolean }) {
  const [pair, setPair] = useState(startPair);
  const [path, setPath] = useState<Path>("ray");
  if (reference) return <WorkedBeacon />;
  const { A, B } = pair;
  const view = beaconRay(A, B, path);
  return <figure className="beacon-ray" data-mode="lesson">
    <figcaption>A ve B’yi taşı. Fener F(2, 2) noktasında sabit.</figcaption>
    <div role="group" aria-label="Çizimi seç">
      {(["line", "ray", "segment"] as const).map(kind => <button type="button" key={kind}
        className="secondary" aria-pressed={path === kind} onClick={() => setPath(kind)}>{paths[kind]}</button>)}
    </div>
    <div className="beacon-pair">
      <div>
        <BeaconMap view={view} />
        <button type="button" className="secondary" onClick={() => setPair({ A: B, B: A })}>A ile B’yi değiştir</button>
        <div aria-live="polite" aria-atomic="true"><Reading view={view} /></div>
      </div>
      <div>
        {(["A", "B"] as const).map(key => <fieldset key={key}>
          <legend>{key === "A" ? "● Mavi daire" : "■ Turuncu kare"} · {key}{coordinate(pair[key])}</legend>
          {(["x", "y"] as const).map(axis => {
            const label = key + (axis === "x" ? " yatay konumu" : " düşey konumu");
            return <label key={axis}>{label} · {pair[key][axis]}
              <input type="range" aria-label={label} min={0} max={4} value={pair[key][axis]}
                onChange={e => setPair({ ...pair, [key]: { ...pair[key], [axis]: e.currentTarget.valueAsNumber } })} />
            </label>;
          })}
        </fieldset>)}
        <button type="button" className="secondary" onClick={() => { setPair(startPair); setPath("ray"); }}>İlk çizime dön</button>
      </div>
    </div>
    <Crossing />
  </figure>;
}
