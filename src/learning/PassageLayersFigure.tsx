import { useState } from "react";
import { inspectPassage, methods, modes, passageLines, passages, type Method, type Mode, type Passage } from "./passageLayers";
import { PassageReader } from "./PassageReader";
import "./passageLayers.css";

function WorkedParagraph({ passage }: { passage: Passage }) {
  return <div className="passage-example">
    <p><strong>{passage.title} · {passage.mode}</strong></p>
    <p>{passageLines(passage, 0).map((sentence, index) => <span key={sentence}>
      {index === passage.supportIndex ? <mark>{sentence}</mark> : sentence}{" "}
    </span>)}</p>
    <PassageReader passage={passage} line={passage.supportIndex} version={0} />
    <p>{passage.purpose}</p>
    <p><strong>{passage.versions[0].method}.</strong> {passage.versions[0].reason}</p>
    <p><strong>Diğer destek cümlesi</strong> · “{passage.versions[1].sentence}”</p>
    <p><strong>{passage.versions[1].method}.</strong> {passage.versions[1].reason}</p>
  </div>;
}

function ReadParagraph({ passage }: { passage: Passage }) {
  const [version, setVersion] = useState<0 | 1>(0);
  const [mode, setMode] = useState<Mode | null>(null);
  const [line, setLine] = useState<number | null>(null);
  const [method, setMethod] = useState<Method | null>(null);
  const [checked, setChecked] = useState(false);
  const feedback = checked && mode && line !== null && method ? inspectPassage(passage, version, mode, line, method) : null;
  function switchSupport() {
    setVersion(version === 0 ? 1 : 0);
    setLine(null);
    setMethod(null);
    setChecked(false);
  }

  return <>
    <fieldset><legend>Parçada düşünceyi somutlaştıran cümleyi seç</legend>
      <div className="passage-lines">
        {passageLines(passage, version).map((sentence, i) => <button key={i} type="button" className="secondary"
          aria-pressed={i === line} onClick={() => { setLine(i); setChecked(false); }}>
          <span aria-hidden="true">{i + 1}</span>{sentence}
        </button>)}
      </div>
    </fieldset>
    <PassageReader passage={passage} version={version} line={line} />
    <button type="button" className="secondary" onClick={switchSupport}>
      {version === 0 ? "Destek cümlesini değiştir" : "Önceki desteği geri getir"}
    </button>
    <fieldset><legend>Parçanın bütününde hangi anlatım biçimi baskın?</legend>
      <div className="passage-options">{modes.map(option => <button type="button" key={option} className="secondary"
        aria-pressed={mode === option} onClick={() => { setMode(option); setChecked(false); }}>{option}</button>)}</div>
    </fieldset>
    <fieldset><legend>Seçtiğin cümle düşünceyi nasıl geliştiriyor?</legend>
      <div className="passage-options">{methods.map(option => <button type="button" key={option} className="secondary"
        aria-pressed={method === option} onClick={() => { setMethod(option); setChecked(false); }}>{option}</button>)}</div>
    </fieldset>
    <div className="passage-options">
      <button type="button" className="primary" disabled={!mode || line === null || !method}
        onClick={() => setChecked(true)}>Seçimlerimi kontrol et</button>
      <button type="button" className="secondary" onClick={() => {
        setLine(null); setMode(null); setMethod(null); setChecked(false);
      }}>Seçimleri temizle</button>
    </div>
    <div role="status" aria-atomic="true">
      {feedback && <p><strong>{feedback.correct ? mode + " ve " + method?.toLocaleLowerCase("tr-TR") : "Yeniden incele"}.</strong> {feedback.note}</p>}
      {feedback?.correct && version === 1 && <p>Destek cümlesi değişti. Yazarın amacı aynı kaldı.</p>}
    </div>
  </>;
}

export default function PassageLayersFigure({ reference = false }: { reference?: boolean }) {
  const [index, setIndex] = useState(0);
  return <figure className="passage-layers">
    <figcaption>Kütüphaneden iki metin</figcaption>
    {reference ? passages.map(passage => <WorkedParagraph key={passage.title} passage={passage} />) : <>
      <fieldset><legend>Bir metin seç</legend>
        <div className="passage-options">{passages.map((passage, i) => <button type="button" key={passage.title}
          className="secondary" aria-pressed={index === i} onClick={() => setIndex(i)}>{passage.title}</button>)}</div>
      </fieldset>
      <ReadParagraph key={index} passage={passages[index]} />
    </>}
  </figure>;
}
