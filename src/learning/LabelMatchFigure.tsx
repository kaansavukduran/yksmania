import { useState } from "react";
import { labels, labelMatch, signOrder, type Choice } from "./labelMatch";
import { workplaceImages } from "./sectionFigures/workplacePictogramFigure";
import "./labelMatch.css";

function Label({ choice }: { choice: Choice }) {
  const { sign, recognized } = labelMatch(choice);
  return <svg viewBox="0 0 236 188" role="img" aria-label={"Kap etiketinde " + sign.shape.toLocaleLowerCase("tr-TR") + "."}>
    <rect x="12" y="7" width="212" height="174" rx="24" fill="#93a8b4" stroke="#233747" strokeWidth="2" />
    <rect x="19" y="14" width="198" height="160" rx="18" fill="#cedde2" />
    <path d="M27 42V28Q27 22 38 22H197" stroke="#fff" strokeWidth="3" fill="none" />
    <rect x="39" y="18" width="158" height="152" rx="5" fill="white" stroke="#566878" strokeWidth="2" />
    <image data-symbol="" x="58" y="24" width="120" height="120" href={workplaceImages[sign.code]} />
    <text x="118" y="163" textAnchor="middle" fontSize="16" fontWeight="700" fill="#1b3444">{recognized ? sign.code : "Etiket " + (choice.index + 1)}</text>
  </svg>;
}

export default function LabelMatchFigure({ reference = false }: { reference?: boolean }) {
  const [choice, set] = useState<Choice>({ index: 0 });
  const { sign, options, precautions, label, recognized, solved, message } = labelMatch(choice);
  return <figure className="label-match" data-mode={reference ? "paper" : "explore"}>
    <figcaption>Etiketten tehlikeye, tehlikeden önleme</figcaption>
    {reference ? <div className="label-match-pair">
      {signOrder.slice(0, 2).map((risk, index) => <div key={risk}>
        <Label choice={{ index, risk }} />
        <strong>{labels[risk].risk}</strong>
        <p>{labels[risk].clue} {labels[risk].caution}</p>
      </div>)}
    </div> : <>
      <div className="label-match-keys">
        <button type="button" className="secondary" disabled={choice.index === 0}
          onClick={() => set({ index: choice.index - 1 })}>Önceki</button>
        <strong>{choice.index + 1} / {signOrder.length}</strong>
        <button type="button" className="secondary" disabled={choice.index === signOrder.length - 1}
          onClick={() => set({ index: choice.index + 1 })}>Sonraki</button>
      </div>
      <Label choice={choice} />
      <p>Hangi uyarı bu işaretle eşleşir?</p>
      <div className="label-match-options" role="group" aria-label="Tehlike ifadesi">
        {options.map(id => <button type="button" className="secondary" key={id}
          aria-pressed={choice.risk === id} onClick={() => set({ index: choice.index, risk: id })}>{labels[id].risk}</button>)}
      </div>
      {recognized && <>
        <p>“{label.risk}” uyarısına doğrudan karşılık gelen önlemi seç.</p>
        <div className="label-match-options" role="group" aria-label="Önlem">
          {precautions.map(id => <button type="button" className="secondary" key={id}
            aria-pressed={choice.caution === id} onClick={() => set({ ...choice, caution: id })}>{labels[id].caution}</button>)}
        </div>
      </>}
      <p role="status">{recognized && <strong>{sign.code} · {sign.name}. </strong>}{solved && <strong>Eşleşti. </strong>}{message}</p>
      <button type="button" className="secondary" onClick={() => set({ index: 0 })}>Başa dön</button>
    </>}
    <p className="small muted">İşaretler OSHA’nın kamuya açık GHS çizimleridir. Örnekler yalnızca etiket okumak içindir.</p>
  </figure>;
}
