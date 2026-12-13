import { useState } from "react";
import { assessBroadcast, broadcast, conjugate, moods, nearestTurn, persons, slot } from "./verbDial";
import { VerbWheels } from "./VerbWheels";
import "./verbDial.css";

function Reading({ form }: { form: ReturnType<typeof conjugate> }) {
  return <div className="verb-reading" aria-live="polite" aria-atomic="true">
    <p><strong>{form.sentence}</strong></p>
    <p><b>{form.analysis}</b> · {form.mood.label}, {form.person.label} kişi ({form.person.pronoun}).</p>
    <p>{form.spelling} {form.personNote} {form.meaning}</p>
  </div>;
}

function Studio() {
  const [choices, setChoices] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const assessment = assessBroadcast(choices);
  function pick(index: number, answer: number) {
    const next = [...choices];
    next[index] = answer;
    setChoices(next);
    setChecked(false);
  }
  return <div className="verb-studio">
    <p><strong>Özgün alıştırma</strong></p>
    <p>“{broadcast.sentence}”</p>
    {broadcast.questions.map((q, index) => <fieldset key={q.prompt}>
      <legend>{q.prompt}</legend>
      <div>{q.choices.map((choice, answer) => <button key={choice} type="button" className="secondary"
        aria-pressed={choices[index] === answer} onClick={() => pick(index, answer)}>{choice}</button>)}</div>
    </fieldset>)}
    <button type="button" className="primary" onClick={() => setChecked(true)} disabled={!assessment}>Yanıtımı kontrol et</button>
    <div role="status" aria-atomic="true">
      {checked && assessment && <p><strong>{assessment.correct ? "Doğru." : "Yeniden incele."}</strong> {assessment.note}</p>}
    </div>
  </div>;
}

function Workshop() {
  const [mood, setMood] = useState(0);
  const [person, setPerson] = useState(0);
  const [tomorrow, setTomorrow] = useState(false);
  function choose(wheel: "mood" | "person", index: number) {
    if (wheel === "person") setPerson(nearestTurn(person, index));
    else if (index !== slot(mood)) {
      setMood(nearestTurn(mood, index));
      setTomorrow(false);
    }
  }
  return <>
    <VerbWheels mood={mood} person={person} choose={choose} />
    <fieldset><legend>İç halka · Kip eki</legend>
      <div>{moods.map((m, i) => <button type="button" key={m.suffix} className="secondary"
        aria-label={`-${m.suffix} · ${m.label}`} aria-pressed={slot(mood) === i}
        onClick={() => choose("mood", i)}>-{m.suffix}</button>)}</div>
    </fieldset>
    <fieldset><legend>Dış halka · Kişi</legend>
      <div>{persons.map((p, i) => <button type="button" key={p.pronoun} className="secondary"
        aria-pressed={slot(person) === i} onClick={() => choose("person", i)}>{p.pronoun}</button>)}</div>
    </fieldset>
    {slot(mood) === 0 && <fieldset><legend>Yalnızca zaman sözünü değiştir</legend>
      <div>{["Şu an", "Yarın"].map((text, i) => <button type="button" key={text} className="secondary"
        aria-pressed={tomorrow === Boolean(i)} onClick={() => setTomorrow(Boolean(i))}>{text}</button>)}</div>
    </fieldset>}
    <Reading form={conjugate(mood, person, tomorrow)} />
    <Studio />
  </>;
}

export default function VerbDialFigure({ reference = false }: { reference?: boolean }) {
  return <figure className="verb-dial">
    <figcaption>Kökten dışarı doğru kip ve kişi eklerini oku.</figcaption>
    {reference ? <>
      <VerbWheels mood={0} person={0} />
      <Reading form={conjugate(0, 0)} />
      <Reading form={conjugate(0, 0, true)} />
      <VerbWheels mood={1} person={3} />
      <Reading form={conjugate(1, 3)} />
      <Reading form={conjugate(2, 3)} />
    </> : <Workshop />}
  </figure>;
}
