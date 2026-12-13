import { useState } from "react";
import { AlgebraTileBoard } from "./AlgebraTileBoard";
import { barCount, newPuzzle, scales, tileLayout, units, type Layout } from "./algebraTiles";
import "./algebraTiles.css";

function Arrangement({ layout }: { layout: Layout }) {
  const { right, below, corner, identity, area, frameArea, x, width, height } = layout;
  return <div className="algebra-arrangement">
    <p><strong>{layout.target}</strong> · Sağda {right}, altta {below} uzun karo.</p>
    <AlgebraTileBoard layout={layout} />
    <div aria-live="polite" aria-atomic="true">
      <p>{right} + {below} = {barCount} uzun karo. Köşeye {right} × {below} = {corner} birim kare gerekiyor.</p>
      <p>{layout.feedback}</p>
      {identity && <p><strong>{identity}</strong></p>}
      <p>x = {x} için karoların toplam alanı {area} birimkare. Çerçevenin alanı {width} × {height} = {frameArea} birimkare.</p>
    </div>
  </div>;
}

function Transfer() {
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  return <div className="algebra-challenge">
    <p><strong>Özgün alıştırma</strong></p>
    <fieldset><legend>{newPuzzle.question}</legend>
      <div className="algebra-actions">{newPuzzle.choices.map((answer, i) =>
        <button key={answer.label} type="button" className="secondary" aria-pressed={choice === i}
          onClick={() => { setChoice(i); setChecked(false); }}>{answer.label}</button>)}</div>
    </fieldset>
    <button type="button" className="primary" disabled={choice === null} onClick={() => setChecked(true)}>Yanıtımı kontrol et</button>
    <div role="status" aria-atomic="true">{checked && choice !== null && <p>
      <strong>{choice === newPuzzle.correct ? "Doğru." : "Yeniden incele."}</strong> {newPuzzle.choices[choice].why}
    </p>}</div>
  </div>;
}

function Arrange() {
  const [right, setRight] = useState(4);
  const [stock, setStock] = useState(15);
  const [x, setX] = useState(4);
  return <>
    <fieldset><legend>8 uzun karoya kaç birim kare ekleyelim?</legend>
      <div className="algebra-actions">{units.map(n =>
        <button key={n} type="button" className="secondary" aria-pressed={n === stock}
          onClick={() => setStock(n)}>{n} birim kare</button>)}</div>
    </fieldset>
    <fieldset><legend>En dıştaki uzun karoyu döndür ve taşı</legend>
      <div className="algebra-actions">
        <button type="button" className="secondary" disabled={right === 1} onClick={() => setRight(right - 1)}>Sağdan alta</button>
        <button type="button" className="secondary" disabled={right === barCount - 1} onClick={() => setRight(right + 1)}>Alttan sağa</button>
      </div>
    </fieldset>
    <Arrangement layout={tileLayout(right, stock, x)} />
    <fieldset><legend>Aynı dizilişi başka bir x değeriyle dene</legend>
      <div className="algebra-actions">{scales.map(n =>
        <button key={n} type="button" className="secondary" aria-pressed={n === x}
          onClick={() => setX(n)}>x = {n}</button>)}</div>
    </fieldset>
    <Transfer />
  </>;
}

export default function AlgebraTilesFigure({ reference = false }: { reference?: boolean }) {
  return <figure className="algebra-tiles">
    <figcaption>Büyük kare x², her uzun karo x, her küçük kare 1 birimkare yer kaplar.</figcaption>
    {reference ? <>
      <h3>Bir kare eksik</h3>
      <Arrangement layout={tileLayout(4, 15, 4)} />
      <h3>Aynı parçalarla dikdörtgen</h3>
      <Arrangement layout={tileLayout(3, 15, 4)} />
      <h3>Bir kare ekle, karoyu tekrar sağa taşı</h3>
      <Arrangement layout={tileLayout(4, 16, 4)} />
    </> : <Arrange />}
  </figure>;
}
