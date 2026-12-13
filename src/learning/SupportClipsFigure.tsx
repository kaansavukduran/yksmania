import { useState } from "react";
import { evidence, mainIdea, readSupports, type ClipId } from "./supportClips";
import { SupportRack } from "./SupportRack";
import "./supportClips.css";

function Reading({ removed }: { removed: readonly ClipId[] }) {
  const reading = readSupports(removed);
  return <>
    <SupportRack reading={reading} />
    <div role="status" aria-atomic="true">
      <strong>{reading.count} / {reading.plates.length} düşünce destekleniyor.</strong>
      <dl>{reading.plates.map((plate, index) => <div key={plate.key}>
        <dt>{plate.text}</dt>
        <dd>{reading.reasons[index]}</dd>
      </div>)}</dl>
    </div>
  </>;
}

function Experiment() {
  const [removed, setRemoved] = useState<ClipId[]>([]);
  return <>
    <p>Her mandal bir cümleyi, her levha bir yardımcı düşünceyi gösterir. Bir cümleyi seçip çıkar. Geri koymak için tekrar seç.</p>
    <fieldset>
      <legend>Hangi cümleleri çıkaracaksın?</legend>
      <p>{mainIdea}</p>
      {evidence.map(e => {
        const out = removed.includes(e.id);
        return <button type="button" className="secondary" key={e.id} aria-pressed={out}
          onClick={() => setRemoved(out ? removed.filter(id => id !== e.id) : [...removed, e.id])}>
          <span className="clip-number">{e.id}</span>
          <span><span className="clip-sentence">{e.text}</span><strong>{out ? "Geri koy" : "Çıkar"}</strong></span>
        </button>;
      })}
    </fieldset>
    <Reading removed={removed} />
    <button type="button" className="text-button" disabled={!removed.length} onClick={() => setRemoved([])}>Tüm cümleleri geri koy</button>
    <p>Son mandal da açılırsa levha iner. Cümlelerin sayısı bir görüşün doğruluğunu ölçmez. Burada yalnızca paragrafta dayanağının kalıp kalmadığına bakıyoruz.</p>
  </>;
}

export default function SupportClipsFigure({ reference = false }: { reference?: boolean }) {
  return <figure className="support-clips">
    <figcaption>Dayanakları bul</figcaption>
    {reference ? <>
      <p>{mainIdea} {evidence.map(e => <span key={e.id}>({e.id}) {e.text} </span>)}</p>
      <p>Levhayı tutan mandallar, o düşünceyi destekleyen cümlelerdir.</p>
      <div className="support-worked">
        <strong>I çıkınca</strong>
        <Reading removed={["I"]} />
      </div>
      <div className="support-worked">
        <strong>Yalnız III çıkınca</strong>
        <Reading removed={["III"]} />
      </div>
    </> : <Experiment />}
  </figure>;
}
