import { useState } from "react";
import { inspectWord, readings, wordContexts, type WordReading } from "./wordContext";
import "./wordContext.css";

const branches: { reading: WordReading; label: string }[] = [
  { reading: "solution", label: "Denklemin çözümü" },
  { reading: "plant", label: "Bitki bölümü" },
  { reading: "cause", label: "Temel neden" },
];
const rowY = (index: number) => 30 + 48 * index;

function MeaningMap({ index, guess, checked, reference = false }: {
  index: number; guess?: WordReading | null; checked?: boolean; reference?: boolean;
}) {
  const description = reference
    ? wordContexts.map(context => context.setting + ": " + readings[context.reading]).join(". ")
    : wordContexts[index].setting + (guess ? " için seçtiğin anlam: " + readings[guess] : " seçildi. Henüz bir anlam bağı kurulmadı.");
  return <svg viewBox="-9 -9 378 168" role="img" aria-label={description}>
    <text x="4" y="8" className="map-heading">Sözcük</text>
    <text x="64" y="8" className="map-heading">Bağlam</text>
    <text x="225" y="8" className="map-heading">{reference ? "Bağlamdaki anlam" : "Olası anlam"}</text>
    {wordContexts.map((context, i) => {
      const y = rowY(i);
      const active = reference || i === index;
      const link = reference ? context.reading : active ? guess : null;
      const to = branches.findIndex(branch => branch.reading === link);
      return <g key={context.setting}>
        <path d={`M36 78 C47 78 43 ${y} 58 ${y}`} className={active ? "context-link active" : "context-link"}/>
        <rect x="58" y={y-11} width="129" height="22" rx="4" className={active ? "context-node selected" : "context-node"}/>
        <text x="64" y={y+4}>{context.setting}</text>
        {to !== -1 && <path data-meaning-link={link} d={`M187 ${y} C212 ${y} 201 ${rowY(to)} 221 ${rowY(to)}`}
          className="context-link active" strokeDasharray={reference || checked ? undefined : "4 3"}/>}
      </g>;
    })}
    <text x="4" y="82" fontWeight="bold">kök</text>
    {branches.map((branch, i) => <g key={branch.reading}>
      <rect x="221" y={rowY(i)-11} width="136" height="22" rx="4" className="context-node"/>
      <text x="226" y={rowY(i)+4}>{branch.label}</text>
    </g>)}
  </svg>;
}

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
    <MeaningMap index={index} guess={reading} checked={result?.correct}/>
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
    {reference ? <><MeaningMap index={0} reference/><table><caption>“Kök” için bağlamdan anlama</caption>
      <thead><tr><th scope="col">Metin</th><th scope="col">Kanıt ve anlam</th></tr></thead>
      <tbody>{wordContexts.map(context => <tr key={context.reading}><th scope="row">{context.start}<mark>{context.word}</mark>{context.end}</th>
        <td>{context.clues.find(clue => clue.supports)!.text} <strong>{readings[context.reading]}.</strong></td></tr>)}</tbody>
    </table></> : <>
      <fieldset><legend>“Kök” sözcüğünü bir bağlama taşı</legend>
        {wordContexts.map((context, i) => <button key={context.setting} className="secondary" type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>{context.setting}</button>)}
      </fieldset>
      <Passage key={index} index={index}/>
    </>}
  </figure>;
}
