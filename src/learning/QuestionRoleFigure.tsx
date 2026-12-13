import { useState } from "react";
import { checkReply, dialogues, roles, type Dialogue, type Role } from "./questionRole";
import "./questionRole.css";

function Drawing({ scene, reply = false }: { scene: Dialogue["scene"]; reply?: boolean }) {
  if (scene === "bag") return reply ? <>
    <circle cx="48" cy="10" r="8" fill="#f7cd7c" />
    <circle cx="48" cy="10" r="4" />
    <circle cx="48" cy="52" r="36" fill="#f7cd7c" />
    <circle cx="48" cy="52" r="29" fill="#fbfbf4" />
    {Array.from({length: 12}, (_, i) => <path key={i} d="M48 24V29" transform={"rotate(" + i*30 + " 48 52)"} />)}
    <path d="M61 33L54 56L42 48Z" fill="#dc6242" />
    <path d="M35 71L54 56L42 48Z" fill="#82afbc" />
    <circle cx="48" cy="52" r="3" fill="#384a61" />
  </> : <>
    <rect x="34" y="9" width="28" height="22" rx="10" />
    <rect x="10" y="43" width="76" height="39" rx="7" fill="#64948e" />
    <path d="M19 42Q19 18 48 18Q77 18 77 42V80Q77 87 70 87H26Q19 87 19 80Z" fill="#96c3ac" />
    <path d="M25 41Q26 24 48 24T71 41" />
    <path d="M64 28L70 19" strokeWidth="5" />
    <rect x="26" y="49" width="44" height="30" rx="5" fill="#edbd78" />
    <path d="M26 58H70M34 58V64" />
  </>;
  if (scene === "break") return reply ? <>
    <path d="M68 36Q94 30 87 50Q83 61 68 59" strokeWidth="6" />
    <path d="M14 30H73L68 62Q67 75 55 75H32Q18 75 17 62Z" fill="#9dc6d5" />
    <ellipse cx="43.5" cy="29" rx="29.5" ry="7" fill="#f3ecda" />
    <path d="M17 43Q43 51 70 43M18 56Q43 64 69 56" />
  </> : <>
    <path d="M6 64L28 49L35 58L44 53L38 74Z M54 50L68 58L75 52L89 70L61 77Z M37 84L48 68L53 83Z" fill="#a6bec9" />
    <path d="M24 33L13 19M38 34L32 8M49 39L63 13M66 40L82 28" stroke="#a94f36" strokeWidth="4" />
  </>;
  if (reply && scene === "shiver") return <g stroke="#32658a" strokeWidth="3">
    {Array.from({length:6},(_, i) => <path key={i} d="M48 9V48M37 17L48 28L59 17M32 36H64"
      transform={"rotate(" + i*60 + " 48 48)"} />)}
    <circle cx="48" cy="48" r="6" fill="#a8d6ee" />
  </g>;
  if (reply) return <>
    <path d="M21 31Q45 -8 79 20L74 9M79 20L66 26" />
    <path d="M52 39L33 26L15 43M66 40L70 24L85 40M38 51L20 68L11 61M76 50L87 69" strokeWidth="6" />
    <path d="M34 41Q53 30 79 41L69 64L47 66Z" fill="#ebb560" />
    <path d="M45 36L51 63M63 36L69 57" stroke="#ac452b" strokeWidth="5" />
    <circle cx="57" cy="73" r="17" fill="#ffdebd" />
    <circle cx="57" cy="73" r="6" fill="#e2694c" />
    <path d="M49 80h2M63 80h2" strokeWidth="3" />
  </>;
  return <>
    <path d="M20 88Q25 60 48 62Q71 60 76 88Z" fill="#668c93" />
    <circle cx="48" cy="43" r="28" fill="#f8c398" />
    <path d="M20 42Q16 16 36 16Q60 -1 77 24L75 42Q66 32 50 26Q38 37 20 42Z" fill="#654331" />
    <path d="M31 45q5 -7 10 0M55 45q5 -7 10 0" />
    {scene === "shiver" ? <>
      <path d="M35 58l6 -4l5 4l6 -4l7 4M11 27l-6 11l6 10l-6 10M84 27l6 11l-6 10l6 10" />
      <path d="M23 62Q48 75 73 62L71 75Q47 88 24 75Z" fill="#eea45a" />
      <path d="M34 67V77M47 69V80M60 67V77" />
    </> : <>
      <path d="M35 52Q48 56 61 52Q48 79 35 52Z" fill="#a54436" />
      <path d="M79 44l9 -6M81 52h11M79 60l9 5" />
    </>}
  </>;
}

function Exchange({ question, reply, role, matches }: {
  question: Dialogue; reply?: Dialogue; role?: Role; matches?: boolean;
}) {
  const offset = !role ? 0 : role === "Soru zamiri" ? -22 : 22;
  const mark = matches === undefined ? "" : matches ? "Bağ kuruldu." : "Bağı yeniden dene.";
  const label = ["Ne " + question.verb, reply?.answer ?? "Yanıt seçilmedi.", role ?? "Görev seçilmedi.", mark].join(" ");
  return <svg className="question-exchange" viewBox="0 0 318 126" role="img" aria-label={label}
    stroke="#2e3845" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" fill="none">
    <path d="M17 6H108Q120 6 120 18V91Q120 103 108 103H41L18 121L20 103Q5 103 5 91V18Q5 6 17 6Z" fill="#fff0d1" />
    <path d="M210 6H301Q313 6 313 18V91Q313 103 298 103L300 121L277 103H210Q198 103 198 91V18Q198 6 210 6Z" fill="#d7ece8" />
    <g transform="translate(14 8)"><Drawing scene={question.scene} /></g>
    {reply ? <g transform="translate(207 8)" data-reply={reply.scene}><Drawing scene={reply.scene} reply /></g>
      : <path d="M236 55H274" strokeDasharray="4 9" strokeWidth="6" />}
    <path d={"M120 54L159 " + (54 + offset) + "L198 54"} stroke="#d8ae75" strokeWidth="6"
      strokeDasharray={matches ? undefined : "5 7"} />
    <g className="question-link" style={{transform: "translateY(" + offset + "px)"}}>
      <circle cx="159" cy="54" r="18" fill={matches === false ? "#ffa681" : matches ? "#9bd3bd" : "#fff1da"} />
      <path strokeWidth="4" d={matches === false ? "M153 48L165 60M153 60L165 48"
        : matches ? "M150 54L157 61L169 48" : "M151 54H167M161 47L168 54L161 61"} />
    </g>
  </svg>;
}

function TryReply({ question, options }: { question: Dialogue; options: Dialogue[] }) {
  const [reply, choose] = useState<Dialogue>();
  const [role, classify] = useState<Role>();
  const [checked, check] = useState(false);
  const result = checked && reply && role ? checkReply(question, reply, role) : undefined;
  return <>
    <p>{question.context}</p>
    <p><strong>Ne</strong> {question.verb}</p>
    <Exchange question={question} reply={reply} role={role} matches={result?.matches} />
    <fieldset><legend>Hangi söz yanıt olur?</legend>
      {options.map(option => <button type="button" key={option.scene} aria-pressed={reply === option}
        className="secondary" onClick={() => { choose(option); check(false); }}>{option.answer}</button>)}
    </fieldset>
    <fieldset><legend>Burada “ne” nasıl kullanılmış?</legend>
      {roles.map(r => <button type="button" className="secondary" key={r} aria-pressed={role === r}
        onClick={() => { classify(r); check(false); }}>{r}</button>)}
    </fieldset>
    <button type="button" disabled={!reply || !role} onClick={() => check(true)}>Bağı kontrol et</button>
    <div role="status">{result && <p>
      {result.matches && <><strong>{question.answer}</strong> {question.predicate}<br /></>}
      {result.feedback}
    </p>}</div>
  </>;
}

export default function QuestionRoleFigure({ reference = false }: { reference?: boolean }) {
  const [pair, switchPair] = useState(0);
  const [index, switchQuestion] = useState(0);
  const options = dialogues[pair];
  const current = options[index];
  return <figure className="question-role">
    <figcaption>Aynı sözcük, iki ayrı soru</figcaption>
    {reference ? dialogues.flat().map(q => <div key={q.scene} className="question-worked">
      <p>{q.context}</p>
      <p><strong>Ne</strong> {q.verb}</p>
      <Exchange question={q} reply={q} role={q.role} matches />
      <p><strong>{q.answer}</strong> {q.predicate}</p>
      <p><b>{q.role}.</b> {q.reason}</p>
    </div>) : <>
      <fieldset><legend>Konuşmanın geçtiği yer</legend>
        {["Kamp", "Tiyatro"].map((name, i) => <button type="button" key={name} className="secondary"
          aria-pressed={i === pair} onClick={() => { switchPair(i); switchQuestion(0); }}>{name}</button>)}
      </fieldset>
      <fieldset><legend>İki soruyu sırayla dene</legend>
        {options.map((q, i) => <button type="button" key={q.scene} className="secondary"
          aria-pressed={index === i} onClick={() => switchQuestion(i)}>Ne {q.verb}</button>)}
      </fieldset>
      <TryReply key={current.scene} question={current} options={pair === 0 ? [...options].reverse() : options} />
    </>}
  </figure>;
}
