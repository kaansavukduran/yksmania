import { useId, useState } from "react";
import { buretReading, type BuretAcid } from "./buretWorkshop";
import "./buretWorkshop.css";
import { useBuretPlayback } from "./useBuretPlayback";

function number(value: number, places: number) {
  return value.toLocaleString("tr-TR", { minimumFractionDigits: places, maximumFractionDigits: places });
}
const px = (ml: number) => 34 + ml * 3.6;
const py = (pH: number) => 125 - pH * 7.3;
const paths = Object.fromEntries((["strong","weak"] as const).map(acid => [
  acid, Array.from({length:501}, (_,i)=>{
    const {ml,pH}=buretReading(i,acid);
    return `${i?"L":"M"}${px(ml).toFixed(2)} ${py(pH).toFixed(2)}`;
  }).join(" "),
]));

function Instrument({ dose }: {dose:number}) {
  const id=useId().replace(/:/g,"");
  const ml=dose/10;
  const level=12+ml*1.9;
  // Integrate the cross-sectional area of the flask from its flat base.
  // The walls narrow from radius 26 at y=204 to radius 6 at y=168.
  const taper = 20/36;
  const initialLiquidHeight = 4;
  const firstVolume = 26**3 - (26-taper*initialLiquidHeight)**3;
  const topRadius = Math.cbrt(26**3 - firstVolume*(25+ml)/25);
  const fillY = 204 - (26-topRadius)/taper;
  return <svg viewBox="0 0 135 220" role="img" aria-label={`Büret menisküsü ${number(ml,1)} mL. Aşağı yönde artan ölçek.`}>
    <defs>
      <linearGradient id={id+"glass"}><stop stopColor="#6995ae"/><stop offset=".32" stopColor="#eff9ff"/><stop offset=".68" stopColor="#abcbd4"/><stop offset="1" stopColor="#50748a"/></linearGradient>
      <clipPath id={id+"flask"}><path d="M57 155v13l-20 34q-2 6 6 6h41q7 0 4-6l-19-34v-13Z"/></clipPath>
    </defs>
    <rect x="55" y="7" width="17" height="108" rx="3" fill={`url(#${id}glass)`}/>
    <path d={`M58 ${level}q5.5 3 11 0V111H58Z`} fill="#4e849d"/>
    <path d={`M58 ${level}q5.5 3 11 0`} fill="none" stroke="#142e45" strokeWidth="1.4"/>
    {[0,10,20,30,40,50].map(n=><g key={n} fill="currentColor"><path d={`M72 ${13.5+n*1.9}h7`} stroke="currentColor"/><text x="82" y={16.5+n*1.9} fontSize="8">{n}</text></g>)}
    <path d="M59 115v13l4 14 3-14v-13" fill={`url(#${id}glass)`}/><path d="M49 122h28" stroke="#ae8147" strokeWidth="5"/>
    <path d="M57 155v13l-20 34q-2 6 6 6h41q7 0 4-6l-19-34v-13" fill="none" stroke="currentColor" strokeWidth="2"/>
    <rect x="34" y={fillY} width="61" height={210-fillY} fill="#659ba6" clipPath={`url(#${id}flask)`}/>
    <text x="10" y="12" fill="currentColor" fontSize="9">mL</text>
  </svg>;
}

export default function BuretWorkshopFigure({reference=false}:{reference?:boolean}) {
  const { figure, dose, seek, playing, play, pause, motion, rate, changeRate } = useBuretPlayback(reference);
  const [acid,setAcid]=useState<BuretAcid>("strong");
  const current=reference?250:dose;
  const kind=reference?"strong":acid;
  const r=buretReading(current,kind);
  const reason=current===250 ? kind==="strong"
    ? "HCl ve NaOH eşdeğer miktarda. İdeal çözeltide 25 °C’de suyun dengesi pH’ı 7 yapar."
    : "Asit ve baz yine eşdeğer miktarda. Asetat iyonunun suyla tepkimesinde OH⁻ oluştuğu için pH 7’nin üzerindedir."
    : current<250 ? "Eklenen baz, başlangıçtaki asidin tamamını karşılamadı." : "Başlangıçtaki asidi karşılayan miktarın üzerinde OH⁻ eklendi.";
  return <figure className="buret-workshop" ref={figure}>
    <figcaption>25,0 mL asit için büreti sen oku</figcaption>
    <p>Asit ve NaOH çözeltileri 0,100 mol/L, sıcaklık 25 °C. Büret 0,0 mL çizgisinden başlıyor. Sıvının içbükey yüzeyinin en alt noktasını oku. Şemada sıvı rengi seviyeyi ayırt etmeye yarar.</p>
    {!reference && <fieldset><legend>Erlen içindeki asit</legend>
      <button className="secondary" type="button" aria-pressed={acid==="strong"} onClick={()=>{ pause(); setAcid("strong"); }}>HCl</button>
      <button className="secondary" type="button" aria-pressed={acid==="weak"} onClick={()=>{ pause(); setAcid("weak"); }}>Asetik asit</button>
    </fieldset>}
    <div className="buret-diagrams"><Instrument dose={current}/>
    <svg viewBox="0 0 242 154" role="img" aria-label={`Eklenen ${number(r.ml,1)} mL, pH ${number(r.pH,2)}.`}>
      <path d="M34 17V125H220" fill="none" stroke="currentColor"/>
      {[0,7,14].map(p=><text key={p} x="29" y={py(p)+3} textAnchor="end" fontSize="9" fill="currentColor">{p}</text>)}
      {[0,25,50].map(v=><text key={v} x={px(v)} y="137" textAnchor="middle" fontSize="9" fill="currentColor">{v}</text>)}
      <text x="10" y="12" fill="currentColor" fontSize="10">pH</text><text x="125" y="151" fill="currentColor" fontSize="9">Eklenen NaOH (mL)</text>
      <path d={`M${px(25)} 22V125M34 ${py(7)}H214`} stroke="currentColor" opacity=".45" strokeDasharray="3 3"/>
      <path d={paths[kind]} fill="none" stroke="currentColor" strokeWidth="1.8"/>
      <circle cx={px(r.ml)} cy={py(r.pH)} r="4" stroke="currentColor" strokeWidth="2" fill="var(--panel)"/>
    </svg></div>
    {!reference && <fieldset><legend>Büretten eklenen NaOH</legend>
      <label>{number(r.ml,1)} mL<input aria-label="Eklenen NaOH" aria-valuetext={number(r.ml,1)+" mL"} type="range" min="0" max="500" step="1" value={dose} onChange={e=>seek(Number(e.currentTarget.value))}/></label>
      <button className="secondary" type="button" onClick={()=>seek(Math.min(500,dose+1))} disabled={dose>=500}>0,1 mL ekle</button>
      <button className="secondary" type="button" onClick={()=>seek(249)}>24,9 mL’ye getir</button>
      <button className="secondary" type="button" onClick={()=>seek(250)}>Eşdeğerlikte dur</button>
      <button className="secondary" type="button" onClick={()=>seek(0)}>Başa dön</button>
      {motion && <>
        <button className="secondary" type="button" onClick={playing ? pause : play} disabled={!playing && dose === 500}>
          {playing ? "Gösterimi duraklat" : "Hacim değişimini oynat"}
        </button>
        <label>Gösterim hızı
          <select value={rate} onChange={event => changeRate(Number(event.currentTarget.value))}>
            <option value="0.5">0,5×</option><option value="1">1×</option><option value="2">2×</option>
          </select>
        </label>
        <p>Gösterim 24,9, 25,0 ve 25,1 mL değerlerinde yavaşlar. Süre, okumayı kolaylaştırmak için seçilmiştir.</p>
      </>}
    </fieldset>}
    <p aria-live={playing ? "off" : "polite"}><strong>pH {number(r.pH,2)}.</strong> {reason}</p>
    <table><caption>İdeal tek protonlu asit modeli</caption><tbody>
      <tr><th scope="row">Başlangıçtaki asit</th><td>2,500 mmol</td></tr>
      <tr><th scope="row">Eklenen baz</th><td>{number(r.baseMmol,3)} mmol</td></tr>
      <tr><th scope="row">Toplam çözelti hacmi</th><td>{number(r.volume,1)} mL</td></tr>
      <tr><th scope="row">{r.difference<0?"Fazla baz":"Bazla karşılanmamış asit"}</th><td>{number(Math.abs(r.difference),3)} mmol</td></tr>
    </tbody></table>
    {reference && <p>24,9 mL’de az miktarda asit kalır. 25,1 mL’de baz fazladır. Aynı 0,1 mL’lik eklemelerin pH’a etkisi eşdeğerlik yakınında büyür.</p>}
  </figure>;
}
