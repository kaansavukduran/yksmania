import { useEffect, useRef, useState } from "react";
import { motionAllowed, useMotionAllowed } from "../motion/motion";
import { cartReading, cartRuns, finalTick, playbackTick, signedCartValue, tickMs, filmTime, type CartClock, type CartRun } from "./inspectionCart";
import "./inspectionCart.css";

const timeX = (t: number) => 44+38*t;
const roadX = (x: number) => 158+18*x;
type Reading = ReturnType<typeof cartReading>;

function Track({sample}: {sample: Reading}) {
  return <svg viewBox="0 0 316 96" role="img" aria-label={`Denetim arabası, t = ${sample.timeText} s anında x = ${signedCartValue(sample.position)} m konumunda.`}>
    <g className="inspection-cart-axis">
      <line x1="18" x2="298" y1="52" y2="52"/>
      <line x1="18" x2="298" y1="56" y2="56"/>
      {[-6,-4,-2,0,2,4,6].map(x=><line key={x} x1={roadX(x)} x2={roadX(x)} y1="56" y2={x===0 ? 66 : 61}/>)}
    </g>
    <g transform={`translate(${roadX(sample.position)} 0)`} data-cart-position={sample.position}>
      <path d="M-21 42 L-18 28 L-8 28 L-5 20 H10 L15 28 H20 L22 42Z" className="inspection-cart-body"/>
      <path d="M-4 23 H8 L11 29 H-6Z" className="inspection-cart-glass"/>
      <rect x="-1.5" y="11" width="3" height="9" fill="currentColor"/>
      <rect x="-8" y="8" width="16" height="5" rx="2" className="inspection-cart-camera"/>
      <circle cx="-13" cy="45" r="6" className="inspection-cart-wheel"/>
      <circle cx="13" cy="45" r="6" className="inspection-cart-wheel"/>
      <path d="M-4 36H4L0 42Z" fill="currentColor"/>
    </g>
    <g className="inspection-cart-labels" textAnchor="middle">
      <text x={roadX(-6)} y="82">−6 m</text><text x={roadX(0)} y="82">0 m</text><text x={roadX(6)} y="82">+6 m</text>
    </g>
  </svg>;
}

function Graph({run,sample,velocity}: {run: CartRun; sample: Reading; velocity: boolean}) {
  const quantity = velocity ? "Hız" : "Konum";
  const unit = velocity ? "m/s" : "m";
  const extent = velocity ? 2 : 6;
  const y = (v: number) => 48-28*v/extent;
  const value = velocity ? sample.speed : sample.position;
  const initial = velocity ? run.speed : run.start;
  const final = velocity ? run.speed : cartReading(run,finalTick).position;
  const cursor = timeX(sample.time);
  return <div className="inspection-cart-graph">
    <p><strong>{quantity} ({unit})</strong> · Zaman (s)</p>
    <svg viewBox="0 0 302 106" role="img" aria-label={`${quantity}–zaman grafiği. t = ${sample.timeText} s, ${quantity.toLocaleLowerCase("tr")} = ${signedCartValue(value)} ${unit}.`}>
      <g className="inspection-cart-guide">{[-extent,extent].map(v=>
        <line key={v} x1={timeX(0)} x2={timeX(6)} y1={y(v)} y2={y(v)}/>)}</g>
      <g className="inspection-cart-axis"><line x1={timeX(0)} x2={timeX(6)+5} y1={y(0)} y2={y(0)}/><line x1={timeX(0)} x2={timeX(0)} y1="12" y2="78"/></g>
      <line x1={timeX(0)} x2={timeX(6)} y1={y(initial)} y2={y(final)} className="inspection-cart-trace"/>
      <line x1={cursor} x2={cursor} y1="12" y2="79" className="inspection-cart-cursor"/>
      <circle cx={cursor} cy={y(value)} r="4" className="inspection-cart-point"/>
      <g className="inspection-cart-labels">
        {[-extent,0,extent].map(v=><text key={v} x="31" y={y(v)+4} textAnchor="end">{signedCartValue(v)}</text>)}
        {[0,3,6].map(t=><text key={t} x={timeX(t)} y="94" textAnchor="middle">{t}</text>)}
      </g>
    </svg>
  </div>;
}

function Scene({run,tick}: {run: CartRun; tick: number}) {
  const sample = cartReading(run,tick);
  return <>
    <Track sample={sample}/>
    <p>Batı solda, doğu sağda. Arabanın ortasındaki işaret konumunu gösterir.</p>
    <div className="inspection-cart-graphs"><Graph run={run} sample={sample} velocity={false}/><Graph run={run} sample={sample} velocity/></div>
  </>;
}

function Practice() {
  const [run,setRun] = useState<CartRun>(cartRuns[0]);
  const [tick,setTick] = useState(0);
  const [start,setStart] = useState<CartClock|null>(null);
  const [rate,setRate] = useState(1);
  const area = useRef<HTMLDivElement>(null);
  const motion = useMotionAllowed();
  const playing = start!==null && motion;
  useEffect(() => {
    if (start===null) return;
    if (!motion || document.hidden) { setStart(null); return; }
    const stop = () => setStart(null);
    const timer = window.setInterval(() => {
      if (document.hidden || !motionAllowed()) { stop(); return; }
      const next = playbackTick(0,filmTime(start,performance.now()));
      setTick(next);
      if (next===finalTick) stop();
    },100);
    const visibility = () => { if (document.hidden) stop(); };
    document.addEventListener("visibilitychange",visibility);
    const observer = typeof IntersectionObserver === "function" ? new IntersectionObserver(entries=>{
      if (!entries[0].isIntersecting) stop();
    }) : undefined;
    if (area.current) observer?.observe(area.current);
    return () => { window.clearInterval(timer); observer?.disconnect(); document.removeEventListener("visibilitychange",visibility); };
  },[start,motion]);
  function seek(next: number) { setStart(null); setTick(next); }
  function togglePlayback() {
    if (playing) { setStart(null); return; }
    if (!motionAllowed() || document.hidden) return;
    const from = tick===finalTick ? 0 : tick;
    setTick(from);
    setStart({origin:performance.now(),offset:from*tickMs,rate});
  }
  function changeSpeed(speed: number) {
    const now = performance.now();
    if (playing && start) {
      const offset = filmTime(start,now);
      setTick(playbackTick(0,offset));
      setStart(offset >= finalTick*tickMs ? null : {origin:now,offset,rate:speed});
    }
    setRate(speed);
  }
  const sample = cartReading(run,tick);
  return <div ref={area}>
    <fieldset><legend>Kamera kaydı</legend>{cartRuns.map(item=>
      <button key={item.name} type="button" className="secondary" aria-pressed={item===run}
        onClick={()=>{setStart(null);setRun(item);}}>{item.name}</button>)}</fieldset>
    {motion && <fieldset><legend>Oynatma hızı</legend>
      {[0.5,1,2].map(speed => <button key={speed} type="button" className="secondary"
        aria-pressed={rate === speed} onClick={() => changeSpeed(speed)}>{speed.toLocaleString("tr-TR")}×</button>)}
    </fieldset>}
    <label>Kaydın zamanı (s)
      <input type="range" min="0" max="6" step="0.5" value={sample.time} aria-valuetext={`${sample.timeText} saniye`}
        onChange={e=>seek(e.currentTarget.valueAsNumber*2)}/>
    </label>
    <div className="inspection-cart-controls">
      <button type="button" className="secondary" disabled={tick===0} onClick={()=>seek(tick-1)}>0,5 s geri</button>
      <button type="button" className="secondary" disabled={tick===finalTick} onClick={()=>seek(tick+1)}>0,5 s ileri</button>
      <button type="button" className="secondary" disabled={!motion} onClick={togglePlayback}>{playing ? "Duraklat" : tick===finalTick ? "Baştan oynat" : "Kaydı oynat"}</button>
    </div>
    {!motion && <p>Hareket azaltma açık. Zamanı kaydırıcı veya adım düğmeleriyle seçebilirsin.</p>}
    <p aria-live={playing ? "off" : "polite"} aria-atomic="true">
      t = {sample.timeText} s · x = {signedCartValue(sample.position)} m · v = {signedCartValue(sample.speed)} m/s
    </p>
    <p>Başlangıçtan bu yana yer değiştirme {signedCartValue(sample.displacement)} m, alınan yol {sample.distance} m.</p>
    <Scene run={run} tick={tick}/>
    <p>İki grafikteki kesikli dik çizgi seçtiğin anı gösterir. Kaydı değiştirdiğinde zaman aynı kalır.</p>
  </div>;
}

function Worked() {
  const west = cartRuns[1];
  const earlier = cartReading(west,2);
  const later = cartReading(west,6);
  return <>
    <p><strong>Batıya geçiş · 3. saniye</strong></p>
    <Scene run={west} tick={6}/>
    <ol>
      <li>1. saniyede konum {signedCartValue(earlier.position)} m, 3. saniyede {signedCartValue(later.position)} m. Konum doğrusunun eğimi (0 − 4) / (3 − 1) = −2 m/s olur.</li>
      <li>Hız grafiğindeki yatay çizgi iki saniye boyunca −2 m/s’yi gösterir. Yer değiştirme (−2) × 2 = −4 m, alınan yol 4 m’dir.</li>
      <li>Doğuya geçişin aynı anında x = 0 m ve v = +2 m/s. Park kaydında x = +4 m sabit kalır ve v = 0 m/s olur.</li>
    </ol>
  </>;
}

export default function InspectionCartFigure({reference=false}: {reference?: boolean}) {
  return <figure className="inspection-cart"><figcaption>Ray denetim arabasının altı saniyelik kaydı</figcaption>
    {reference ? <Worked/> : <Practice/>}
  </figure>;
}
