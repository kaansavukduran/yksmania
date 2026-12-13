import { useState } from "react";
import { readKite, subjects, transferCases, voices, type Subject, type Voice } from "./kiteVoice";
import { KiteStage } from "./KiteStage";
import "./kiteVoice.css";

function Reading({ voice, named }: { voice: Voice; named: boolean }) {
  const scene = readKite(voice, named);
  return <div className="kite-reading">
    <KiteStage scene={scene}/>
    <div role="status" aria-atomic="true">
      <p><strong>{scene.sentence}</strong></p>
      <p>{scene.voice} · {scene.breakdown}{scene.passive && " · -ıl edilgenlik eki"}</p>
      <p>{scene.relation}</p>
      <p>{scene.reason}</p>
    </div>
  </div>;
}

function NewSentences() {
  const [picks, setPicks] = useState<(Subject | "")[]>(transferCases.map(() => ""));
  const [checked, setChecked] = useState(false);
  return <fieldset className="kite-transfer">
    <legend>Yeni cümlelerde özneyi bul</legend>
    {transferCases.map(({ text }, i) => <label key={text}>{text}
      <select value={picks[i]} onChange={event => {
        const next = event.currentTarget.value as Subject | "";
        setPicks(picks.map((old, index) => index === i ? next : old));
        setChecked(false);
      }}>
        <option value="">Seç</option>
        {subjects.map(subject => <option key={subject}>{subject}</option>)}
      </select>
    </label>)}
    <button type="button" className="secondary" disabled={picks.includes("")} onClick={() => setChecked(true)}>Özneleri kontrol et</button>
    <div role="status" aria-atomic="true">{checked && transferCases.map(({ text, subject, reason }, i) =>
      <p key={text}><strong>{text} {subject === picks[i] ? "Doğru" : "Tekrar düşün"} · {subject}</strong> {reason}</p>
    )}</div>
  </fieldset>;
}

function Workshop() {
  const [voice, setVoice] = useState<Voice>("Etken");
  const [named, setNamed] = useState(true);
  return <>
    <p>Yalnızca ekrandaki cümleyi kanıt say. Yapanın adını kaldırıp iki yüklemi karşılaştır. Ortadaki okları izleyerek uçurtmanın hangi göreve geçtiğini bul.</p>
    <fieldset>
      <legend>Yüklemin çatısı</legend>
      {voices.map(mode => <button type="button" key={mode} className="secondary" aria-pressed={mode === voice}
        onClick={() => setVoice(mode)}>{mode}</button>)}
    </fieldset>
    <fieldset>
      <legend>İşi yapan kişi</legend>
      <button type="button" className="secondary" aria-pressed={named} onClick={() => setNamed(true)}>Adı var</button>
      <button type="button" className="secondary" aria-pressed={!named} onClick={() => setNamed(false)}>Adı yok</button>
    </fieldset>
    <Reading voice={voice} named={named}/>
    <NewSentences/>
  </>;
}

export default function KiteVoiceFigure({ reference = false }: { reference?: boolean }) {
  return <figure className="kite-voice">
    <figcaption>Yama aynı, görevler değişiyor</figcaption>
    {reference ? <>
      <Reading voice="Etken" named/>
      <Reading voice="Edilgen" named={false}/>
      <p>“Uçurtmayı onardı.” cümlesi gizli özneli ve etkendir. “Uçurtma Ece tarafından onarıldı.” cümlesinde yapanın adı geçer, yüklem yine edilgendir.</p>
      <p>“Bu odada erken uyundu.” örneğinde geçişsiz fiil edilgenleşir. Nesne olmadığı için sözde özne de yoktur.</p>
    </> : <Workshop/>}
  </figure>;
}
