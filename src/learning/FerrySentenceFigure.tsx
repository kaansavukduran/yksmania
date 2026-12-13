import { useState } from "react";
import {
  checkTransfer, ferrySentence, firstFerry, positions, predicates, transferChecks, transferLine, transferSolution,
  type FerryState,
} from "./ferrySentence";
import "./ferrySentence.css";

function Morning() {
  return <>
    <circle cx="50" cy="49" r="21" fill="#edab44" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d="M50 16V22" transform={"rotate(" + (i - 3) * 30 + " 50 49)"} />)}
    <path d="M10 52H90V72H10Z" fill="#85bec6" stroke="none" />
    <path d="M10 52H90M37 58H63M42 65H58M18 62H29M70 64H82" />
    <path d="M10 24q6 -5 12 3q5 -7 12 -4" />
  </>;
}

function Steamer() {
  return <>
    <path d="M38 24V12H50V24M57 24V12H69V24" fill="#e7894e" />
    <path d="M38 16H50M57 16H69M76 39V15" />
    <path d="M76 16L89 21L76 26Z" fill="#cd5543" />
    <path d="M26 38V24H72V38M17 52V37H83V52" fill="#fffbec" />
    {[25, 36, 47, 58, 69].map(x => <rect key={x} x={x} y="41" width="5" height="6" fill="#587384" />)}
    <path d="M33 30H41M47 30H54M60 30H65M22 24H75" />
    <path d="M6 52H95L83 66H19Z" fill="#3d677d" />
    <path d="M17 58H85" stroke="#fae4ba" />
    <circle cx="48" cy="49" r="6" stroke="#b6462f" fill="#fff7e6" strokeWidth="3" />
    <path d="M7 68q7 -5 14 0t14 0t14 0t14 0t14 0t14 0" />
  </>;
}

function Judgment({ departing, negative }: { departing: boolean; negative: boolean }) {
  return <>
    {departing ? <>
      <path d="M8 56H22V28H8M8 33H21M9 51H21" fill="#996248" />
      <path d="M29 33H66V21L89 40L66 59V47H29Z" fill="#4c909b" />
      <path d="M26 20H44M38 13H58M38 64H54" />
    </> : <>
      <path d="M9 50H90V59H9ZM19 60V70M82 60V70" fill="#a9774d" />
      <path d="M51 51C46 46 33 34 33 26A18 18 0 0 1 69 26Q69 36 51 51Z" fill="#609c99" />
      <circle cx="51" cy="26" r="7" fill="#ffefd4" />
      <path d="M32 65H71M43 71H55" />
    </>}
    {negative && <g>
      <path d="M18 69L82 9" stroke="#fff7dc" strokeWidth="11" />
      <path d="M18 69L82 9" stroke="#ab352b" strokeWidth="6" />
    </g>}
  </>;
}

function Ticket({ state }: { state: FerryState }) {
  const { chunks, position, departing, negative, evidence } = ferrySentence(state);
  const label = chunks.map((chunk, i) => (i + 1) + ". " + chunk.text + (i === position ? " (yüklem)" : "")).join(", ");
  return <>
    <svg viewBox="0 0 350 132" role="img" aria-label={label} className="ferry-ticket"
      stroke="#263849" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M6 11H344V52a14 14 0 0 0 0 28V121H6V80a14 14 0 0 0 0 -28Z" fill="#ebdcc2" />
      <path d="M121 13V119M229 13V119" strokeDasharray="3 6" />
      {chunks.map((chunk, i) => <g key={chunk.picture} data-slot={i} data-picture={chunk.picture}
        className="ferry-tile" style={{ transform: "translate(" + (17 + 108*i) + "px, 24px)" }}>
        <rect x="3" width="94" height="81" rx="5" fill={chunk.picture === "predicate" ? "#ffd89d" : "#fff5dd"} />
        {chunk.picture === "time" ? <Morning /> : chunk.picture === "subject" ? <Steamer />
          : <Judgment departing={departing} negative={negative} />}
        {chunk.picture === "predicate" && <path d="M10 -7H90M10 88H90" stroke="#913c26" strokeWidth="5" />}
      </g>)}
      <path className="ferry-tile" data-pointer={position} style={{ transform: "translateX(" + (67 + 108*position) + "px)" }}
        d="M-11 2H11L0 17Z" fill="#d66538" />
    </svg>
    <p className="ferry-line" aria-live="polite" aria-atomic="true">{chunks.map((chunk, i) =>
      <span key={chunk.picture}>{i > 0 && " "}{i === position ? <strong>{chunk.text}</strong> : chunk.text}</span>
    )}.</p>
    <dl>{evidence.map(row => <div key={row.label}>
      <dt>{row.label} · {row.type}</dt>
      <dd>{row.reason}</dd>
    </div>)}</dl>
  </>;
}

function NewSentence({ reference }: { reference: boolean }) {
  const [answers, select] = useState<string[]>([]);
  const [checked, check] = useState(false);
  const ready = transferChecks.every((_, i) => answers[i]);
  return <div className="ferry-practice">
    <p><b>Bir konser anısı</b></p>
    <p>{transferLine}</p>
    {reference ? <p>{transferSolution}</p> : <>
      {transferChecks.map(({ question, choices }, i) => <fieldset key={question}>
        <legend>{question}</legend>
        {choices.map(choice => <button key={choice} type="button" aria-pressed={choice === answers[i]} className="secondary"
          onClick={() => {
            const next = [...answers];
            next[i] = choice;
            select(next);
            check(false);
          }}>{choice}</button>)}
      </fieldset>)}
      <button type="button" disabled={!ready} onClick={() => check(true)}>Cümleyi kontrol et</button>
      <div role="status">{checked && <p>{checkTransfer(answers)}</p>}</div>
    </>}
  </div>;
}

const worked: FerryState[] = [
  firstFerry,
  { ...firstFerry, position: 1 },
  { ...firstFerry, position: 1, predicate: "Konum" },
  { ...firstFerry, position: 1, predicate: "Konum", negative: true },
];

export default function FerrySentenceFigure({ reference = false }: { reference?: boolean }) {
  const [state, change] = useState(firstFerry);
  return <figure className="ferry-sentence">
    <figcaption>Bir vapur yolculuğunu üç parçayla anlat</figcaption>
    <p>Bileti soldan sağa oku. Güneş zamanı, vapur özneyi gösteriyor. İki çizgi arasındaki yüklemi takip et.</p>
    {reference ? worked.map((example, i) => <div key={i} className="ferry-worked">
      <Ticket state={example} />
    </div>) : <>
      <fieldset><legend>Yüklemi taşı</legend>
        {positions.map((name, i) => <button key={name} type="button" className="secondary" aria-pressed={state.position === i}
          onClick={() => change({ ...state, position: i as FerryState["position"] })}>{name}</button>)}
      </fieldset>
      <fieldset><legend>Ne anlatacaksın?</legend>
        {predicates.map(predicate => <button key={predicate} type="button" className="secondary"
          aria-pressed={state.predicate === predicate} onClick={() => change({ ...state, predicate })}>{predicate}</button>)}
      </fieldset>
      <fieldset><legend>Yargı</legend>
        {["Olumlu", "Olumsuz"].map((name, i) => <button key={name} type="button" className="secondary"
          aria-pressed={state.negative === Boolean(i)} onClick={() => change({ ...state, negative: Boolean(i) })}>{name}</button>)}
      </fieldset>
      <Ticket state={state} />
    </>}
    <NewSentence reference={reference} />
  </figure>;
}
