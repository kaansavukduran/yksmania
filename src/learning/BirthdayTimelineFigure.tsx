import { useState } from "react";
import { BirthdayCalendar } from "./BirthdayCalendar";
import { birthdayView, otherBirthdays, type BirthdayView } from "./birthdayTimeline";
import "./birthdayTimeline.css";

function Reading({ view }: { view: BirthdayView }) {
  const { nil, umut, gap } = view;
  return <div className="birthday-reading">
    <p><strong>{view.label}</strong> {view.anniversary}</p>
    <p>Nil · {nil.years} yıl {nil.extra} ay ({nil.total} ay)<br />Umut · {umut.years} yıl {umut.extra} ay ({umut.total} ay)</p>
    <p>Tamamlanan yılları çıkarırsan {nil.years} − {umut.years} = {view.wholeYearGap} bulursun.</p>
    <p>{view.subtraction}</p>
    <p><strong>{nil.total} − {umut.total} = {gap} ay = {Math.floor(gap / 12)} yıl {gap % 12} ay</strong></p>
  </div>;
}

function WorkedBirthdays() {
  return <figure className="birthday-timeline">
    <figcaption>İki doğum gününde de aradaki süreyi ölç</figcaption>
    <p>Nil 1 Mart 2010’da, Umut 1 Eylül 2014’te doğdu.</p>
    <div className="birthday-comparison">
      {[birthdayView(2), birthdayView(8)].map(view => <div key={view.index}>
        <BirthdayCalendar view={view} />
        <Reading view={view} />
      </div>)}
    </div>
    <p>Altı ay sonra iki işaret de altı çizgi sağa kaydı. Yaşların toplamı 12 ay arttı. Aralarındaki 54 aylık mesafe aynı kaldı.</p>
  </figure>;
}

function AnotherPair() {
  const [choice, choose] = useState<number>();
  const [checked, check] = useState(false);
  return <div className="birthday-transfer">
    <fieldset>
      <legend>{otherBirthdays.prompt}</legend>
      {otherBirthdays.options.map(({ text }, index) => <button key={text} type="button" className="secondary"
        aria-pressed={choice === index} onClick={() => { choose(index); check(false); }}>{text}</button>)}
    </fieldset>
    <button type="button" className="primary" disabled={choice === undefined || checked} onClick={() => check(true)}>Yaş farkını kontrol et</button>
    <p role="status">{checked && choice !== undefined && <>
      <strong>{choice === otherBirthdays.correct ? "Doğru." : "Bir daha dene."}</strong> {otherBirthdays.options[choice].why}
    </>}</p>
  </div>;
}

export default function BirthdayTimelineFigure({ reference = false }: { reference?: boolean }) {
  const [index, setIndex] = useState(1);
  if (reference) return <WorkedBirthdays />;
  const view = birthdayView(index);
  const january = index - view.month;
  return <figure className="birthday-timeline">
    <figcaption>Doğum günlerinde iki işaretin arası değişiyor mu?</figcaption>
    <div className="birthday-comparison">
      <div>
        <BirthdayCalendar view={view} />
        <input type="range" min={0} max={23} value={index} aria-label="Ortak tarih" aria-valuetext={view.label}
          onChange={event => setIndex(event.currentTarget.valueAsNumber)} />
        <div role="group" aria-label="Takvimde ilerle veya geri git">
          <button type="button" className="secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}>Bir ay önce</button>
          <button type="button" className="secondary" disabled={index === 23} onClick={() => setIndex(index + 1)}>Bir ay sonra</button>
          <button type="button" className="secondary" onClick={() => setIndex(index < 12 ? index + 12 : index - 12)}>
            {index < 12 ? "Bir yıl ileri" : "Bir yıl geri"}
          </button>
          <button type="button" className="secondary" onClick={() => setIndex(january + 2)}>Nil’in doğum günü</button>
          <button type="button" className="secondary" onClick={() => setIndex(january + 8)}>Umut’un doğum günü</button>
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true"><Reading view={view} /></div>
    </div>
    <AnotherPair />
  </figure>;
}
