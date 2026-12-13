import { useState } from "react";
import { opticalRays } from "./forge014Physics";
import { lensFocalCm } from "./lensRail";
import "./lensRail.css";

const X=(x:number)=>160+x*5;
const Y=(y:number)=>83-y*5;
const fmt=(v:number)=>v.toLocaleString("tr-TR",{maximumFractionDigits:2});
function imageArrow(x:number, height:number, dotted:boolean) {
  const sign=Math.sign(height);
  return <g stroke="currentColor" data-image-arrow="true">
    <path d={`M${X(x)} ${Y(0)}V${Y(height)}`} strokeWidth="2" strokeDasharray={dotted?"3 2":undefined}/>
    <path d={`M${X(x)-3.5} ${Y(height)+sign*6}l3.5 ${-sign*6} 3.5 ${sign*6}`} fill="none" strokeWidth="2"/>
  </g>;
}
export default function LensRailFigure({reference=false}:{reference?:boolean}) {
  const [distance,setDistance]=useState(20);
  const u=reference?5:distance;
  const m=opticalRays("lens",lensFocalCm,u,4);
  const {image, imagePoint}=m;
  const description=image.kind==="infinity"
    ? "İki çıkan ışın paralel. Sonlu uzaklıkta bir görüntü oluşmaz."
    : `${image.kind==="real"?"Gerçek, ters":"Sanal, düz"} görüntü, ${image.kind==="real"?"merceğin sağında":"cisimle aynı tarafta"}, mercekten ${fmt(Math.abs(image.distance!))} cm uzakta. Boy oranı ${fmt(Math.abs(image.magnification!))}.`;
  const inView=imagePoint && Math.abs(imagePoint.x)<=30 && Math.abs(imagePoint.y)<=13;
  return <figure className="lens-rail">
    <figcaption>Bir cisim, iki ışın, bir görüntü</figcaption>
    <p>İnce kenarlı merceğin odak uzaklığı 10 cm. Soldaki 4 cm boyunda cisimden gelen ışığı sağa doğru izle. Önce cismin görüntüsünün hangi tarafta oluşacağını tahmin et.</p>
    <svg viewBox="-4 -4 328 197" role="img" aria-label={`Cisim uzaklığı ${fmt(u)} cm. ${description}`}>
      <path d="M5 83H315" stroke="currentColor" opacity=".6"/>
      <path d="M160 27Q147 83 160 139Q173 83 160 27Z" fill="#86bece" stroke="#477687"/>
      {[-20,-10,10,20].map(x=><g key={x}>
        <circle cx={X(x)} cy={Y(0)} r="2.1" fill="currentColor"/>
        <path d={`M${X(x)} 144v4`} stroke="currentColor"/>
        <text x={X(x)} y="161" textAnchor="middle" fill="currentColor" fontSize="10">{Math.abs(x)===10?"F":"2F"}</text>
      </g>)}
      <path d={`M${X(-u)} ${Y(0)}V${Y(4)}m-3 6 3-6 3 6`} fill="none" stroke="currentColor" strokeWidth="2"/>
      {[m.parallel,m.central].map((ray,i)=>{
        const slope=ray.direction.y/ray.direction.x;
        const at=(x:number)=>ray.start.y+x*slope;
        // The optical field extends 12 cm above and below the axis. Keep the focal scale below it.
        const limit=(side:number)=>slope===0?32:Math.min(32,Math.abs(((side*slope>0?12:-12)-ray.start.y)/slope));
        const end=limit(1);
        const arrow=Math.min(5,end*.65);
        const extension=imagePoint?-Math.min(Math.abs(imagePoint.x),limit(-1)):0;
        const color=i===0?"var(--accent, currentColor)":"currentColor";
        return <g key={i} fill="none" stroke={color}>
          <path d={`M${X(-u)} ${Y(4)}L${X(0)} ${Y(ray.start.y)}L${X(end)} ${Y(at(end))}`}/>
          <path d={`M${X(arrow)-4} ${Y(at(arrow))-1.8}L${X(arrow)} ${Y(at(arrow))}l-3 3.5`}/>
          {image.kind==="virtual" && imagePoint && <path d={`M${X(0)} ${Y(ray.start.y)}L${X(extension)} ${Y(at(extension))}`} strokeDasharray="4 3"/>}
        </g>;
      })}
      {inView && imageArrow(imagePoint.x,imagePoint.y,image.kind==="virtual")}
      <text x="8" y="182" fill="currentColor" fontSize="9">Ölçek</text>
      <path d="M40 176v5m0-2h50m0-3v5" stroke="currentColor"/>
      <text x="95" y="182" fill="currentColor" fontSize="9">10 cm</text>
    </svg>
    {!reference && <fieldset><legend>Cismi optik rayda taşı</legend>
      <label>Cisim uzaklığı · {fmt(u)} cm<input type="range" aria-label="Optik rayda cisim uzaklığı" aria-valuetext={fmt(u)+" cm"} min="3" max="30" step=".5" value={u} onChange={e=>setDistance(Number(e.currentTarget.value))}/></label>
      {[20,10,5].map(n=><button className="secondary" key={n} type="button" onClick={()=>setDistance(n)} aria-pressed={u===n}>{n} cm</button>)}
    </fieldset>}
    <p aria-live="polite">{description} {imagePoint&&!inView&&"Görüntü ucu bu sabit ölçekli çizim alanının dışında."}</p>
    <table><caption>İki ışını nasıl okursun?</caption><tbody>
      <tr><th scope="row">Eksene paralel gelen</th><td>Mercekten sonra sağ odaktan geçer.</td></tr>
      <tr><th scope="row">Optik merkezden geçen</th><td>Doğrultusunu korur.</td></tr>
      <tr><th scope="row">Görüntü yeri</th><td>{image.kind==="infinity"?"Sonlu kesişme yok":image.kind==="real"?"Çıkan ışınların kesiştiği yer":"Çıkan ışınların kesikli geri uzantılarının kesiştiği yer"}</td></tr>
    </tbody></table>
  </figure>;
}
