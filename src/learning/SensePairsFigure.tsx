import { useState } from "react";
import { SenseBook } from "./SenseBook";
import { inspectPair, relations, sensePairs, teaAgain, type Relation, type Usage } from "./sensePairs";
import "./sensePairs.css";

function Sentence({ usage, selected, onChoose }: {
  usage: Usage; selected: string | null; onChoose?: (phrase: string) => void;
}) {
  const sentence = usage.before + usage.word + usage.after;
  const parts = [usage.word, ...usage.clues].sort((a, b) => sentence.indexOf(a) - sentence.indexOf(b));
  let offset = 0;
  return <p className="sense-sentence">{parts.map(part => {
    const start = sentence.indexOf(part);
    const preceding = sentence.slice(offset, start);
    offset = start + part.length;
    return <span key={part}>{preceding}{part === usage.word ? <mark>{part}</mark>
      : onChoose ? <button type="button" className="secondary" aria-pressed={selected === part}
        onClick={() => onChoose(part)}>{part}</button>
      : selected === part ? <strong>{part}</strong> : part}</span>;
  })}{sentence.slice(offset)}</p>;
}

function WorkedPairs() {
  return <>{sensePairs.map(pair => {
    const uses = [pair.left, pair.right];
    const evidence = uses.map(usage => usage.clues[usage.evidence]);
    return <div key={pair.word} className="sense-example">
      <SenseBook pair={pair} choices={evidence} guess={pair.relation} correct />
      <p><strong>{pair.word} · {relations[pair.relation]}</strong></p>
      <dl>
        {uses.map((usage, i) => <div key={usage.scene}>
          <dt><Sentence usage={usage} selected={evidence[i]} /></dt>
          <dd>{usage.meaning}</dd>
        </div>)}
      </dl>
      <p>{pair.why}</p>
      {pair.word === teaAgain.word && <p><b>{relations[teaAgain.relation]}.</b> “{teaAgain.right.before}{teaAgain.right.word}{teaAgain.right.after}” {teaAgain.why}</p>}
    </div>;
  })}</>;
}

function Compare({ index }: { index: number }) {
  const [alternate, setAlternate] = useState(false);
  const [left, setLeft] = useState<string | null>(null);
  const [right, setRight] = useState<string | null>(null);
  const [guess, setGuess] = useState<Relation | null>(null);
  const [checked, setChecked] = useState(false);
  const pair = alternate ? teaAgain : sensePairs[index];
  const result = checked && left && right && guess ? inspectPair(pair, left, right, guess) : null;
  const clearComparison = () => {
    setRight(null);
    setGuess(null);
    setChecked(false);
  };
  return <>
    <p>Her cümlede anlamı belirleyen sözü seç. Kitaptaki ayraçlar seçimlerini gösterir.</p>
    <div className="sense-texts">
      <fieldset><legend>İlk cümle</legend>
        <Sentence usage={pair.left} selected={left} onChoose={phrase => { setLeft(phrase); setChecked(false); }} />
      </fieldset>
      <fieldset><legend>İkinci cümle</legend>
        <Sentence usage={pair.right} selected={right} onChoose={phrase => { setRight(phrase); setChecked(false); }} />
      </fieldset>
    </div>
    {pair.word === teaAgain.word && <button className="secondary" type="button" onClick={() => {
      setAlternate(!alternate);
      clearComparison();
    }}>{alternate ? "İkinci cümleyi geri al" : "İkinci cümleyi değiştir"}</button>}
    <SenseBook pair={pair} choices={[left, right]} guess={guess} correct={!!result?.correct} />
    <fieldset><legend>Bu iki kullanım arasında nasıl bir ilişki var?</legend>
      <div className="sense-options">{(Object.keys(relations) as Relation[]).map(key =>
        <button key={key} className="secondary" type="button" aria-pressed={guess === key}
          onClick={() => { setGuess(key); setChecked(false); }}>{relations[key]}</button>
      )}</div>
    </fieldset>
    <div className="sense-options">
      <button className="primary" type="button" disabled={!left || !right || !guess} onClick={() => setChecked(true)}>Yanıtımı kontrol et</button>
      <button type="button" className="secondary" onClick={() => { setLeft(null); clearComparison(); }}>Seçimleri temizle</button>
    </div>
    <div role="status" aria-atomic="true">
      {result && <p><strong>{result.correct ? relations[pair.relation] + ". " : "Tekrar dene. "}</strong>{result.note}</p>}
      {result?.correct && <p>İlk anlam <b>{pair.left.meaning.toLocaleLowerCase("tr-TR")}</b>, ikinci anlam <b>{pair.right.meaning.toLocaleLowerCase("tr-TR")}</b>.</p>}
    </div>
  </>;
}

export default function SensePairsFigure({ reference = false }: { reference?: boolean }) {
  const [index, setIndex] = useState(0);
  return <figure className="sense-pairs">
    <figcaption>{reference ? "İki kullanımdaki kanıtlar ve anlamlar" : "Resimli sözlük"}</figcaption>
    {reference ? <WorkedPairs /> : <>
      <fieldset><legend>Bir sözcük seç</legend>
        <div className="sense-options">{sensePairs.map((pair, i) =>
          <button key={pair.word} type="button" className="secondary" aria-pressed={i === index}
            onClick={() => setIndex(i)}>{pair.word}</button>
        )}</div>
      </fieldset>
      <Compare key={index} index={index} />
    </>}
  </figure>;
}
