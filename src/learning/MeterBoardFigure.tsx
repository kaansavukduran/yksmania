import { useState } from "react";
import { boardReading, meterBoardTitle, meterDisplay, meterNames, siteName, sites, wiringNames, type Meter, type Site, type Wiring } from "./meterBoard";
import "./meterBoard.css";

const left = 42;
const right = 314;
const batteryY = 166;
const meterRadius = 14;

function Instrument({x,y,meter}: {x: number; y: number; meter: Meter}) {
  return <g data-measurement={meter}>
    <circle cx={x} cy={y} r={meterRadius} className="meter-board-instrument"/>
    <text x={x} y={y+5} className="meter-board-letter">{meter==="current" ? "A" : "V"}</text>
  </g>;
}

function Resistor({x,y,first}: {x: number; y: number; first: boolean}) {
  return <g>
    <rect x={x-25} y={y-12} width="50" height="24" className="meter-board-resistor"/>
    <text x={x} y={y+5} className="meter-board-letter">{first ? "R₁" : "R₂"}</text>
  </g>;
}

function Run({a,b,y,ammeter}: {a:number; b:number; y:number; ammeter?:number}) {
  if (ammeter===undefined) return <line x1={a} y1={y} x2={b} y2={y}/>;
  return <>
    <line x1={a} y1={y} x2={ammeter-meterRadius} y2={y}/>
    <Instrument x={ammeter} y={y} meter="current"/>
    <line x1={ammeter+meterRadius} y1={y} x2={b} y2={y}/>
  </>;
}
function VoltageLeads({a,b,y,height}: {a:number; b:number; y:number; height:number}) {
  const level = y+height;
  const middle = (a+b)/2;
  return <g className="meter-board-leads">
    <polyline points={`${a},${y} ${a},${level} ${middle-meterRadius},${level}`}/>
    <polyline points={`${middle+meterRadius},${level} ${b},${level} ${b},${y}`}/>
    <circle cx={a} cy={y} r="3" className="meter-board-node"/>
    <circle cx={b} cy={y} r="3" className="meter-board-node"/>
    <Instrument x={middle} y={level} meter="voltage"/>
  </g>;
}

function Circuit({wiring,meter,site}: {wiring: Wiring; meter: Meter; site: Site}) {
  const series = wiring==="series";
  const upper = series ? 68 : 52;
  const lower = series ? upper : 115;
  const x1 = series ? 111 : 178;
  const x2 = series ? 239 : 178;
  const ampAt = (target: Site) => meter==="current" && site===target;
  const vAt = (target: Site) => meter==="voltage" && site===target;
  return <svg viewBox="0 0 356 226" role="img"
    aria-label={`${wiringNames[wiring]} bağlantı. ${meterNames[meter]}, ${siteName(site,meter)}. Okuma ${meterDisplay(wiring,meter,site)}.`}>
    <g className="meter-board-wires">
      <line x1={left} y1={upper} x2={left} y2={batteryY}/>
      {ampAt("source") ? <>
        <line x1={right} y1={upper} x2={right} y2={135-meterRadius}/>
        <Instrument x={right} y={135} meter="current"/>
        <line x1={right} y1={135+meterRadius} x2={right} y2={batteryY}/>
      </> : <line x1={right} y1={upper} x2={right} y2={batteryY}/>}
      <Run a={left} b={x1-25} y={upper} ammeter={ampAt("r1") ? (series ? 65 : 96) : undefined}/>
      <Resistor x={x1} y={upper} first/>
      {series
        ? <Run a={x1+25} b={x2-25} y={upper} ammeter={ampAt("r2") ? 178 : undefined}/>
        : <>
          <Run a={x1+25} b={right} y={upper}/>
          <Run a={left} b={x2-25} y={lower} ammeter={ampAt("r2") ? 96 : undefined}/>
          {[left,right].map(x=><circle key={x} cx={x} cy={lower} r="3" className="meter-board-node"/>)}
        </>}
      <Resistor x={x2} y={lower} first={false}/>
      <Run a={x2+25} b={right} y={lower}/>
      <Run a={left} b={156} y={batteryY}/>
      {[156,172,188].map(x=><g key={x}>
        <line x1={x} x2={x} y1={batteryY-13} y2={batteryY+13}/>
        <line x1={x+7} x2={x+7} y1={batteryY-7} y2={batteryY+7}/>
        {x<188 && <Run a={x+7} b={x+16} y={batteryY}/>}
      </g>)}
      <Run a={195} b={right} y={batteryY}/>
      <g aria-hidden="true"><line x1="140" x2="149" y1="146" y2="146"/><line x1="144.5" x2="144.5" y1="141.5" y2="150.5"/><line x1="203" x2="212" y1="146" y2="146"/></g>
      {vAt("r1") && <VoltageLeads a={x1-34} b={x1+34} y={upper} height={-29}/>}
      {vAt("r2") && <VoltageLeads a={x2-34} b={x2+34} y={lower} height={-29}/>}
      {vAt("source") && <VoltageLeads a={137} b={215} y={batteryY} height={32}/>}
    </g>
  </svg>;
}

function Practice() {
  const [wiring,setWiring] = useState<Wiring>("series");
  const [meter,setMeter] = useState<Meter>("current");
  const [site,setSite] = useState<Site>("source");
  return <>
    <fieldset><legend>Dirençleri bağla</legend>{(["series","parallel"] as const).map(kind=>
      <button type="button" className="secondary" key={kind} aria-pressed={wiring===kind} onClick={()=>setWiring(kind)}>{wiringNames[kind]}</button>)}</fieldset>
    <fieldset><legend>Ölçü aleti</legend>{(["current","voltage"] as const).map(kind=>
      <button type="button" className="secondary" key={kind} aria-pressed={meter===kind} onClick={()=>setMeter(kind)}>{meterNames[kind]}</button>)}</fieldset>
    <fieldset><legend>Ölçüm yeri</legend>{sites.map(target=>
      <button type="button" className="secondary" key={target} aria-pressed={site===target} onClick={()=>setSite(target)}>{siteName(target,meter)}</button>)}</fieldset>
    <Circuit wiring={wiring} meter={meter} site={site}/>
    <div className="meter-board-reading" role="status" aria-atomic="true">
      <p>{meterNames[meter]} · {siteName(site,meter)} <strong>{meterDisplay(wiring,meter,site)}</strong></p>
      <p>{wiring==="series" ? "İki direnç art arda, tek akım yolu var." : "İki direnç aynı iki düğüme bağlı. Ana kolda iki akım birleşir."} Eşdeğer direnç {boardReading(wiring).equivalent} Ω.</p>
    </div>
  </>;
}

function Worked() {
  return <>
    {(["series","parallel"] as const).map(kind=>{
      const meter = kind==="series" ? "voltage" : "current";
      return <section className="meter-board-worked" key={kind} aria-label={`${wiringNames[kind]} bağlantı çözümü`}>
        <strong>{wiringNames[kind]} bağlantı</strong>
        <Circuit wiring={kind} meter={meter} site="r2"/>
        <p>{kind==="series" ? "150 + 300 = 450 Ω. Ana akım 4,5 / 450 = 0,010 A. R₂’nin uçlarına bağladığın voltmetre 0,010 × 300 = 3 V gösterir."
          : "Her iki kolun uçlarında 4,5 V vardır. R₂ koluna yerleştirdiğin ampermetre 4,5 / 300 = 0,015 A, yani 15 mA gösterir. Ana akım 30 + 15 = 45 mA, eşdeğer direnç 4,5 / 0,045 = 100 Ω olur."}</p>
        <dl>{sites.map(target=><div key={target}>
          <dt>{target==="source" ? "Pil kutusu" : siteName(target,meter)}</dt>
          <dd>{meterDisplay(kind,"current",target)} · {meterDisplay(kind,"voltage",target)}</dd>
        </div>)}</dl>
      </section>;
    })}
  </>;
}

export default function MeterBoardFigure({reference=false}: {reference?: boolean}) {
  return <figure className="meter-board" aria-label={meterBoardTitle}><figcaption>Deney panosu · 4,5 V pil kutusu</figcaption>
    {reference ? <Worked/> : <Practice/>}
  </figure>;
}
