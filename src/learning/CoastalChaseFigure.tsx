import { useState } from "react";
import { CoastalChaseDrawing } from "./CoastalChaseDrawing";
import { clock, coastalChase, km, minuteLimit, portQuestion, type Chase } from "./coastalChase";
import "./coastalChase.css";

function Reading({ state }: { state: Chase }) {
  const { coach, cyclist, minute, gap } = state;
  return <div className="coastal-reading">
    <p><strong>Saat {clock(minute)} · {state.reading}</strong></p>
    <p>□ Otobüs {coach.phase}.<br />0,5 × {coach.elapsed} = {km(coach.position)} km</p>
    <p>○ Bisikletli {cyclist.phase}.<br />3 + 0,25 × {cyclist.elapsed} = {km(cyclist.position)} km</p>
    {gap === 0 ? <>
      <p><strong>Kesişim · {minute} dk, {km(state.where)} km</strong></p>
      <p>{state.solution}</p>
    </> : <p>{gap > 0 ? "Kare dairenin altında. Saati ileri al." : "Kare dairenin üstünde. Buluşma anını geçtin, saati geri al."}</p>}
  </div>;
}

function WorkedChase() {
  return <figure className="coastal-chase" data-mode="sheet">
    <figcaption>Biri beklerken de aynı konuma gelebilirler</figcaption>
    <p>Otobüs 0. kilometreden dakikada 0,5 km, bisikletli 3. kilometreden dakikada 0,25 km hızla aynı yöne gidiyor. Süreyi 08.00’den itibaren say.</p>
    <div className="coastal-panes">
      {[[3, 0], [0, 8]].map(([bus, bike]) => {
        const { meeting } = coastalChase(bus, bike, 0);
        const state = coastalChase(bus, bike, meeting);
        return <div key={bus}>
          <p><strong>Kalkış · Otobüs {clock(bus)}, bisikletli {clock(bike)}</strong></p>
          <CoastalChaseDrawing state={state} />
          <Reading state={state} />
        </div>;
      })}
    </div>
    <p>İkinci örnekte 0,5t = 3 + 0,25(t − 8) yazarsan t = 4 bulursun. Oysa 4. dakikada bisikletli hâlâ 3. kilometrede. Hareket denklemini ancak 8. dakikadan itibaren kullanabilirsin.</p>
  </figure>;
}

function Transfer() {
  const [choice, choose] = useState<number>();
  const [checked, check] = useState(false);
  return <div className="coastal-transfer">
    <fieldset>
      <legend>{portQuestion.prompt}</legend>
      {portQuestion.options.map(({ text }, index) => <button key={text} type="button" className="secondary"
        aria-pressed={choice === index} onClick={() => { choose(index); check(false); }}>{text}</button>)}
    </fieldset>
    <button type="button" disabled={choice === undefined || checked} onClick={() => check(true)}>Buluşma saatini kontrol et</button>
    <p role="status">{checked && choice !== undefined && <>
      <strong>{choice === portQuestion.correct ? "Doğru." : "Bir daha dene."}</strong> {portQuestion.options[choice].why}
    </>}</p>
  </div>;
}

function Time({ label, value, max, change }: { label: string; value: number; max: number; change: (v: number) => void }) {
  return <label>{label} · <strong>{clock(value)}</strong>
    <input aria-label={label} type="range" min={0} max={max} value={value} aria-valuetext={clock(value)}
      onChange={e => change(e.currentTarget.valueAsNumber)} />
  </label>;
}

export default function CoastalChaseFigure({ reference = false }: { reference?: boolean }) {
  const [bus, setBus] = useState(3);
  const [bike, setBike] = useState(0);
  const [time, setTime] = useState(12);
  if (reference) return <WorkedChase />;
  const state = coastalChase(bus, bike, time);
  return <figure className="coastal-chase" data-mode="lesson">
    <figcaption>Saati kaydır, kare ile daireyi üst üste getir.</figcaption>
    <div className="coastal-panes">
      <Time label="Otobüsün kalkışı" value={bus} max={6} change={setBus} />
      <Time label="Bisikletlinin çıkışı" value={bike} max={8} change={setBike} />
    </div>
    <div className="coastal-panes">
      <div>
        <CoastalChaseDrawing state={state} />
        <Time label="Ortak saat" value={time} max={minuteLimit} change={setTime} />
        <div role="group" aria-label="Zamanı değiştir">
          <button type="button" className="secondary" disabled={time === 0} onClick={() => setTime(time - 1)}>Bir dakika geri</button>
          <button type="button" className="secondary" disabled={time === minuteLimit} onClick={() => setTime(time + 1)}>Bir dakika ileri</button>
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true"><Reading state={state} /></div>
    </div>
    <p>Şimdi otobüsü 08.00’de, bisikletliyi 08.08’de yola çıkar. Bu kez iki çizgi hangi parçada kesişiyor?</p>
    <Transfer />
  </figure>;
}
