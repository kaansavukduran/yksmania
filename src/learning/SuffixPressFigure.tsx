import { useState } from "react";
import { caseLabels, changeLabels, pressForm, words, type Change, type CaseKey, type Entry } from "./suffixPress";
import "./suffixPress.css";

// Per-letter tiles keep both occurrences of t distinct in kanatta and anıtta.
const pitch = 39;
const gap = 34;
const cases = Object.keys(caseLabels) as CaseKey[];
const changes = Object.keys(changeLabels) as Change[];

function Letter({ char, x, marked }: { char: string; x: number; marked: boolean }) {
  return <g transform={`translate(${x} 51)`} data-altered={marked || undefined}>
    <rect x="1" y="5" width="37" height="60" rx="4" fill="#434959" />
    <rect x="1" y="2" width="37" height="60" rx="4" fill={marked ? "#a84e28" : "#989eb2"} />
    <rect x="1" y="0" width="37" height="59" rx="4" fill={marked ? "#ffab68" : "#fff2db"} />
    <path d="M5 4H34" stroke="#fff" opacity=".8" />
    <path d="M16 0Q19.5 8 23 0" fill="#465068" />
    <text x="19.5" y="40" textAnchor="middle" fill="#192233"
      style={{font: "700 32px 'Inter Variable', sans-serif"}}>{char}</text>
    {marked && <path d="M8 53H31" stroke="#622b17" strokeWidth="4" />}
  </g>;
}

function Stick({ entry, mode, joined }: { entry: Entry; mode: CaseKey; joined: boolean }) {
  const result = pressForm(entry, mode);
  const stem = joined ? result.stem : entry.stem;
  const suffix = joined ? result.suffix : result.input;
  const start = (370 - result.word.length * pitch - gap) / 2;
  const joint = start + pitch * stem.length;
  const accessible = !joined ? stem + " + " + suffix
    : result.word + ". " + changeLabels[result.change] + (result.altered < 0 ? "." : " · Altı çizili harf " + result.word[result.altered] + ".");
  return <svg className="suffix-stick" viewBox="0 0 370 170" role="img" aria-label={accessible}>
    {[25, 293].map(x => <g key={x}>
      <rect x={x} y="150" width="52" height="16" rx="6" fill="#282f42" />
      <rect x={x} y="155" width="52" height="5" rx="2" fill="#657188" />
    </g>)}
    <rect x="3" y="10" width="364" height="147" rx="13" fill="#445269" />
    <rect x="3" y="4" width="364" height="145" rx="13" fill="#8f9cb2" />
    <rect x="13" y="24" width="344" height="111" rx="6" fill="#273245" />
    <rect x="16" y="28" width="338" height="104" rx="4" fill="#48566c" />
    {[14, 356].map(x => <g key={x}>{[15, 141].map(y => <g key={y} transform={`translate(${x} ${y})`}>
      <circle r="5" fill="#bcc8da" stroke="#40516c" strokeWidth="1.5" />
      <path d="M-2 2L2 -2" stroke="#40516c" strokeWidth="2" />
    </g>)}</g>)}
    <path d="M33 20H337" stroke="#34435c" strokeWidth="2" />
    {Array.from({ length: 39 }, (_, i) => <path key={i} d={`M${33+i*8} 20v-${i%5 === 0 ? 10 : 5}`} stroke="#34435c" strokeWidth="1.5" />)}
    {[39, 124].map(y => <g key={y} transform={`translate(0 ${y})`}>
      <rect x="17" y="-6" width="336" height="12" rx="3" fill="#2d394e" />
      <rect x="17" y="-6" width="336" height="8" rx="3" fill="#abbace" />
      <path d="M20 -4H350" stroke="#eaf1fa" strokeWidth="2" />
      {[17, 346].map(x => <rect key={x} x={x} y="-9" width="7" height="17" rx="2" fill="#596783" stroke="#283449" />)}
    </g>)}
    <g transform={`translate(${start} 0)`}>
      <rect x="-4" y="33" width={stem.length * pitch+4} height="97" rx="3" fill="#30394a" />
      <path d={`M0 41h${stem.length*pitch-3}M0 122h${stem.length*pitch-3}`} stroke="#a9b5c7" strokeWidth="3" />
      {Array.from(stem, (char,i) => <Letter key={i} char={char} x={i*pitch} marked={joined && result.altered === i} />)}
    </g>
    {!joined && <path d={`M${joint+7} 80h20m-10 -10v20`} stroke="white" strokeWidth="4" />}
    <g className="suffix-slide" style={{transform: `translateX(${joint + (joined ? 0 : gap)}px)`}}>
      <rect x="0" y="33" width={suffix.length * pitch+4} height="97" rx="3" fill="#30394a" />
      {[37, 120].map(y => <g key={y}>
        <rect x="1" y={y} width={suffix.length * pitch} height="7" rx="2" fill="#bac8dd" />
        {Array.from({ length: suffix.length*5 }, (_, i) =>
          <path key={i} d={`M${6+7.6*i} ${y+1}v5`} stroke="#4c6384" strokeWidth="2" />)}
      </g>)}
      {Array.from(suffix,(char,i) => <Letter key={i} char={char} x={i*pitch} marked={joined && result.altered === i + stem.length} />)}
    </g>
  </svg>;
}

function Reference() {
  return <>
    {cases.map(mode => <div key={mode} className="suffix-worked">
      <strong>{caseLabels[mode]} eki</strong>
      <Stick entry={words[0]} mode={mode} joined />
      <p>{pressForm(words[0], mode).reason}</p>
    </div>)}
    <table role="table">
      <caption>Hangi harf değişti? Altı çizili harfe bak.</caption>
      <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Sözcük</th><th role="columnheader" scope="col">Belirtme</th><th role="columnheader" scope="col">Bulunma</th></tr></thead>
      <tbody role="rowgroup">{words.map(entry => <tr role="row" key={entry.stem}>
        <th role="rowheader" scope="row">{entry.stem}</th>
        {cases.map(mode => {
          const {word, altered, change} = pressForm(entry, mode);
          return <td key={mode} role="cell">
            <span aria-hidden="true" className="suffix-key">{caseLabels[mode]}</span>
            <span>{altered < 0 ? word : <>{word.slice(0, altered)}<u>{word[altered]}</u>{word.slice(altered+1)}</>}</span>
            <small>{changeLabels[change]}</small>
          </td>;
        })}
      </tr>)}</tbody>
    </table>
    <p>“Kanadı” ve “anıtı” biçimlerini karşılaştır. Aynı ek iki heceli iki sözcüğe de geliyor. Sondaki t yalnızca “kanat” sözcüğünde yumuşuyor.</p>
  </>;
}

function Trial({ entry, mode }: { entry: Entry; mode: CaseKey }) {
  const [prediction, setPrediction] = useState<Change>();
  const [joined, setJoined] = useState(false);
  const result = pressForm(entry, mode);
  return <>
    <p>{mode === "object" ? "Neyi? Sözcüğe belirtme ekini getir." : "Nerede? Karşılaştırmak için eki d ile gösterdik. Takınca d mi kalacak, t mi gelecek?"}</p>
    <fieldset><legend>Sence ne değişecek?</legend>
      {changes.map(key => <button type="button" key={key} className="secondary"
        aria-pressed={prediction === key} disabled={joined} onClick={() => setPrediction(key)}>{changeLabels[key]}</button>)}
    </fieldset>
    <Stick entry={entry} mode={mode} joined={joined} />
    <p className="suffix-forms">{entry.stem} + {result.input}{joined && <> → <strong>{result.word}</strong></>}</p>
    <button type="button" className="primary" disabled={!prediction} onClick={() => {
      if (joined) setPrediction(undefined);
      setJoined(!joined);
    }}>{joined ? "Eki ayır" : "Eki tak"}</button>
    <div role="status" aria-atomic="true">{joined && <>
      <p><b>{result.example}</b></p>
      <p>{prediction === result.change ? "Tahminin doğru. " : "Önceki ve sonraki biçimi karşılaştır. "}{result.reason}</p>
    </>}</div>
  </>;
}

export default function SuffixPressFigure({ reference = false }: { reference?: boolean }) {
  const [entry, setEntry] = useState<Entry>(words[0]);
  const [mode, setMode] = useState<CaseKey>("object");
  return <figure className="suffix-press">
    <figcaption>Sözcük ve ek</figcaption>
    {reference ? <Reference /> : <>
      <fieldset><legend>Bir sözcük seç</legend>
        {words.map(word => <button type="button" className="secondary" key={word.stem}
          aria-pressed={entry === word} onClick={() => setEntry(word)}>{word.stem}</button>)}
      </fieldset>
      <fieldset><legend>Bir ek seç</legend>
        {cases.map(key => <button type="button" className="secondary" key={key}
          aria-pressed={mode === key} onClick={() => setMode(key)}>{caseLabels[key]} (-{entry[key]})</button>)}
      </fieldset>
      <Trial key={entry.stem + mode} entry={entry} mode={mode} />
    </>}
  </figure>;
}
