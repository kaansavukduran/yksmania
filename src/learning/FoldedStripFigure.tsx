import { useState } from "react";
import { lastFold, layers, readStrip, ribbon, scaleStep } from "./foldedStrip";
import { FoldStack, MarkedStrip } from "./PaperStrip";
import "./foldedStrip.css";

function RibbonTask() {
  const [answer, setAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  return <div className="ribbon-task">
    <p><strong>Özgün alıştırma</strong></p>
    <fieldset><legend>{ribbon.question}</legend>
      <div className="strip-controls">{ribbon.options.map((option, index) =>
        <button type="button" className="secondary" key={index} aria-pressed={answer === index}
          onClick={() => { setAnswer(index); setChecked(false); }}>{option.label}</button>
      )}</div>
    </fieldset>
    <button type="button" className="primary" disabled={answer === null} onClick={() => setChecked(true)}>Yanıtımı kontrol et</button>
    <div role="status" aria-atomic="true">
      {checked && answer !== null && <p><strong>{answer === ribbon.correct ? "Doğru." : "Yeniden incele."}</strong> {ribbon.options[answer].why}</p>}
    </div>
  </div>;
}

function FindPoint({ folds }: { folds: number }) {
  const [painted, setPainted] = useState(1);
  const [marker, setMarker] = useState(0);
  const [checked, setChecked] = useState(false);
  const view = readStrip(folds, painted, marker);
  function move(value: number) {
    setMarker(value);
    setChecked(false);
  }
  return <div className="strip-ruler">
    <p aria-live="polite">{view.parts} eş parçanın {painted} tanesi boyalı. Kesir <strong>{view.fraction}</strong>.</p>
    <div className="strip-controls">
      <button type="button" className="secondary" disabled={painted === 1}
        onClick={() => { setPainted(painted - 1); setChecked(false); }}>Bir parçayı sil</button>
      <button type="button" className="secondary" disabled={painted === view.parts}
        onClick={() => { setPainted(painted + 1); setChecked(false); }}>Bir parça boya</button>
    </div>
    <MarkedStrip view={view} checked={checked} />
    <label>Sayı doğrusundaki işaret · <b>{view.guess}</b>
      <input type="range" min={0} max={1000} step={scaleStep} value={marker}
        aria-label="Sayı doğrusundaki işaret" aria-valuetext={view.guess}
        onChange={e => move(Number(e.currentTarget.value))} />
    </label>
    <p>İşareti boyalı ucun altına getir. Her küçük aralık 0,025 birimdir.</p>
    <div className="strip-controls">
      <button type="button" className="secondary" disabled={!marker} onClick={() => move(marker - scaleStep)}>0,025 azalt</button>
      <button type="button" className="secondary" disabled={marker === 1000} onClick={() => move(marker + scaleStep)}>0,025 artır</button>
      <button type="button" className="primary" onClick={() => setChecked(true)}>Eşleşmeyi kontrol et</button>
    </div>
    <div role="status" aria-atomic="true">
      {checked && <p><strong>{view.comparison === 0 ? "Aynı noktada." : "Yeniden dene."}</strong> {view.note}</p>}
    </div>
  </div>;
}

function FoldPaper() {
  const [folds, setFolds] = useState(0);
  const [open, setOpen] = useState(false);
  return <>
    {open ? <FindPoint folds={folds} /> : <>
      <FoldStack folds={folds} />
      <p aria-live="polite">{folds === 0 ? "Bir bütün şeritle başla." : `${folds} katlama sonunda ${layers(folds)} katman üst üste geldi.`}</p>
      <div className="strip-controls">
        <button type="button" className="primary" disabled={folds === lastFold} onClick={() => setFolds(folds + 1)}>İkiye katla</button>
        <button type="button" className="secondary" disabled={folds === 0} onClick={() => setOpen(true)}>Aç ve boya</button>
      </div>
    </>}
    <button type="button" className="secondary" disabled={folds === 0}
      onClick={() => { setOpen(false); setFolds(0); }}>Yeni şerit</button>
  </>;
}

function Worked() {
  return <>
    <FoldStack folds={3} />
    <p>Üç kez ikiye katla. 2 × 2 × 2 = 8 katman oluşur. Açınca 8 eş parça görürsün.</p>
    {[readStrip(3, 2, 250), readStrip(3, 7, 875)].map(view => <div key={view.fraction}>
      <MarkedStrip view={view} checked />
      <p>{view.note}</p>
    </div>)}
  </>;
}

export default function FoldedStripFigure({ reference = false }: { reference?: boolean }) {
  return <figure className="folded-strip">
    <figcaption>Kat iziyle sayı doğrusundaki işareti karşılaştır.</figcaption>
    {reference ? <Worked /> : <><FoldPaper /><RibbonTask /></>}
  </figure>;
}
