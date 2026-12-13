import { useState } from "react";
import { readBlocks, signedText, starts, type BlockSet } from "./signedBlocks";
import { SignedBlockStage } from "./SignedBlockStage";
import "./signedBlocks.css";

type Mode = keyof typeof starts;
type Props = { reference?: boolean };

function Reading({ values }: { values: BlockSet }) {
  const row = readBlocks(values);
  return <div className="signed-reading">
    <SignedBlockStage row={row}/>
    <div role="status" aria-atomic="true">
      <p><strong>{row.equation}</strong></p>
      <p>{row.sign} · {row.parity} · Tek terim sayısı {row.oddIndexes.length}</p>
      <p>{row.proof}</p>
    </div>
  </div>;
}

const trials = {
  sign: { prompt: "−5, −4, −3 ve −2 toplamı hangi grupta?", answer: "Negatif ve çift",
    choices: ["Negatif ve tek", "Negatif ve çift", "Pozitif ve çift"],
    reason: "İki tek terim var. İkisinden artan eksi birimler −2 eder. Toplam −14, yani negatif ve çift." },
  run: { prompt: "−4, −2, 0, 2 dizisine aynı adımla bir terim daha ekle. Yeni toplam nedir?", answer: "0 ve çift",
    choices: ["0 ve tek", "4 ve çift", "0 ve çift"],
    reason: "Yeni terim 4. İlk dört terimin toplamı −4 idi. −4 + 4 = 0 ve 0 çifttir." },
};

function Experiment({ mode }: { mode: Mode }) {
  const [values, set] = useState<BlockSet>(starts[mode]);
  const [choice, choose] = useState("");
  const trial = trials[mode];
  const { start, count, step } = values;
  return <>
    <p>{mode === "sign" ? "Önce 0, sonra 1 ekle. Toplam negatifken çift olabilir mi?"
      : "İki artarak ilerle. Sonra ilk terimi bir artır. Hangi başlangıçta toplam hep çift kalır?"}</p>
    <label>İlk terim · {signedText(start)}
      <input type="range" min={-6} max={3} step={1} value={start} aria-label="Blokların ilk terimi"
        onChange={event => set({ ...values, start: event.currentTarget.valueAsNumber })}/>
    </label>
    <fieldset>
      <legend>Ardışık terimlerin farkı</legend>
      {([1,2] as const).map(n => <button key={n} className="secondary" type="button"
        aria-pressed={step === n} onClick={() => set({ ...values, step: n })}>{n} artır</button>)}
    </fieldset>
    <Reading values={values}/>
    <fieldset>
      <legend>Terim sayısı · {count}</legend>
      <button type="button" className="secondary" disabled={count === 7}
        onClick={() => set({ ...values, count: count + 1 })}>Bir terim ekle</button>
      <button type="button" className="secondary" disabled={count === 1}
        onClick={() => set({ ...values, count: count - 1 })}>Son terimi çıkar</button>
      <button type="button" className="text-button" onClick={() => set(starts[mode])}>İlk diziye dön</button>
    </fieldset>
    <fieldset>
      <legend>Başka bir dizide dene</legend>
      <p>{trial.prompt}</p>
      {trial.choices.map(item => <button type="button" className="secondary" key={item}
        aria-pressed={choice === item} onClick={() => choose(item)}>{item}</button>)}
      <div role="status" aria-atomic="true">{choice && <p>
        <strong>{choice === trial.answer ? "Doğru." : "Tekrar düşün."}</strong> {trial.reason}
      </p>}</div>
    </fieldset>
  </>;
}

function Blocks({ mode, reference }: Props & { mode: Mode }) {
  const initial = starts[mode];
  return <figure className="signed-blocks">
    <figcaption>{mode === "sign" ? "Eksi birimleri ikişer ayır" : "Sıradaki terimi ekle"}</figcaption>
    <p>Çizginin üstünde artı, altında eksi birimler var. Her sıraya iki birim sığar. Tek kalanı halka gösterir. Alttaki bağ, iki artan birimin toplamını verir.</p>
    {reference ? <>
      <Reading values={initial}/>
      <p>{mode === "sign" ? "0 ve 1 ekle. Sıfır toplamı korur. Bir eklemek toplamı tek yapar."
        : "Adım 2, eklenecek terim 5. Adım çift olduğu hâlde yeni toplam tek olur."}</p>
      <Reading values={{ ...initial, count: 5 }}/>
    </> : <Experiment mode={mode}/>}
  </figure>;
}

export function SignedParityFigure(props: Props) { return <Blocks {...props} mode="sign"/>; }
export function ConsecutiveSumFigure(props: Props) { return <Blocks {...props} mode="run"/>; }
