import { useState } from "react";
import { passages } from "./idiomComparison";
import "./idiomComparison.css";

const forms = { idiom: "Kalıplaşmış söz", plain: "Yalın karşılık", different: "Başka bir ifade" } as const;
type Form = keyof typeof forms;

export default function IdiomComparison({ reference = false }: { reference?: boolean }) {
  const [index, setIndex] = useState(0);
  const [form, setForm] = useState<Form>("idiom");
  const passage = passages[index];
  const same = form !== "different";
  return <figure className="idiom-comparison">
    <figcaption>Olay ile söyleyişi karşılaştır</figcaption>
    {reference ? <table><caption>Bir kalıp değişince olay ve görüntü</caption>
      <thead><tr><th scope="col">Söz ve karşılığı</th><th scope="col">Ortak anlam ve anlatım</th></tr></thead>
      <tbody>{passages.map(p => <tr key={p.title}><th scope="row">{p.idiom} <span>{p.plain}</span></th>
        <td>{p.meaning} {p.image}</td></tr>)}</tbody></table> : <>
      <fieldset><legend>Bir olay seç</legend>{passages.map((p,i) => <button type="button" className="secondary"
        key={p.title} aria-pressed={i === index} onClick={() => {setIndex(i);setForm("idiom");}}>{p.title}</button>)}</fieldset>
      <p>{passage.opening}</p>
      <fieldset><legend>Cümledeki sözü değiştir</legend>{(Object.keys(forms) as Form[]).map(f =>
        <button type="button" className="secondary" key={f} aria-pressed={f === form} onClick={() => setForm(f)}>{forms[f]}</button>)}</fieldset>
      <div className="idiom-readings" aria-label="Cümlenin iki okuması">
        <p><strong>İlk söyleyiş</strong>{passage.subject}<mark>{passage.idiom}</mark>.</p>
        <p><strong>Seçtiğin söyleyiş</strong>{passage.subject}<mark>{passage[form]}</mark>.</p>
      </div>
      <table className="idiom-map"><caption>Söz değişince kim ve sonuç nasıl değişiyor?</caption>
        <thead><tr><th scope="col">Söyleyiş</th><th scope="col">Kim veya ne?</th><th scope="col">Olaydaki sonuç</th></tr></thead>
        <tbody>
          <tr><th scope="row">İlk söz</th><td>{passage.actor}</td><td>{passage.outcome}</td></tr>
          <tr><th scope="row">Seçimin</th><td>{same ? passage.actor : passage.otherActor}</td><td>{same ? passage.outcome : passage.otherOutcome}</td></tr>
        </tbody>
      </table>
      <div role="status">
        <p><b>{form === "idiom" ? passage.kind : same ? "Olay korundu" : "Anlam değişti"}</b> · {same ? passage.meaning : passage.difference}</p>
        <p>{form === "idiom" ? passage.image : form === "plain" ? "Yalın ifade sonucu doğrudan söylüyor. " + passage.image : "İki söyleyişi ilk cümlelerde verilen olayla yeniden karşılaştır."}</p>
      </div>
    </>}
  </figure>;
}
