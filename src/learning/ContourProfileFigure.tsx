import { useRef, useState, type PointerEvent } from "react";
import { altitude, initialA, initialB, levelPoint, levels, sectionDistance, sectionPoint, type TerrainPoint } from "./contourProfile";
import "./contourProfile.css";

const tr=(n:number,d=1)=>n.toLocaleString("tr-TR",{maximumFractionDigits:d});
type Projection=(p:TerrainPoint)=>readonly [number,number];
const map:Projection=p=>[118+23*p.x,83-23*p.y];
const relief:Projection=p=>[113+17*p.x-12*p.y,112-6*p.x-10*p.y-0.001*4*20*altitude(p)];
const path=(points:TerrainPoint[],project:Projection)=>points.map((p,i)=>(i?"L":"M")+project(p).join(" ")).join(" ");
const sectionSamples=(a:TerrainPoint,b:TerrainPoint)=>Array.from({length:101},(_,i)=>sectionPoint(a,b,i/100));
const contours=levels.map(z=>Array.from({length:97},(_,i)=>levelPoint(z,2*Math.PI*i/96)));
const palette=["#719686","#85aa8a","#abc192","#d1c59b","#dfcaaf"];
type DragTarget = "a" | "b" | "cursor";
function Terrain({a,b,position,oblique,onDrag}:{a:TerrainPoint;b:TerrainPoint;position:TerrainPoint;oblique?:boolean;onDrag?:(target:DragTarget,point:TerrainPoint)=>void}) {
  const drag=useRef<{id:number;target:DragTarget} | null>(null);
  function localPoint(event: PointerEvent<SVGSVGElement>){
    const matrix=event.currentTarget.getScreenCTM();
    if(!matrix) return null;
    const point=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
    return {x:(point.x-118)/23,y:(83-point.y)/23};
  }
  function begin(event:PointerEvent<SVGSVGElement>){
    if(!onDrag || !event.isPrimary || event.button!==0) return;
    const point=localPoint(event);
    if(!point) return;
    const da=sectionDistance(a,point),db=sectionDistance(b,point);
    const target=Math.min(da,db)>.5?"cursor":da<=db?"a":"b";
    drag.current={id:event.pointerId,target};
    event.currentTarget.setPointerCapture(event.pointerId);
    onDrag(target,point);
  }
  function move(event:PointerEvent<SVGSVGElement>){
    const point=localPoint(event);
    if(onDrag && point && drag.current?.id===event.pointerId) onDrag(drag.current.target,point);
  }
  const project=oblique?relief:map;
  const [cx,cy]=project(position);
  return <svg viewBox="0 0 240 167" role="img" data-draggable={onDrag?"true":undefined}
    onPointerDown={onDrag?begin:undefined} onPointerMove={onDrag?move:undefined}
    onLostPointerCapture={()=>{drag.current=null;}} aria-label={`${oblique?"Kabartma":"İzohips haritası"}. Batı yamacında çizgiler yakın. Kesit işaretinde ${tr(altitude(position))} metre.`}>
    {levels.map((z,i)=><path key={z} d={path(contours[i],project)+"Z"} fill={palette[i]} stroke="#344d42" strokeWidth=".9"/>)}
    <path d={path(sectionSamples(a,b),project)} fill="none" stroke="#251f35" strokeWidth="3"/>
    <path d={path(sectionSamples(a,b),project)} fill="none" stroke="#fff" strokeDasharray="3 3"/>
    {[a,b].map((point,i)=>{
      const [x,y]=project(point);
      return i===0?<circle key="a" cx={x} cy={y} r="6" fill="#212638" stroke="white"/>:
        <rect key="b" x={x-5} y={y-5} width="10" height="10" fill="#212638" stroke="white"/>;
    })}
    <circle cx={cx} cy={cy} r="3.7" fill="#fef7cc" stroke="#232333" strokeWidth="2"/>
    {!oblique && <g fill="currentColor" fontSize="8"><path d="M9 153h23m-23-3v6m23-6v6" stroke="currentColor"/><text x="37" y="156">1 km</text><text x="10" y="15">↑ K</text></g>}
  </svg>;
}
function Profile({a,b,t,exaggeration}:{a:TerrainPoint;b:TerrainPoint;t:number;exaggeration:number}) {
  const length=sectionDistance(a,b);
  // One kilometre spans 26 viewBox units in either direction before vertical exaggeration.
  const x=(u:number)=>24+26*u*length;
  const y=(h:number)=>84-26*0.001*exaggeration*h;
  const metreInterval=[100,150,200,300,500,1000].find(metres=>84-y(metres)>=19)!;
  const axisTicks=Array.from({length:1+Math.floor(59/(84-y(metreInterval)))},(_,i)=>i*metreInterval);
  const heights=sectionSamples(a,b).map(altitude);
  const at=altitude(sectionPoint(a,b,t));
  return <svg viewBox="-8 -3 307 118" role="img" aria-label={`A’dan B’ye profil. İşaret A’dan ${tr(t*length,2)} km uzakta, yükseklik ${tr(at)} m.`}>
    <path d="M24 16v68h260" fill="none" stroke="currentColor"/>
    {axisTicks.map(z=><text x="20" y={y(z)+2} textAnchor="end" key={z} fontSize="7" fill="currentColor">{z}</text>)}
    <path d={heights.map((h,i)=>(i?"L":"M")+x(i/100)+" "+y(h)).join(" ")} stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d={`M${x(t)} 84V${y(at)}`} stroke="currentColor" strokeDasharray="2 2"/>
    <circle cx={x(t)} cy={y(at)} r="3" fill="#fef7cc" stroke="#252336"/>
    <text x="6" y="12" fontSize="9" fill="currentColor">m</text>
    {Array.from({length:Math.floor(length)+1},(_,i)=><text x={24+i*26} y="96" key={i} textAnchor="middle" fontSize="8" fill="currentColor">{i}</text>)}
    <text x="256" y="101" fill="currentColor" fontSize="8">km</text>
  </svg>;
}
export default function ContourProfileFigure({reference=false}:{reference?:boolean}) {
  const first = useState(initialA);
  const second = useState(initialB);
  const [reversed, setReversed] = useState(false);
  const [a, setA] = reversed ? second : first;
  const [b, setB] = reversed ? first : second;
  const [percent, setPercent] = useState(50);
  const [exaggeration,setExaggeration]=useState(6);
  const t = reference ? 0.5 : percent / 100;
  const length=sectionDistance(a,b);
  const position=sectionPoint(a,b,t);
  function dragPoint(target:DragTarget,point:TerrainPoint){
    if(target==="cursor"){
      if(length===0) return;
      const projection=((point.x-a.x)*(b.x-a.x)+(point.y-a.y)*(b.y-a.y))/(length*length);
      setPercent(Math.round(100*Math.max(0,Math.min(1,projection))));
      return;
    }
    const bound=(n:number,min:number,max:number)=>Math.round(10*Math.max(min,Math.min(max,n)))/10;
    const next={x:bound(point.x,-3,4),y:bound(point.y,-2.5,2.5)};
    if(target==="a") setA(next); else setB(next);
  }
  function reverse() {
    setReversed(value => !value);
    setPercent(value => 100 - value);
  }
  return <figure className="contour-profile">
    <figcaption>Bir tepenin kesitini çıkar</figcaption>
    <p>Bu temsili arazide her iki çizgi arasında 50 m yükselti farkı var. Haritanın solu batı. Zirve 300 m. Aynı yüksekliğe batıdan mı, doğudan mı daha kısa bir yatay mesafede ulaşırsın?</p>
    <div className="contour-views"><div><strong>Üstten harita</strong><Terrain a={a} b={b} position={position} onDrag={reference?undefined:dragPoint}/></div><div><strong>Eğik kabartma</strong><Terrain a={a} b={b} position={position} oblique/></div></div>
    <p>Kesitin başlangıcı A koyu daire, bitişi B koyu karedir. Açık renkli nokta kesitte seçtiğin yeri gösterir.</p>
    <div className="contour-legend" role="group" aria-label="İzohips yükseklikleri">
      <strong>Dış çizgiden iç çizgiye</strong>
      <ol>{levels.map((level,i)=><li key={level}><span aria-hidden="true" style={{backgroundColor:palette[i]}}/>{level} m</li>)}</ol>
    </div>
    <p>Kabartmada düşey boyut 4 kat, aşağıdaki profilde {exaggeration} kat abartılmıştır. Tabloda arazinin gerçek yüksekliğini model birimiyle okursun.</p>
    {!reference && <fieldset><legend>Kesiti değiştir</legend>
      <p>Haritada A veya B’yi sürükle. Diğer bir noktaya dokunduğunda işaret kesit üzerinde en yakın konuma gelir. Klavyeyle aşağıdaki kaydırıcıları kullanabilirsin.</p>
      {([[a,setA,"A"],[b,setB,"B"]] as const).map(([point,setPoint,label])=><div key={label}>
        {(["x","y"] as const).map(axis=><label key={axis}>{label} · {axis==="x"?"doğu–batı":"kuzey–güney"} · {tr(point[axis])} km
          <input type="range" aria-label={label+" "+(axis==="x"?"doğu–batı":"kuzey–güney")} min={axis==="x"?-3:-2.5} max={axis==="x"?4:2.5} step=".1" value={point[axis]} onChange={e=>setPoint({...point,[axis]:Number(e.currentTarget.value)})}/>
        </label>)}
      </div>)}
      <button className="secondary" type="button" aria-pressed={reversed} onClick={reverse}>Kesiti ters yönde oku</button>
      <label>Kesitteki işaret · %{percent}<input aria-label="Kesitteki işaret" type="range" min="0" max="100" step="1" value={percent} onChange={e=>setPercent(Number(e.currentTarget.value))}/></label>
      <label>Profilin düşey abartısı · {exaggeration} kat<input aria-label="Profilin düşey abartısı" type="range" min="1" max="8" value={exaggeration} onChange={e=>setExaggeration(Number(e.currentTarget.value))}/></label>
    </fieldset>}
    <Profile a={a} b={b} t={t} exaggeration={exaggeration}/>
    <p aria-live="polite">{length===0?"Uçlar aynı noktada. Bir profil oluşturmak için uçlardan birini taşı.":`Kesit ${tr(length,2)} km. İşaret A’dan ${tr(t*length,2)} km uzakta ve ${tr(altitude(position))} m yükseklikte.`}</p>
    <table><caption>Kesitin yükseklikleri</caption><thead><tr><th>Nokta</th><th>Metre</th></tr></thead><tbody>
      {[["A",altitude(a)],["İşaret",altitude(position)],["B",altitude(b)]].map(([label,z])=><tr key={label}><th scope="row">{label}</th><td>{tr(Number(z))}</td></tr>)}
    </tbody></table>
  </figure>;
}
