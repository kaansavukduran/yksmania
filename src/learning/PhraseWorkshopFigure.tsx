import { useState } from "react";
import { PhraseBench } from "./PhraseBench";
import { containers, describePhrase, exercises, inspectPhrase, type Container, type PhraseView, type Target, type Topic } from "./phraseWorkshop";
import "./phraseWorkshop.css";

function Reading({ view }: { view: PhraseView }) {
  return <>
    <PhraseBench view={view} />
    <p className="phrase-words">{view.words.map((word, index) => <span key={word}>
      {index !== 0 && " "}
      {index === view.adjectiveIndex ? <mark>{word}</mark> : index === view.qualifiedIndex ? <u>{word}</u> : word}
    </span>)}</p>
    <p>{view.adjectiveReason} Sıfat {view.adjectiveIndex + 1}. sırada, nitelediği ad {view.qualifiedIndex + 1}. sırada.</p>
    <p><strong>{view.ownerLink}</strong></p>
    <p>{view.ownerReason}</p>
  </>;
}

function Transfer({ topic }: { topic: Topic }) {
  const [answer, setAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const task = exercises[topic];
  const result = checked && answer !== null ? inspectPhrase(topic, answer) : null;
  return <div className="phrase-transfer">
    <fieldset><legend>{task.prompt}</legend>
      <div className="phrase-options">{task.options.map((option, i) =>
        <button type="button" className="secondary" key={option.text} aria-pressed={answer === i}
          onClick={() => { setAnswer(i); setChecked(false); }}>{option.text}</button>
      )}</div>
    </fieldset>
    <button type="button" className="primary" disabled={answer === null} onClick={() => setChecked(true)}>Yanıtımı kontrol et</button>
    <div role="status" aria-atomic="true">
      {result && <p><strong>{result.correct ? "Doğru." : "Yeniden incele."}</strong> {result.note}</p>}
    </div>
  </div>;
}

function PhraseWorkshop({ topic, reference }: { topic: Topic; reference?: boolean }) {
  const [container, setContainer] = useState<Container>("box");
  const [target, setTarget] = useState<Target>(topic === "noun" ? "lid" : "container");
  const view = describePhrase(container, target);
  const noun = topic === "noun";
  return <figure className="phrase-workshop">
    <figcaption>{noun ? "Kapağın ait olduğu bütünü bul" : "Rengi belirtilen parçayı bul"}</figcaption>
    {reference ? <>
      {[describePhrase("box", "lid"), noun ? describePhrase("basket", "lid") : describePhrase("box", "container")].map(item =>
        <div key={item.phrase} className="phrase-worked"><Reading view={item} /></div>)}
    </> : <>
      <fieldset><legend>Neyin kapağı?</legend>
        <div className="phrase-options">{(["box", "basket"] as const).map(key =>
          <button type="button" className="secondary" key={key} aria-pressed={container === key}
            onClick={() => setContainer(key)}>{containers[key].initial}</button>)}</div>
      </fieldset>
      <fieldset><legend>“Mavi” sözünü hangi adın önüne taşıyacaksın?</legend>
        <div className="phrase-options">
          <button type="button" className="secondary" aria-pressed={target === "container"}
            onClick={() => setTarget("container")}>{containers[container].initial} önüne</button>
          <button type="button" className="secondary" aria-pressed={target === "lid"}
            onClick={() => setTarget("lid")}>Kapağın önüne</button>
        </div>
      </fieldset>
      <div aria-live="polite" aria-atomic="true"><Reading view={view} /></div>
      <Transfer topic={topic} />
    </>}
  </figure>;
}

export function NounPhraseFigure({ reference }: { reference?: boolean }) {
  return <PhraseWorkshop topic="noun" reference={reference} />;
}

export function AdjectivePhraseFigure({ reference }: { reference?: boolean }) {
  return <PhraseWorkshop topic="adjective" reference={reference} />;
}
