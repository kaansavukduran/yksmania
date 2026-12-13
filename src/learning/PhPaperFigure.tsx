import { useState } from "react";
import { ammonium, paperKey, paperSamples, readPaper } from "./phPaper";
import "./phPaper.css";

export function StripScale({ ph, choice }: { ph: number; choice?: string }) {
  const { band } = readPaper(ph);
  const selected = paperKey.find(b => b.color === choice);
  const correct = selected === band;
  const caption = correct ? "Etiket · pH " + ph : selected ? "Seçimin · pH " + selected.ticks : "Renk skalası";
  return <svg viewBox="0 0 320 166" role="img" aria-label={`Şerit ${band.color}. ${caption}. ${selected ? "Çerçeve " + selected.color + " bölgesinde." : ""}`}>
    <rect width="320" height="166" rx="12" fill="#f9f6ed"/>
    <g fontFamily="sans-serif" fontSize="18" fontWeight="600" fill="#1f3145">
      <text x="16" y="38">Şerit</text>
      <rect x="80" y="19" width="115" height="29" rx="3" fill="#d7d3c9"/>
      <rect x="78" y="16" width="115" height="29" rx="3" fill="#fff" stroke="#636a73" strokeWidth="1.5"/>
      <rect x="156" y="19" width="34" height="23" rx="2" fill={band.ink} data-swatch={band.color}/>
      <text x="209" y="38">{band.color}</text>
      <text x="160" y="76" textAnchor="middle">{caption}</text>
      {paperKey.map(b => <rect key={b.color} x={11 + b.first*20} y="106" height="23"
        width={(b.last-b.first+1)*20-2} rx="3" fill={b.ink}/>)}
      {selected && <rect x={8+selected.first*20} y="103" width={(selected.last-selected.first+1)*20+4}
        height="29" rx="5" fill="none" stroke="#1f3145" strokeWidth="2.5" data-ticks={selected.ticks}/>}
      {correct && <polygon points="-8,0 8,0 0,11" transform={`translate(${20+20*ph} 87)`} data-ph={ph}/>}
      {Array.from({ length: 15 }, (_, n) => <g key={n}>
        <line x1={20+20*n} x2={20+20*n} y1="134" y2="138" stroke="#1f3145" strokeWidth="1.5"/>
        {[0,3,5,7,10,14].includes(n) && <text x={20+20*n} y="157" textAnchor="middle">{n}</text>}
      </g>)}
    </g>
  </svg>;
}

function BlueCheck() {
  const [answer, choose] = useState("");
  return <fieldset>
    <legend>İki çözeltinin şeridi de mavi. pH değerleri aynı olmak zorunda mı?</legend>
    {["Evet", "Hayır"].map(name => <button type="button" key={name} className="secondary"
      aria-pressed={answer === name} onClick={() => choose(name)}>{name}</button>)}
    <div role="status">{answer && <p>{answer === "Hayır"
      ? "Doğru. Bu örneklerde sodyum asetatın pH değeri 9, sabunlu suyunki 10. İkisi de mavi aralıkta."
      : "Mavi bölgede kaç ayrı çizgi var? Sabunlu suyu ve sodyum asetatı karşılaştır."}</p>}</div>
  </fieldset>;
}

export default function PhPaperFigure({ reference }: { reference?: boolean }) {
  const [sample, change] = useState(0);
  const [choice, choose] = useState("");
  const { name, ph } = reference ? ammonium : paperSamples[sample];
  const { band, kind, relation } = readPaper(ph);
  return <figure className="ph-paper" data-mode={reference ? "solved" : "try"}>
    <figcaption>pH kâğıdı hangi aralığı gösteriyor?</figcaption>
    <p>Bu çizim 25 °C’deki sulu örnekleri tam sayı etiketleriyle gösterir. Renkler temsilî. Gerçek pH kâğıdını kendi skalasıyla oku.</p>
    {reference ? <strong>{name} çözeltisi</strong> : <label>Sulu örnek
      <select aria-label="Sulu örnek" value={sample} onChange={e => { change(Number(e.currentTarget.value)); choose(""); }}>
        {paperSamples.map((s,i) => <option key={s.name} value={i}>{s.name}</option>)}
      </select>
    </label>}
    <StripScale ph={ph} choice={reference ? band.color : choice}/>
    {reference ? <ol>
      <li>Sarı şerit bu skalada pH {band.first} veya {band.last} ile uyumlu.</li>
      <li>Etikette pH {ph} yazıyor. Değer {relation} olduğu için çözelti {kind}.</li>
      <li>Aynı sıcaklıktaki NaCl örneği pH 7 ile nötr, sodyum asetat örneği pH 9 ile bazik. Tuzun türü çözeltinin pH değerini etkiler.</li>
    </ol> : <>
      <p>{name} örneğinde şerit <strong>{band.color}</strong>. Uyan bölgeyi seç, sonra etiketteki pH ile karşılaştır.</p>
      <fieldset>
        <legend>pH skalası</legend>
        {paperKey.map(b => <button className="secondary" type="button" key={b.color}
          aria-pressed={choice === b.color} onClick={() => choose(b.color)}>
          <span aria-hidden="true" style={{backgroundColor:b.ink}}/>{b.ticks} · {b.color}
        </button>)}
      </fieldset>
      <div role="status" aria-atomic="true">{choice && <p>{choice === band.color
        ? <><strong>Eşleşti.</strong> {name} örneğinin etiketinde pH {ph} yazıyor. Değer {relation} olduğu için çözelti {kind}.</>
        : <>Çerçeve {choice} bölgede. Şeridin ucundaki {band.color} rengi skalada bul.</>}</p>}</div>
      {name === "Çamaşır suyu" && <p>Çamaşır suyu gösterge boyasını soldurabilir. Burada yalnızca örnek etiketi yorumluyoruz. Temizlik ürünlerini karıştırma.</p>}
      <BlueCheck/>
    </>}
  </figure>;
}
