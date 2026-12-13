import { useState } from "react";
import { boreNames, wickPair } from "./wickPair";
import "./wickPair.css";

type Pair = ReturnType<typeof wickPair>;
const surface = 212;
const level = (tube: Pair["left"]) => surface - 3.5 * tube.heightMm;

export function WickSketch({ row, guide }: { row: Pair; guide: boolean }) {
  const mark = level(row.left);
  return <svg role="img" viewBox="0 0 340 360" aria-label={`Aynı suda iki dik cam boru. Sağ borunun iç yarıçapı · ${row.bore}. İki sütun da hazne yüzeyinin üstünde. ${row.result} Altta aynı boruların dairesel kesitleri var.`}>
    <rect x="0" y="0" width="340" height="360" rx="14" fill="#f3f7f6"/>
    <rect x="20" y={surface} width="300" height={265-surface} fill="#9ddbe7"/>
    <path d="M20 180V265H320V180" fill="none" strokeWidth="5" stroke="#384966" strokeLinejoin="round"/>
    <path d="M20 212H320" stroke="#18617c" strokeWidth="2"/>
    {[row.left, row.right].map((tube, i) => {
      const r = 41*tube.radius, y = level(tube);
      const curve = `M${-r} ${y-7} A${r} 7 0 0 0 ${r} ${y-7}`;
      return <g key={i} transform={`translate(${i ? 245 : 95} 0)`} data-tube={i}>
        <rect x={-r} y="20" width={2*r} height="192" fill="#fff"/>
        <path d={curve+`V212H${-r}Z`} fill="#65bdd6"/>
        <path d={curve} fill="none" stroke="#0b5674" strokeWidth="2.5"/>
        {[-1,1].map(sign => <g key={sign}>
          <line x1={sign*(r+2)} x2={sign*(r+2)} y1="20" y2="241" stroke="#384966" strokeWidth="5"/>
          <line x1={sign*(r+2)} x2={sign*(r+2)} y1="21" y2="240" stroke="#b8cada" strokeWidth="2"/>
        </g>)}
        <ellipse cy="20" rx={r+2} ry="4" stroke="#384966" fill="#dae6e9" strokeWidth="2"/>
        <circle cy={y} r="3.5" fill="#07334f" data-level={i}/>
        <circle cy="312" r={r+4} fill="#d3e2e7" stroke="#384966" strokeWidth="1.8"/>
        <circle cy="312" r={r} fill="#65bdd6" stroke="#99334a" strokeWidth="3"/>
        <line x1="0" x2={r} y1="312" y2="312" stroke="#172d48" strokeWidth="2"/>
        <circle cy="312" r="2.5" fill="#172d48"/>
      </g>;
    })}
    {guide && <line x1="32" x2="308" y1={mark} y2={mark} stroke="#742641" strokeWidth="2" strokeDasharray="6 5" data-mark="left"/>}
  </svg>;
}

function WickCheck() {
  const [answer, choose] = useState("");
  return <fieldset>
    <legend>Bir fitilde su daha yükseğe çıkıp orada kaldı. Bu gözlemden diğer fitile göre daha hızlı su çektiği anlaşılır mı?</legend>
    {["Evet", "Hayır"].map(name => <button type="button" className="secondary" key={name}
      aria-pressed={answer === name} onClick={() => choose(name)}>{name}</button>)}
    <div role="status">{answer && <p>{answer === "Hayır"
      ? "Doğru. Hızı karşılaştırmak için aynı sürede ne kadar yükseldiğini de gözlemek gerekir."
      : "Son yüksekliği biliyoruz. Suyun bu yüksekliğe ne kadar sürede ulaştığını biliyor muyuz?"}</p>}</div>
  </fieldset>;
}

export default function WickPairFigure({ reference }: { reference?: boolean }) {
  const [position, select] = useState(reference ? 4 : 2);
  const [guide, toggle] = useState(true);
  const row = wickPair(position);
  return <figure className="wick-pair" data-mode={reference ? "solved" : "try"}>
    <figcaption>Tek hazne, aynı sıcaklıkta su ve temiz cam</figcaption>
    {!reference && <>
      <label>Sağ borunun iç yarıçapı · {row.bore}
        <input type="range" min="0" max={boreNames.length-1} step="1" aria-label="Sağ borunun iç yarıçapı"
          value={position} aria-valuetext={row.bore} onChange={e => select(e.currentTarget.valueAsNumber)}/>
      </label>
      <button type="button" className="secondary" aria-pressed={guide} onClick={() => toggle(!guide)}>Sol düzeyi işaretle</button>
    </>}
    <WickSketch row={row} guide={guide}/>
    <div role="status" aria-atomic="true" className="wick-reading">
      <p><strong>{row.result}</strong> {position === 2
        ? "İki yarıçap aynı. İki boruda da su haznenin üstüne çıktı."
        : (position < 2 ? "Sağ" : "Sol") + " boru daha dar. Geniş borudaki su da hazne düzeyini aşıyor."}</p>
    </div>
    <p>Noktalar su yüzeylerinin ortasını gösterir. {guide && "Kesikli çizgi soldaki suyun hizasından geçer. "}Boru genişlikleri büyütüldü. Düşey ölçek ortak.</p>
    <p>Altta borulara yukarıdan bakıyorsun. Dıştaki camın hemen içindeki halka suyun duvarla buluştuğu çember. Ortadan halkaya uzanan çizgi iç yarıçap.</p>
    {!reference && <WickCheck/>}
  </figure>;
}
