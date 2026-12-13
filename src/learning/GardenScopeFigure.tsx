import { useState } from "react";
import { focusKeys, inspectGarden, originalDiary, readings, stationery, type Diary, type Focus } from "./gardenScope";
import { GardenStage } from "./GardenStage";
import "./gardenScope.css";

function Reading({ diary, focus }: { diary: Diary; focus: Focus }) {
  const record = inspectGarden(diary, focus);
  return <div className="garden-reading">
    <GardenStage record={record}/>
    <details>
      <summary>Sulama kaydını metin olarak oku</summary>
      <table>
        <caption>Günün bütün kayıtları</caption>
        <thead><tr><th scope="col">Kim?</th><th scope="col">Ne yaptı?</th></tr></thead>
        <tbody>{record.cells.map(cell => <tr key={cell.who + cell.bed}>
          <th scope="row">{cell.who}</th><td>{cell.bed} {cell.watered ? "suladı" : "sulamadı"}</td>
        </tr>)}</tbody>
      </table>
    </details>
    <div role="status" aria-atomic="true">
      <p><strong>{record.sentence}</strong></p>
      <p>{record.check} · {record.count}</p>
      <p><strong>{record.matches ? "Kayıtla uyumlu." : "Kayıtla çelişiyor."}</strong> {record.reason}</p>
      {record.note && <p>{record.note}</p>}
    </div>
  </div>;
}

function Stationery() {
  const [choice, setChoice] = useState<number | null>(null);
  const answer = choice === null ? null : stationery[choice];
  return <fieldset className="garden-transfer">
    <legend>Şimdi kırtasiyede dene</legend>
    <p>Bugün Kerem bir kalem ve bir defter, Elif bir defter aldı. Başka alışveriş olmadı. Hangi cümle kayda uyuyor?</p>
    {stationery.map(({ text }, i) => <button key={text} className="secondary" type="button"
      aria-pressed={i === choice} onClick={() => setChoice(i)}>{text}</button>)}
    <div role="status" aria-atomic="true">{answer && <p><strong>{answer.correct ? "Doğru." : "Tekrar düşün."}</strong> {answer.reason}</p>}</div>
  </fieldset>;
}

function Workshop() {
  const [diary, setDiary] = useState(originalDiary);
  const [focus, setFocus] = useState<Focus>("flowers");
  return <>
    <p>Bugün bahçede yalnız Ece ile Can çalıştı. Bütün sulamalar çizelgede. İlk cümle kayıtla çelişiyor. Önce kayda dokunmadan cümleyi düzelt.</p>
    <fieldset>
      <legend>Neyi sınırlandıracaksın?</legend>
      {focusKeys.map(k => <button key={k} type="button" className="secondary" aria-pressed={focus === k}
        onClick={() => setFocus(k)}>{readings[k].label}</button>)}
    </fieldset>
    <Reading diary={diary} focus={focus}/>
    <fieldset>
      <legend>Başka bir günü canlandır</legend>
      <p>Seçili kayıtları kaldırıp ekle. Aynı cümle hangi durumda geçerliliğini yitiriyor?</p>
      <button type="button" className="secondary" aria-pressed={diary.eceTulips}
        onClick={() => setDiary({ ...diary, eceTulips: !diary.eceTulips })}>Ece laleleri suladı</button>
      <button type="button" className="secondary" aria-pressed={diary.canRoses}
        onClick={() => setDiary({ ...diary, canRoses: !diary.canRoses })}>Can gülleri suladı</button>
      <button type="button" className="text-button" onClick={() => { setDiary(originalDiary); setFocus("flowers"); }}>İlk güne dön</button>
    </fieldset>
    <Stationery/>
  </>;
}

export default function GardenScopeFigure({ reference = false }: { reference?: boolean }) {
  return <figure className="garden-scope">
    <figcaption>Bahçedeki gözlem notunu düzelt</figcaption>
    {reference ? <>
      <p>Bu günün tüm sulama kayıtları aşağıda. İlk cümlede Ece’nin satırına, düzeltilmiş cümlede güllerin sütununa bak.</p>
      <Reading diary={originalDiary} focus="flowers"/>
      <Reading diary={originalDiary} focus="people"/>
    </> : <Workshop/>}
  </figure>;
}
