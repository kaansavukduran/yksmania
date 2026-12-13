import { useState } from "react";
import { commaChecks, commaScenes, readComma, type CommaScene, type CommaSlot } from "./commaRail";
import "./commaRail.css";

const blockStart = (i: number) => 24 + 113 * i;
const blockWidth = 104;

function WordBracket({ start, end, question }: { start: number; end: number; question: string }) {
  const x = blockStart(start) + 4;
  const width = blockStart(end) + blockWidth - 4 - x;
  return <g className="comma-bracket">
    <path d={`M${x} 108 v7 h${width} v-7 M${x + width / 2} 115 v5`} />
    <text x={x + width / 2} y="137" textAnchor="middle">{question}</text>
  </g>;
}

function TypeCase({ scene, slot }: { scene: CommaScene; slot: CommaSlot }) {
  const reading = readComma(scene, slot);
  const stop = blockStart(slot) - 5;
  return <svg className="comma-case" viewBox="0 0 378 154" role="img"
    aria-label={`Virgül ${scene.words[slot - 1]} sözcüğünden sonra. Kim? ${reading.subject}. ${scene.question} ${reading.complement}.`}>
    <path fill="#596270" d="M9 71 21 56h344l8 11-8 40H12z" />
    <path fill="#929cab" d="M9 71h352l12-15H22z" />
    <path fill="#3d4654" d="M9 71h352v36H12z" />
    <path fill="#727d8c" d="m361 71 12-15v37l-12 14z" />
    <path fill="#394555" d="M29 23h324v9H29z" />
    <path stroke="#b9c4cf" strokeWidth="2" d="M30 24h321" />
    {[26, 352].map(x => <g key={x} fill="#747f8d">
      <rect x={x - 5} y="18" width="10" height="37" rx="3" />
      <circle cx={x} cy="25" r="2" fill="#dce2e8" />
    </g>)}
    {scene.words.map((word, i) => {
      const x = blockStart(i);
      return <g key={word}>
        <path fill="#d9cbac" d={`M${x} 62l6-7h${blockWidth}l-6 7z`} />
        <rect x={x} y="62" width={blockWidth} height="34" rx="2" fill="#f3e8cc" />
        <path fill="#a39271" d={`M${x + blockWidth} 62l6-7v33l-6 8z`} />
        <text x={x + blockWidth / 2} y="85" textAnchor="middle" className="comma-word">{word}</text>
      </g>;
    })}
    <g className="comma-carriage" style={{ transform: `translateX(${stop}px)` }}>
      <path fill="#f6bb7b" d="M-14 16l6-5h21l-5 5z" />
      <rect x="-14" y="16" width="23" height="20" rx="3" fill="#cb7734" />
      <path fill="#86421b" d="m9 16 5-5v20l-5 5z" />
      <circle cx="-3" cy="25" r="3" fill="#fff0c9" />
      <path d="M-3 36v20" stroke="#616b78" strokeWidth="5" />
      <path fill="#f98e41" stroke="#53260c" strokeWidth="1.4" d="M-7 55q8-4 10 3 2 8-9 14l-2-3q6-4 6-6-5 1-6-3z" />
    </g>
    <WordBracket start={0} end={slot - 1} question="Kim?" />
    <WordBracket start={slot} end={2} question={scene.question} />
  </svg>;
}

function Reading({ scene, slot }: { scene: CommaScene; slot: CommaSlot }) {
  const reading = readComma(scene, slot);
  return <div className="comma-reading">
    <p><strong>{reading.sentence}</strong></p>
    <TypeCase scene={scene} slot={slot} />
    <div role="status" aria-atomic="true">
      <p><b>Kim?</b> {reading.subject} ({reading.subjectLength} sözcük). <b>{scene.question}</b> {reading.complement} ({reading.complementLength} sözcük).</p>
      <p>{reading.explanation}</p>
    </div>
  </div>;
}

function Transfer() {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const example = commaChecks[index];
  return <div className="comma-transfer">
    <fieldset><legend>Yeni cümlede boşluğa virgül gelir mi?</legend>
      <p>{example.before} <b>[…]</b> {example.after}</p>
      {([true, false] as const).map(comma => <button type="button" key={String(comma)} className="secondary"
        aria-pressed={answer === comma} onClick={() => setAnswer(comma)}>{comma ? "Virgül gelir" : "Boş kalır"}</button>)}
    </fieldset>
    <div role="status" aria-atomic="true">{answer !== null && <p>
      <b>{answer === example.comma ? "Doğru okudun." : "Bir kez daha oku."}</b> {example.reason}
    </p>}</div>
    <button type="button" className="text-button" onClick={() => { setIndex(1 - index); setAnswer(null); }}>
      {index === 0 ? "İkinci cümleyi dene" : "İlk cümleye dön"}
    </button>
  </div>;
}

export default function CommaRailFigure({ reference = false }: { reference?: boolean }) {
  const [index, setIndex] = useState(0);
  const [slot, setSlot] = useState<CommaSlot>(1);
  const scene = commaScenes[index];
  return <figure className="comma-rail">
    <figcaption>Virgülün iki yuvası</figcaption>
    {reference ? <>
      {commaScenes.map(item => <div key={item.name}><h3>{item.name}</h3>
        <Reading scene={item} slot={1} /><Reading scene={item} slot={2} />
      </div>)}
      <p><b>Hitap ve bağlaç kontrolü.</b> {commaChecks.map(item =>
        <span key={item.after}>“{item.before}{item.comma ? "," : ""} {item.after}” {item.reason} </span>)}</p>
    </> : <>
      <fieldset><legend>Hangi cümleyi dizmek istersin?</legend>
        {commaScenes.map((item, i) => <button key={item.name} type="button" className="secondary" aria-pressed={index === i}
          onClick={() => { setIndex(i); setSlot(1); }}>{item.name}</button>)}
      </fieldset>
      <fieldset><legend>Virgülü hangi sözcükten sonra koyalım?</legend>
        {([1, 2] as const).map(place => <button key={place} type="button" className="secondary" aria-pressed={slot === place}
          onClick={() => setSlot(place)}>{scene.words[place - 1]}</button>)}
      </fieldset>
      <Reading scene={scene} slot={slot} />
      <Transfer />
    </>}
  </figure>;
}
