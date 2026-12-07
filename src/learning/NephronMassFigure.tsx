import { useId, useState } from "react";
import { renalBalance019 } from "./forge019Biology";
import "./nephronMass.css";

const stages = [
  ["Süzülme", "Kılcal yumaktaki sudan ve küçük çözünmüş maddelerden bir bölüm Bowman aralığına geçer. Kan hücreleri damar içinde kalır."],
  ["Geri emilim", "Tüp sıvısındaki X maddesinin bir bölümü tüp duvarını geçip çevredeki kılcallara döner."],
  ["Salgılama", "Kılcal kandaki X maddesinin bir bölümü tüp sıvısına aktarılır. Bu geçiş süzülmeden sonra gerçekleşir."],
  ["Atım", "Toplama kanalına ulaşan X miktarı idrarla uzaklaşır. İzlediğin değer hacim değil, dakikada taşınan madde kütlesidir."],
] as const;

type Amounts = { filtered: number; reabsorbed: number; secreted: number };
const preset: Amounts = { filtered: 100, reabsorbed: 80, secreted: 5 };
const labels: Record<keyof Amounts, string> = { filtered: "Süzülen", reabsorbed: "Geri emilen", secreted: "Salgılanan" };

function NephronCutaway({ amounts, step, excreted }: { amounts: Amounts; step: number; excreted?: number }) {
  const id = useId().replace(/:/g, "");
  const tube = "M93 72 C132 48 142 106 115 111 S137 138 142 127 L142 189 Q142 214 155 214 Q170 214 170 189 L170 112 C171 84 204 88 197 109 Q189 126 214 125 L226 125";
  const venule = "M62 51 C86 24 119 35 143 52 S181 58 185 77 C185 92 157 90 156 112 L156 175";
  const tuft = "M16 66 L43 66 C60 65 45 42 64 47 C88 52 55 75 58 58 C63 38 79 64 66 66 C45 70 68 37 77 55 C84 70 61 75 62 51";
  const paths = [
    "M78 59 Q88 55 96 65",
    "M127 101 Q142 93 155 102",
    "M175 80 Q179 89 183 96",
    "M226 192 L226 219",
  ];
  const values = [amounts.filtered, amounts.reabsorbed, amounts.secreted, excreted];
  const selected = values[step];
  return <svg viewBox="0 0 262 317" role="img" aria-label={stages[step][0] + " · " + (selected === undefined ? "Bilanço için girişleri kontrol et." : selected + " mg/dk. " + stages[step][1])}>
    <defs>
      <linearGradient id={id+"wall"} x2=".25" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor="#fadeac"/><stop offset=".33" stopColor="#daac72"/><stop offset=".68" stopColor="#c58b57"/><stop offset="1" stopColor="#875637"/>
      </linearGradient>
      <marker id={id+"arrow"} markerWidth="5" markerHeight="5" refX="4.4" refY="2.5" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M0 0L5 2.5L0 5Z" fill="currentColor"/>
      </marker>
    </defs>
    <path d="M32 50 C49 21 91 33 99 61 Q104 76 107 78 L97 88 C86 81 83 91 66 90 C41 90 29 74 31 62" fill={"url(#"+id+"wall)"} stroke="#795b46" strokeWidth="2"/>
    <path d="M39 54 C48 35 79 34 90 58 C98 77 88 80 69 82 C53 84 40 77 38 67" fill="#f9e8bd" stroke="#a97a49"/>
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[venule,tuft].map((d,i)=><g key={i}><path d={d} stroke="#713746" strokeWidth="8"/><path d={d} stroke="#c66573" strokeWidth="5"/><path d={d} stroke="#e6a2aa" strokeWidth="1.3"/></g>)}
      {[tube,"M226 95V194"].map((d,i)=><g key={i}><path d={d} stroke="#86552f" strokeWidth="13"/><path d={d} stroke="#d49a60" strokeWidth="10"/><path d={d} stroke="#f8deb0" strokeWidth="5"/></g>)}
      <path d="M76 75 Q87 77 95 71" stroke="#f8deb0" strokeWidth="5"/>
      {paths.map((d,i)=><g key={i} opacity={i===step?1:0.45}>
        <path d={d} stroke="var(--panel, #18252a)" strokeWidth="6"/>
        <path d={d} stroke="currentColor" strokeWidth={i===step?3:1.4} strokeDasharray={i===step?undefined:"3 2"} markerEnd={"url(#"+id+"arrow)"}/>
      </g>)}
    </g>
    {[[89,39],[133,86],[199,65],[246,211]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`}>
      <circle r="9" fill="var(--panel, #18252a)" stroke="currentColor" strokeWidth={i===step?2:0.8}/>
      <text textAnchor="middle" y="3.6" fill="currentColor" fontSize="11">{i+1}</text>
    </g>)}
    <g transform="translate(15 242)" fill="currentColor">
      {values.map((n,i)=><g key={i} transform={`translate(0 ${i*17})`}>
        <text y="9" fontSize="9.5">{i+1}. {stages[i][0]}</text>
        <path d="M79 6h102" stroke="currentColor" strokeOpacity=".3"/>
        {n !== undefined && <rect x="79" y="3" width={n*0.4} height="6" fill="currentColor" opacity={i===step?1:.65}/>}
        <text x="187" y="9" fontSize="9.5">{n===undefined?"—":n+" mg/dk"}</text>
      </g>)}
    </g>
  </svg>;
}

export default function NephronMassFigure({reference = false}: {reference?: boolean}) {
  const [amounts,setAmounts] = useState(preset);
  const [step,setStep] = useState(0);
  const current = reference ? { ...preset, reabsorbed: 90 } : amounts;
  const active = reference ? 3 : step;
  const possible = current.filtered + current.secreted;
  const result = current.reabsorbed <= possible ? renalBalance019(current.filtered,current.secreted,current.reabsorbed) : undefined;
  const quantities = [current.filtered,current.reabsorbed,current.secreted,result?.excreted];
  return <figure className="nephron-mass">
    <figcaption>Bir dakikada X maddesi nereye gider?</figcaption>
    <NephronCutaway amounts={current} step={active} excreted={result?.excreted}/>
    <p>Kılcal yumak kapsülün içindedir. Kapsül boşluğu kıvrımlı tüpe açılır. Tüp aşağıya kıvrılıp geri döner ve sağdaki toplama kanalına bağlanır.</p>
    {!reference && <fieldset><legend>Kesitte izle</legend>
      {stages.map(([name],i)=><button className="secondary" key={name} type="button" aria-pressed={i===active} onClick={()=>setStep(i)}>{i+1}. {name}</button>)}
    </fieldset>}
    <p><strong>{active+1}. {stages[active][0]}.</strong> {stages[active][1]}</p>
    {!reference && <fieldset><legend>Bir dakikadaki X miktarlarını değiştir</legend>
      {(Object.keys(labels) as (keyof Amounts)[]).map(key=><label key={key}>
        <span>{labels[key]} · {current[key]} mg/dk</span>
        <input type="range" min="0" max={key==="secreted"?50:200} step="5" value={current[key]} aria-label={labels[key]} aria-valuetext={current[key]+" mg/dk"} onChange={e=>{const n=Number(e.currentTarget.value);setAmounts(old=>({...old,[key]:n}));setStep(key==="filtered"?0:key==="reabsorbed"?1:2);}}/>
      </label>)}
    </fieldset>}
    <div aria-live="polite">
      {result ? <p><strong>{result.excreted} mg/dk idrarla atılır.</strong> {current.filtered} − {current.reabsorbed} + {current.secreted} = {result.excreted}. {reference && "Geri emilim 80 iken atım 25’ti. Kana dönen ek 10 mg/dk idrarla çıkan miktarı 15 mg/dk'ya indirir."}</p>
        : <p role="alert">Bu miktar geri emilemez. Tüp sıvısına toplam {possible} mg/dk giriyor. Geri emilimi {possible} mg/dk veya altına getir.</p>}
    </div>
    <table><caption>Kesitteki yönler ve madde akışı</caption><thead><tr><th>İşlem ve yön</th><th>mg/dk</th></tr></thead>
      <tbody>{["Kılcal yumak → Bowman aralığı","Tüp → çevre kılcalı","Çevre kılcalı → tüp","Toplama kanalı → idrar"].map((s,i)=><tr key={s}>
        <th scope="row">{i+1}. {s}</th><td>{quantities[i]??"Girişi düzelt"}</td></tr>)}</tbody>
    </table>
  </figure>;
}
