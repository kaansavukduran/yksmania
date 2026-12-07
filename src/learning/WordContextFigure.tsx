import { useState } from "react";
import { inspectWord, readings, wordContexts, type WordReading } from "./wordContext";
import "./wordContext.css";

function Passage({ index }: { index: number }) {
  const context = wordContexts[index];
  const [clue, setClue] = useState<number | null>(null);
  const [reading, setReading] = useState<WordReading | null>(null);
  const [checked, setChecked] = useState(false);
  const result = checked && clue !== null && reading ? inspectWord(context, clue, reading) : null;
  return <>
    <p className="context-passage">{context.start}<mark>{context.word}</mark>{context.end}</p>
    <fieldset><legend>Anlamı belirlemene hangi cümle yardım ediyor?</legend>
      {context.clues.map((item, i) => <button type="button" className="secondary" key={item.text} aria-pressed={clue === i}
        onClick={() => { setClue(i); setChecked(false); }}>{item.text}</button>)}
    </fieldset>
    <fieldset><legend>Burada “kök” hangi anlamda kullanılmış?</legend>
      {(Object.keys(readings) as WordReading[]).map(key => <button type="button" className="secondary" key={key} aria-pressed={reading === key}
        onClick={() => { setReading(key); setChecked(false); }}>{readings[key]}</button>)}
    </fieldset>
    <table><caption>Kurmakta olduğun anlam bağı</caption><tbody>
      <tr><th scope="row">Sözcük</th><td>{context.word}</td></tr>
      <tr><th scope="row">Metindeki kanıtın</th><td>{clue === null ? "Henüz seçilmedi" : context.clues[clue].text}</td></tr>
      <tr><th scope="row">Anlam tahminin</th><td>{reading === null ? "Henüz seçilmedi" : readings[reading]}</td></tr>
    </tbody></table>
    <button type="button" className="secondary" disabled={clue === null || reading === null} onClick={() => setChecked(true)}>Bağı kontrol et</button>
    {result && <p role="status"><strong>{result.correct ? "Kanıt ve anlam uyuşuyor. " : "Bağı yeniden incele. "}</strong>{result.note}</p>}
  </>;
}

export default function WordContextFigure({ reference = false }: { reference?: boolean }) {
  const [index, setIndex] = useState(0);
  return <figure className="word-context">
    <figcaption>Bir sözcük, üç bağlam</figcaption>
    {reference ? <table><caption>“Kök” için bağlamdan anlama</caption>
      <thead><tr><th scope="col">Metin</th><th scope="col">Kanıt ve anlam</th></tr></thead>
      <tbody>{wordContexts.map(context => <tr key={context.reading}><th scope="row">{context.start}<mark>{context.word}</mark>{context.end}</th>
        <td>{context.clues.find(clue => clue.supports)!.text} <strong>{readings[context.reading]}.</strong></td></tr>)}</tbody>
    </table> : <>
      <fieldset><legend>“Kök” sözcüğünü bir bağlama taşı</legend>
        {wordContexts.map((context, i) => <button key={context.setting} className="secondary" type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>{context.setting}</button>)}
      </fieldset>
      <Passage key={index} index={index}/>
    </>}
  </figure>;
}
