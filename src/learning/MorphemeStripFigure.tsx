import { useState } from "react";
import { assembleWord, initialParts, roles, type WordParts } from "./morphemeStrip";
import { MorphemeStage } from "./MorphemeStage";
import "./morphemeStrip.css";

function Reading({ parts }: { parts: WordParts }) {
  const word = assembleWord(parts);
  return <div className="morpheme-reading">
    <MorphemeStage word={word}/>
    <div role="status" aria-atomic="true">
      <p>{word.lead} <strong>{word.word}</strong> {word.tail}</p>
      <p>{word.pieces.map(p => p.text).join(" + ")} · <strong>{word.structure}</strong></p>
      <p>{word.player ? "Davul köküne -cu gelince davulcu gövdesi oluşur. Artık çalgıyı çalan kişiden söz ediyoruz."
        : "Kök, çalgının adı olan davul. Yapım eki yok."} {word.plural && "Çokluk eki -lar, sayıyı birden çoğa çıkarır."}</p>
      <p>{word.meaning} {word.comparison}</p>
    </div>
  </div>;
}

function Workshop() {
  const [parts, set] = useState(initialParts);
  return <>
    <p>Davulu çalan kişiyi nasıl adlandırırsın? Çokluk ekini de takıp cümleleri değiştir. Yazım aynı kalsa bile son ekin görevi değişiyor mu?</p>
    <fieldset>
      <legend>Ekleri tak veya çıkar</legend>
      <button type="button" className="secondary" aria-pressed={parts.player}
        onClick={() => set({ ...parts, player: !parts.player })}>-cu · Yapım</button>
      <button type="button" className="secondary" aria-pressed={parts.plural}
        onClick={() => set({ ...parts, plural: !parts.plural })}>-lar · Çokluk</button>
    </fieldset>
    <fieldset>
      <legend>Cümledeki kullanım</legend>
      {roles.map(role => <button type="button" key={role} className="secondary" aria-pressed={parts.role === role}
        onClick={() => set({ ...parts, role })}>{role}</button>)}
    </fieldset>
    <Reading parts={parts} />
    <button type="button" className="text-button" onClick={() => set(initialParts)}>Köke dön</button>
  </>;
}

export default function MorphemeStripFigure({ reference = false }: { reference?: boolean }) {
  return <figure className="morpheme-strip">
    <figcaption>Davul mu, davulcu mu?</figcaption>
    {reference ? <>
      <p>Kök ve yapım eki birlikte gövdeyi kurar. Kesik çizgili kutular çekim eklerini gösterir. İki örnekte de son ekin hangi ilişkiyi kurduğuna bak.</p>
      <Reading parts={{ player: true, plural: true, role: "İyelik" }}/>
      <Reading parts={{ player: true, plural: true, role: "Belirtme" }}/>
    </> : <Workshop/>}
  </figure>;
}
