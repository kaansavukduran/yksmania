import { useState } from "react";
import {
  countNuclei, freeLines, matchesSyllables, measuredStanza, measureLine, poetryFigureTitle,
  poetryPairs, splitPoetryEnding, type PoetryLine,
} from "./poetryRhythm";
import "./poetryRhythm.css";

function BeatStrip({ line, after }: { line: PoetryLine; after: number }) {
  const { left, right, total } = measureLine(line, after);
  const spacing = 28;
  return (
    <svg viewBox="0 0 220 40" role="img" aria-label={`Duraktan önce ${left}, sonra ${right} hece, toplam ${total}.`}>
      {Array.from({ length: total }, (_, i) => (
        <g key={i} transform={`translate(${12 + i * spacing} 18)`}>
          <circle r="10" fill={i < left ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" />
          {i >= left && <path d="M-4 0h8" stroke="currentColor" strokeWidth="2" />}
        </g>
      ))}
      <path d={`M${12 + (left - 0.5) * spacing} 3v30`} stroke="currentColor" strokeDasharray="3 2" />
    </svg>
  );
}

function LineWorkshop({ line }: { line: PoetryLine }) {
  const [after, setAfter] = useState<number>();
  const [entry, setEntry] = useState("");
  const [checked, setChecked] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const last = line.words[line.words.length - 1];
  const measure = after === undefined ? undefined : measureLine(line, after);
  return (
    <>
      <fieldset><legend>Durağı hangi sözcükten sonra duyuyorsun?</legend>
        {line.words.slice(0, -1).map((word, i) => (
          <button type="button" key={word} aria-pressed={after === i + 1}
            onClick={() => { setAfter(i + 1); setChecked(false); setShowAnalysis(false); }}>{word}</button>
        ))}
      </fieldset>
      {after !== undefined && measure && <div className="poetry-measure">
        <p>{line.words.slice(0, after).join(" ")} <strong>│</strong> {line.words.slice(after).join(" ")}</p>
        <BeatStrip line={line} after={after} />
        <p>{measure.left} + {measure.right} = {measure.total} hece</p>
      </div>}
      <label>“{last}” sözcüğünün hecelerini kısa çizgiyle ayır.
        <input value={entry} autoComplete="off" spellCheck={false}
          onChange={(e) => { setEntry(e.target.value); setChecked(false); setShowAnalysis(false); }} />
      </label>
      <button type="button" disabled={after === undefined || !entry.trim()} onClick={() => setChecked(true)}>Okuyuşumu kontrol et</button>
      {checked && <div role="status">
        <p>{after === line.pauseAfter ? "Durağın dörtlüğün 4 + 3 okuyuşuna uyuyor." : "Yedi heceyi korudun. Dört heceden sonra sözcük biten yeri bir daha dinler gibi oku."}</p>
        <p>{matchesSyllables(line, entry) ? "Son sözcüğün hece sınırları doğru." : "Her hecede bir ünlü ara. Sözcüğü yüksek sesle bölerek tekrar dene."}</p>
      </div>}
      {checked && <button type="button" aria-expanded={showAnalysis} onClick={() => setShowAnalysis(!showAnalysis)}>Hece çözümünü {showAnalysis ? "kapat" : "aç"}</button>}
      {showAnalysis && <p>{line.words.slice(0, line.pauseAfter).join(" ")} │ {line.words.slice(line.pauseAfter).join(" ")} · Son sözcük {line.endSyllables.join(" · ")}</p>}
    </>
  );
}

function EndingBands({ index, length, showRhyme = false }: { index: number; length?: number; showRhyme?: boolean }) {
  const rhyme = showRhyme ? poetryPairs[index].rhyme : "";
  return <table>
    <caption>Dize sonlarını karşılaştır. {showRhyme ? (rhyme ? "Altı çizili sesler kafiyeyi oluşturur." : "Kalan bölümlerin son sesleri farklı.") : ""}</caption>
    <thead><tr><th scope="col">Dize sonu</th><th scope="col">Kalan bölüm</th><th scope="col">Ayırdığın bölüm</th></tr></thead>
    <tbody>{poetryPairs[index].words.map((word, i) => {
      const parts = length === undefined ? undefined : splitPoetryEnding(word, length);
      if (!parts) return <tr key={i}><th scope="row">{word}</th><td colSpan={2}>Sınır seçilince sözcük burada ikiye ayrılır.</td></tr>;
      return <tr key={i}><th scope="row">{word}</th><td>{rhyme ? <>{parts.base.slice(0, -rhyme.length)}<strong className="poetry-rhyme">{rhyme}</strong></> : parts.base || "Yok"}</td><td>{parts.ending || "Yok"}</td></tr>;
    })}</tbody>
  </table>;
}

function EndingWorkshop({ index }: { index: number }) {
  const pair = poetryPairs[index];
  const [length, setLength] = useState<number>();
  const [role, setRole] = useState("");
  const [showRhyme, setShowRhyme] = useState(false);
  const [checked, setChecked] = useState(false);
  const correct = length === pair.sharedEnding.length && role === pair.role;
  const maxLength = Math.min(...pair.words.map((word) => word.length));
  return <>
    {index === 2 && <blockquote>{freeLines.map((line) => <p key={line}>{line}</p>)}</blockquote>}
    <label>Redif olduğunu düşündüğün son bölümü ayır.
      <select value={length ?? ""} onChange={(e) => { setLength(e.target.value === "" ? undefined : Number(e.target.value)); setChecked(false); }}>
        <option value="">Sınır seç</option><option value="0">Redif yok</option>
        {Array.from({ length: maxLength }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{pair.words[0].slice(-n)} / {pair.words[1].slice(-n)}</option>)}
      </select>
    </label>
    <EndingBands index={index} length={length} showRhyme={checked && correct && showRhyme} />
    <label>Bu sınıra hangi gerekçeyle karar verdin?
      <select value={role} onChange={(e) => { setRole(e.target.value); setChecked(false); }}>
        <option value="">Gerekçe seç</option>
        {poetryPairs.map((p) => <option key={p.role}>{p.role}</option>)}
        <option>Son harfler aynı görünüyor.</option>
      </select>
    </label>
    <button type="button" disabled={length === undefined || !role} onClick={() => setChecked(true)}>Sınırı ve gerekçemi kontrol et</button>
    {checked && <p role="status">{correct ? pair.reason :
      "İki sözcüğü cümledeki anlamıyla oku. Ortak seslerin aynı işi gören bölümünü ayır, sonra kalan bölümleri karşılaştır."}</p>}
    {checked && correct && <button type="button" aria-pressed={showRhyme} onClick={() => setShowRhyme(!showRhyme)}>{showRhyme ? "Kafiye işaretini gizle" : "Kafiye sesini işaretle"}</button>}
  </>;
}

export function PoetryRhythmFigure({ reference = false }: { reference?: boolean }) {
  const [row, setRow] = useState(0);
  const [pair, setPair] = useState(0);
  const line = measuredStanza[row];
  return <figure className="poetry-rhythm" data-section-figure={poetryFigureTitle}>
    <figcaption>{poetryFigureTitle}</figcaption>
    <blockquote>{measuredStanza.map((l, i) => <p key={i}>{l.words.join(" ")}</p>)}</blockquote>
    {reference ? <>
      <BeatStrip line={measuredStanza[0]} after={measuredStanza[0].pauseAfter} />
      <p>Gün ışıldar │ taşlarda · 4 + 3 = 7 hece.</p>
      <EndingBands index={0} length={poetryPairs[0].sharedEnding.length} showRhyme />
      <p>{poetryPairs[0].reason}</p>
    </> : <>
      <label>Okuyacağın dize<select value={row} onChange={(e) => setRow(Number(e.target.value))}>
        {measuredStanza.map((l, i) => <option value={i} key={i}>{i + 1}. {l.words.join(" ")}</option>)}
      </select></label>
      <LineWorkshop key={row} line={line} />
      <label>Karşılaştıracağın dize sonları<select value={pair} onChange={(e) => setPair(Number(e.target.value))}>
        {poetryPairs.map((p, i) => <option value={i} key={i}>{p.words.join(" / ")}</option>)}
      </select></label>
      <EndingWorkshop key={pair} index={pair} />
      {pair === 2 && <p>Bu iki serbest dizenin uzunluğu {countNuclei(freeLines[0])} ve {countNuclei(freeLines[1])} hecedir. İkisini eşit kalıba zorlamadan, yinelenen sesleri dinleyerek oku.</p>}
    </>}
  </figure>;
}
