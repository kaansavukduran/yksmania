import { useRef, useState } from "react";
import { BakeryScene } from "./BakeryScene";
import { bounds, checkGroup, order, pickWord, roles, stories, type Role, type Selection, type Story } from "./sentenceGroups";
import "./sentenceGroups.css";

function Evidence({ scene, count }: { scene: Story; count: number }) {
  const solved = scene.groups.filter(g => order.indexOf(g.role) < count);
  if (!count) return null;
  return <div className="group-evidence">
    <p><strong>{count === order.length ? "Cümledeki öge sırası" : "Bulduğun ögeler"}</strong></p>
    <p>{solved.map(g => g.text).join(" / ")}</p>
    <dl>{solved.map(g => <div key={g.role}>
      <dt><strong>{roles[g.role].label}</strong> · {scene.question(g.role)}</dt>
      <dd><b>{g.text}</b>. {g.why}</dd>
    </div>)}</dl>
  </div>;
}

function Search({ scene, returning }: { scene: Story; returning: boolean }) {
  const [step, setStep] = useState(0);
  const [question, setQuestion] = useState<Role | null>(null);
  const [pick, setPick] = useState<Selection | null>(null);
  const [checked, setChecked] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const target = order[step];
  const group = scene.find(target);
  const selection = pick && bounds(pick);
  const assessment = checkGroup(scene, target, question, pick);
  const answer = checked ? assessment : null;
  const solved = step + (answer?.correct ? 1 : 0);
  const last = step === order.length - 1;
  function advance() {
    setStep(last ? 0 : step + 1);
    setQuestion(null);
    setPick(null);
    setChecked(false);
    heading.current?.focus();
  }
  return <>
    <h3 ref={heading} tabIndex={-1}>{step + 1} / {order.length} · {roles[target].label}</h3>
    <BakeryScene scene={scene} returning={returning} focus={order[solved - 1]} />
    <p><strong>{scene.sentence}</strong></p>
    {target === "predicate" ? <p>{roles.predicate.prompt}</p> :
      <fieldset><legend>Bu öge için yükleme hangi soruyu sorarsın?</legend>
        <div>{(["time", "recipient", "subject", "object"] as const).map(role =>
          <button key={role} type="button" className="secondary" aria-pressed={question === role}
            onClick={() => { setQuestion(role); setChecked(false); }}>{scene.question(role)}</button>)}</div>
      </fieldset>}
    <fieldset className="group-words"><legend>Öbeğin ilk ve son sözcüğünü seç. Tek sözcükse bir kez seçmen yeterli.</legend>
      <div>{scene.words.map((word, i) => <button key={i} type="button" className="secondary"
        aria-pressed={!!selection && i >= selection.start && i <= selection.end}
        onClick={() => { setPick(pickWord(pick, i)); setChecked(false); }}>{word}</button>)}</div>
    </fieldset>
    <p aria-live="polite" aria-atomic="true">{selection ? "Seçimin · " + scene.words.slice(selection.start, selection.end + 1).join(" ") : "Henüz sözcük seçmedin."}</p>
    <div className="group-actions">
      <button type="button" className="secondary" disabled={!pick} onClick={() => { setPick(null); setChecked(false); }}>Sözcükleri temizle</button>
      <button type="button" className="primary" disabled={!assessment} onClick={() => setChecked(true)}>Yanıtımı kontrol et</button>
    </div>
    <div role="status" aria-atomic="true">{answer && <p>
      <strong>{answer.correct ? "Doğru. " + group.text + "." : "Yeniden incele."}</strong> {answer.note}
    </p>}</div>
    {answer?.correct && <button type="button" className="primary" onClick={advance}>{last ? "Baştan çöz" : "Sıradaki öge"}</button>}
    <Evidence scene={scene} count={solved} />
  </>;
}

export default function SentenceGroupsFigure({ reference = false }: { reference?: boolean }) {
  const [active, setActive] = useState(0);
  return <figure className="sentence-groups">
    <figcaption>{reference ? "İki cümlede özne ve yönelme" : "Fırında iki an · Özgün alıştırma"}</figcaption>
    {reference ? stories.map((scene, i) => <div className="group-example" key={scene.title}>
      <h3>{scene.title}</h3>
      <p>{scene.sentence}</p>
      <BakeryScene scene={scene} returning={i === 1} focus="predicate" />
      <Evidence scene={scene} count={order.length} />
    </div>) : <>
      <fieldset><legend>Bir cümle seç</legend>
        <div>{stories.map((scene, i) => <button key={scene.title} type="button" className="secondary"
          aria-pressed={active === i} onClick={() => setActive(i)}>{scene.title}</button>)}</div>
      </fieldset>
      <Search key={active} scene={stories[active]} returning={active === 1} />
    </>}
  </figure>;
}
