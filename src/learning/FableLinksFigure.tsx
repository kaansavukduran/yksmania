import { useState } from "react";
import { checkRoles, links, readFable, roles, transfer, voices, type Link, type Role, type Voice } from "./fableLinks";
import { FableStage } from "./FableStage";
import "./fableLinks.css";

function Reading({ link, voice }: { link: Link; voice: Voice }) {
  const scene = readFable(link, voice);
  return <div className="fable-reading">
    <FableStage scene={scene}/>
    <div role="status" aria-atomic="true">
      <p><strong>{scene.feeling && voice + " "}{scene.sentence}</strong></p>
      <p><strong>{scene.role} · {scene.outcome}</strong></p>
      <p>{scene.meaning}</p>
      <p>{scene.reaction}</p>
    </div>
  </div>;
}

function NewFable() {
  const [picks, setPicks] = useState<(Role | "")[]>(transfer.map(() => ""));
  const [checked, setChecked] = useState(false);
  const result = checked ? checkRoles(picks) : [];
  return <fieldset className="fable-transfer">
    <legend>Yeni bir masalda dene</legend>
    <p>Hey! Kunduz ile köstebek dalları ip ile bağladılar.</p>
    {transfer.map(({ part }, i) => <label key={part}>{part}
      <select value={picks[i]} onChange={event => {
        const next = event.currentTarget.value as Role | "";
        setPicks(picks.map((old, index) => index === i ? next : old));
        setChecked(false);
      }}>
        <option value="">Seç</option>
        {roles.map(role => <option key={role}>{role}</option>)}
      </select>
    </label>)}
    <button type="button" className="secondary" disabled={picks.includes("")} onClick={() => setChecked(true)}>Görevleri kontrol et</button>
    <div role="status" aria-atomic="true">{result.map(({ part, correct, reason }) =>
      <p key={part}><strong>{part} · {correct ? "Doğru" : "Tekrar düşün"}</strong> {reason}</p>
    )}</div>
  </fieldset>;
}

function Experiment() {
  const [link, setLink] = useState<Link>("ve");
  const [voice, setVoice] = useState<Voice>("Ünlem yok");
  return <>
    <p>Baykuşun cümlesinde “ve” yerine “ile” koy. Sonra “fırça ile” seç. İki kullanımda da “ile” aynı işi mi yapıyor?</p>
    <fieldset>
      <legend>Bağı değiştir</legend>
      {links.map(item => <button key={item} type="button" className="secondary" aria-pressed={link === item}
        onClick={() => setLink(item)}>{item}</button>)}
    </fieldset>
    <fieldset>
      <legend>Baykuşun tepkisi</legend>
      {voices.map(item => <button key={item} type="button" className="secondary" aria-pressed={voice === item}
        onClick={() => setVoice(item)}>{item}</button>)}
    </fieldset>
    <Reading link={link} voice={voice}/>
    <NewFable/>
  </>;
}

export default function FableLinksFigure({ reference = false }: { reference?: boolean }) {
  return <figure className="fable-links">
    <figcaption>Baykuşun anlattığı masal</figcaption>
    {reference ? <>
      <p>İlk cümlede iki adı bağlayan “ile” yerine “ve” gelebilir. İkincide “ile” kendinden önceki adla birlikte aracı gösterir.</p>
      <Reading link="ile" voice="Yaşasın!"/>
      <Reading link="fırça ile" voice="Eyvah!"/>
      <p>“Sincap ya da tavşan kapıyı boyadı.” sözünde ise iki olasılık var. Boyayanı kesin olarak seçemeyiz.</p>
    </> : <Experiment/>}
  </figure>;
}
