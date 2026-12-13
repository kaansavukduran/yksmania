import { useState } from "react";
import {
  appleItems, applePurposes, appleRows, labelFeedback, sampleReading, type LabelItem, type LabelPurpose,
} from "./appleLabel";
import "./appleLabel.css";

const purposes: readonly LabelPurpose[] = ["gel", "acidity", "oxidation"];
const brownOrder = [1, 6, 3, 5, 0, 7, 2, 4];
const scaleX = (ph: number) => 14 + (ph - 2) * 32;

function Sample({ item, present }: { item: LabelItem; present: boolean }) {
  const row = appleRows[item];
  const value = present ? row.with : row.without;
  const name = present ? "Bileşen eklendi" : "Bileşen eklenmedi";
  return <div className="apple-label-sample">
    <strong>{name}</strong>
    <svg viewBox="0 0 124 66" role="img" aria-label={`${row.name}. ${name}. ${sampleReading(item, present)}.`}>
      <rect x="1" y="1" width="122" height="64" rx="6" fill="#faf5e7" stroke="#817762" />
      {item === "pectin" && <>
        <circle data-diameter={value} cx="62" cy="33" r={value * .58} fill="#efbf77" stroke="#8c5d2c" strokeWidth="1.7" />
        <path d={`M${62 - value * .58} 33h${value * 1.16}`} fill="none" stroke="#674421" strokeWidth="1.6" />
        {[62 - value * .58, 62 + value * .58].map(at => <line key={at} x1={at} x2={at} y1="29" y2="37" stroke="#674421" strokeWidth="1.6" />)}
      </>}
      {item === "citric" && <>
        <path d="M14 33H110" fill="none" stroke="#435e55" strokeWidth="2" />
        {[2, 3, 4, 5].map(ph => <g key={ph}>
          <line x1={scaleX(ph)} x2={scaleX(ph)} y1="31" y2="38" stroke="#435e55" strokeWidth="1.3" />
          <text x={scaleX(ph)} y="54" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="12" fill="#2a3531">{ph}</text>
        </g>)}
        <polygon data-ph={value} points={`${scaleX(value)},31 ${scaleX(value) - 5},18 ${scaleX(value) + 5},18`} fill="#123e3b" />
      </>}
      {item === "ascorbic" && Array.from({ length: 8 }, (_, i) => {
        const brown = brownOrder.indexOf(i) < value;
        const x = 15 + (i % 4) * 24, y = 11 + Math.floor(i / 4) * 23;
        return <g key={i} data-brown={brown}>
          <rect x={x} y={y} width="20" height="20" rx="3" fill={brown ? "#985a35" : "#e9dca4"} stroke="#72644c" />
          {brown && <path d={`M${x + 4} ${y + 16}l12 -12`} fill="none" stroke="#fff3d0" strokeWidth="1.6" />}
        </g>;
      })}
    </svg>
    <span>{sampleReading(item, present)}</span>
  </div>;
}

function Comparison({ item }: { item: LabelItem }) {
  return <>
    <p>{appleRows[item].observation}</p>
    <div className="apple-label-samples"><Sample item={item} present /><Sample item={item} present={false} /></div>
  </>;
}

export default function AppleLabelFigure({ reference = false }: { reference?: boolean }) {
  const [item, setItem] = useState<LabelItem>("pectin");
  const [purpose, setPurpose] = useState<LabelPurpose | null>(null);
  if (reference) return <figure className="apple-label">
    <figcaption>Çözümlü etiket · Elma dolgusu</figcaption>
    <p>Temsili ürün ve karşılaştırma kayıtları. Her çiftte yalnız adı verilen katkının eklenmesi değişir.</p>
    {appleItems.map(key => <div className="apple-label-worked" key={key}>
      <strong>{appleRows[key].code} · {appleRows[key].name}</strong><Comparison item={key} />
      <p>{labelFeedback(key, appleRows[key].purpose)}</p>
    </div>)}
  </figure>;

  return <figure className="apple-label">
    <figcaption>Elma dolgusu · Temsili ürün etiketi</figcaption>
    <div className="apple-label-paper">
      <p><strong>İçindekiler</strong> · Elma püresi, şeker ve aşağıdaki katkılar.</p>
      <fieldset><legend>Etiketten bir katkı seç</legend>
        {appleItems.map(key => <button type="button" key={key} aria-pressed={item === key}
          onClick={() => { if (item !== key) { setItem(key); setPurpose(null); } }}>
          {appleRows[key].name} · {appleRows[key].code}
        </button>)}
      </fieldset>
    </div>
    <p><strong>{appleRows[item].name} için örnek karşılaştırma</strong></p>
    <Comparison item={item} />
    <fieldset><legend>Bu üründe hangi amaçla kullanılmış?</legend>
      {purposes.map(key => <button type="button" key={key} aria-pressed={purpose === key} onClick={() => setPurpose(key)}>
        {applePurposes[key]}
      </button>)}
    </fieldset>
    <p role="status" aria-atomic="true">{purpose === null
      ? "İki gözlemi karşılaştırıp bileşenin işlevini seç."
      : labelFeedback(item, purpose)}</p>
  </figure>;
}
