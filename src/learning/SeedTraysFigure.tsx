import { useState } from "react";
import { firstTrays, readTrays } from "./seedTrays";
import { SeedTrayStage } from "./SeedTrayStage";
import "./seedTrays.css";

type Props = { reference?: boolean };
type Mode = "whole" | "share";
const trials = {
  whole: { question: "Altı eşit dolu kasanın üçü gidince 9 fide kaldı. Başlangıçta kaç fide vardı?",
    choices: ["12 fide", "18 fide", "27 fide"], answer: "18 fide",
    reason: "Kalan üç kasada 9 fide varsa her kasada 3 fide var. Altı kasada 6 × 3 = 18 fide vardı." },
  share: { question: "Altı kasadaki 18 fideyi eşit paylaştırdın. 12 fide göndermek için paydası 6 olan kesrin payı kaç olmalı?",
    choices: ["2", "3", "4"], answer: "4",
    reason: "Her kasada 18 ÷ 6 = 3 fide var. 12 ÷ 3 = 4 kasa gerekir. Gönderilen kısım 4/6." },
};

function Reading({ values, mode }: { values: typeof firstTrays; mode: Mode }) {
  const row = readTrays(values);
  return <div className="tray-reading">
    <SeedTrayStage row={row}/>
    <div role="status" aria-atomic="true">
      <p>{row.note}</p>
      <p>{row.total} ÷ 6 = {row.per} fide</p>
      {mode === "whole" ? <>
        <p>Kalan · 4 × {row.per} = {row.left} fide</p>
        <strong>{row.left === 20 ? "Kalan 20 fide. İlk toplam 30 fideydi."
          : row.left < 20 ? "Kalan 20’den az. İlk toplamı artır." : "Kalan 20’den fazla. İlk toplamı azalt."}</strong>
      </> : <>
        <p>Giden · {row.total} × {row.sent}/6 = {row.shipped} fide</p>
        <strong>{row.answer}</strong>
      </>}
    </div>
  </div>;
}

function Experiment({ mode }: { mode: Mode }) {
  const [values, set] = useState(firstTrays);
  const [choice, choose] = useState("");
  const trial = trials[mode];
  return <>
    <p>{mode === "whole" ? "İki kasa yola çıktı, geride 20 fide kaldı. Başlangıçtaki fide sayısını değiştir. Hangi değer kalan dört kasada tam 20 fide veriyor?"
      : "12 fide isteniyor. Bütünü seç, sonra payı değiştir. Kasaları açmadan 12 fideye ulaş. Bütünü 30 yapınca ne oluyor?"}</p>
    <label>Başlangıçtaki fide sayısı · {values.total}
      <input type="range" min={12} max={36} step={6} value={values.total} aria-label="Başlangıçtaki fide sayısı"
        onChange={e => set({ ...values, total: e.currentTarget.valueAsNumber })}/>
    </label>
    {mode === "share" && <label>Gönderilen kasa sayısı · {values.sent}
      <input type="range" min={0} max={6} step={1} value={values.sent} aria-label="Gönderilen kasa sayısı"
        onChange={e => set({ ...values, sent: e.currentTarget.valueAsNumber })}/>
    </label>}
    <Reading values={values} mode={mode}/>
    <button type="button" className="text-button" onClick={() => set(firstTrays)}>İlk düzene dön</button>
    <fieldset>
      <legend>Başka bir sevkiyatta dene</legend>
      <p>{trial.question}</p>
      {trial.choices.map(item => <button type="button" className="secondary" key={item}
        aria-pressed={choice === item} onClick={() => choose(item)}>{item}</button>)}
      <div role="status" aria-atomic="true">{choice && <p>
        <strong>{choice === trial.answer ? "Doğru." : "Tekrar düşün."}</strong> {trial.reason}
      </p>}</div>
    </fieldset>
  </>;
}

function Trays({ mode, reference }: Props & { mode: Mode }) {
  return <figure className="seed-trays">
    <figcaption>Altı kasanın her birinde aynı sayıda fide var</figcaption>
    {reference ? mode === "whole" ? <>
      <p>İki kasa gidince kalan 20 fideyi dört kasaya paylaştır. 20 ÷ 4 = 5. İlk toplam 6 × 5 = 30.</p>
      <Reading mode={mode} values={{ total: 30, sent: 2 }}/>
    </> : <>
      <p>12 fide göndermek için önce 24, sonra 36 fideli düzeni karşılaştır.</p>
      <Reading mode={mode} values={{ total: 24, sent: 3 }}/>
      <Reading mode={mode} values={{ total: 36, sent: 2 }}/>
    </> : <Experiment mode={mode}/>}
  </figure>;
}

export function WholeTraysFigure(props: Props) { return <Trays mode="whole" {...props}/>; }
export function ShareTraysFigure(props: Props) { return <Trays mode="share" {...props}/>; }
