import { useState } from "react";
import { checkWindow, motifNames, panes, windowEvents, windowReading, type Motif, type WindowEvent } from "./windowLottery";
import "./windowLottery.css";

function Emblem({ motif, legend = false }: { motif: Motif; legend?: boolean }) {
  return <svg viewBox="0 0 48 48" role={legend ? "img" : undefined} aria-label={legend ? motifNames[motif] : undefined} aria-hidden={legend ? undefined : true} focusable="false">
    {motif === "leaf" && <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M9 34Q8 12 39 6Q39 31 20 36Q12 38 9 34Z" />
      <line x1="7" y1="41" x2="32" y2="14" />
      <line x1="19" y1="28" x2="18" y2="20" />
      <line x1="23" y1="24" x2="30" y2="24" />
    </g>}
    {motif === "sun" && <g fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
      <circle cx="24" cy="24" r="9" />{Array.from({length:8},(_,i)=><line key={i} x1="24" x2="24" y1="3" y2="9" transform={`rotate(${45*i} 24 24)`}/>)}
    </g>}
    {motif === "wave" && <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M4 20Q10 10 17 20T30 20T44 20" /><path d="M4 32Q10 22 17 32T30 32T44 32" />
    </g>}
  </svg>;
}
function Window({selected, toggle}: {selected: readonly number[]; toggle?: (n:number)=>void}) {
  return <>
    <ul className="glass-key" aria-label="Motif anahtarı">
      {(Object.keys(motifNames) as Motif[]).map(motif=><li key={motif}><Emblem motif={motif} legend/>{motifNames[motif]}</li>)}
    </ul>
    <div className="glass-window" role="group" aria-label="Üst sırada 1–4, alt sırada 5–8 numaralı camlar">
      {panes.map(p=>{
        const marked=selected.includes(p.number);
        const name=`Fiş ${p.number}, ${p.top ? "üst" : "alt"} sıra, ${motifNames[p.motif]}`;
        const inside=<><Emblem motif={p.motif}/><strong className="glass-number">{p.number}</strong>{marked&&<span className="glass-tick" aria-hidden="true">✓</span>}</>;
        return toggle
          ? <button key={p.number} type="button" data-motif={p.motif} aria-label={name} aria-pressed={marked} onClick={()=>toggle(p.number)}>{inside}</button>
          : <div key={p.number} role="img" data-motif={p.motif} aria-label={name+(marked?", elverişli":", olay dışında")}>{inside}</div>;
      })}
    </div>
  </>;
}
function Practice() {
  const [event,setEvent]=useState<WindowEvent>(windowEvents[0]);
  const [unit,setUnit]=useState<"motif"|"number">();
  const [selected,setSelected]=useState<number[]>([]);
  const [checked,setChecked]=useState(false);
  function toggle(n:number) {
    setSelected(current=>current.includes(n)?current.filter(value=>value!==n):[...current,n]);
    setChecked(false);
  }
  function choose(next: WindowEvent) {
    if (next===event) return;
    setEvent(next); setSelected([]); setChecked(false);
  }
  return <>
    <fieldset><legend>Keseden çekilen tek fişte hangi sonuç okunur?</legend>
      <button type="button" className="secondary" aria-pressed={unit==="motif"} onClick={()=>{setUnit("motif");setChecked(false);}}>Motif adı</button>
      <button type="button" className="secondary" aria-pressed={unit==="number"} onClick={()=>{setUnit("number");setChecked(false);}}>Cam numarası</button>
    </fieldset>
    <p role="status">{unit==="motif"?"Kesede her motiften bir fiş yok. Aynı motif birkaç cama işlenmiş olabilir. Fişin üzerinde ne yazdığını düşün.":
      unit==="number"?"1’den 8’e her numara için bir fiş var. Sekiz sonuç eş olasılıklı.":""}</p>
    <fieldset><legend>İstenen olay</legend>{windowEvents.map(item=>
      <button type="button" className="secondary" key={item.name} aria-pressed={event===item} onClick={()=>choose(item)}>{item.name}</button>)}</fieldset>
    <p>Koşula uyan camları işaretle. Bir seçimi kaldırmak için aynı cama yeniden bas.</p>
    <Window selected={selected} toggle={toggle}/>
    <p>İşaretlenen: {selected.length} / {panes.length} fiş.</p>
    <button type="button" className="secondary" disabled={unit!=="number"||!selected.length} onClick={()=>setChecked(true)}>Fişleri karşılaştır</button>
    <p role="status">{checked?checkWindow(event,selected).message:""}</p>
  </>;
}
function Worked() {
  const leaf=windowReading(windowEvents[0]);
  return <>
    <p>İşaretler yaprak olayı için elverişli camları gösteriyor. Fiş numaraları eş şanslı olduğundan payda {panes.length}.</p>
    <Window selected={leaf.numbers}/>
    <dl className="glass-readings">{windowEvents.map(event=>{
      const {numbers,fraction}=windowReading(event);
      return <div key={event.name}><dt>{event.name}</dt><dd>Fişler: {numbers.join(", ")}. Olasılık {fraction}. {event.why}</dd></div>;
    })}</dl>
  </>;
}
export default function WindowLotteryFigure({reference=false}:{reference?:boolean}) {
  return <figure className="window-lottery"><figcaption>Atölyedeki sekiz cam</figcaption>
    <p>Usta, denetleyeceği camı seçmek için 1’den 8’e numaralanmış sekiz eş fişi karıştırıp keseden birini bakmadan çekiyor.</p>
    {reference?<Worked/>:<Practice/>}
  </figure>;
}
