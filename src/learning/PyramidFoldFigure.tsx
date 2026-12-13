import { useState } from "react";
import { baseCorners, foldedFaces, projectPoint, pyramidCuts, type Cut, type Fold, type Point3, type Shape } from "./pyramidFold";
import "./pyramidFold.css";

const stages: readonly {value: Fold; label: string; note: string}[] = [
  {value: 0, label: "Açınım", note: "Dört üçgen kare tabanın kenarlarına bağlı. Kesikli çizgiler kat yerlerini gösteriyor."},
  {value: 0.5, label: "Yarı katla", note: "Yan yüzler kendi taban kenarları çevresinde dönüyor. Dört uç henüz ayrı."},
  {value: 1, label: "Piramidi kapat", note: "Dört uç birleşti. Tabanın merkezinden tepeye dik uzaklık 4 cm."},
];
const cuts: Cut[] = ["parallel","axial"];
const shapes: Shape[] = ["Kare","Üçgen","Beşgen"];

function Solid({fold,cut,reveal=false}: {fold: Fold; cut?: Cut; reveal?: boolean}) {
  const section = cut ? pyramidCuts[cut] : undefined;
  const points = (vertices: readonly Point3[]) => vertices.map(p=>projectPoint(p,fold).join(",")).join(" ");
  // In this view, the north and west faces are behind the two front faces.
  const faces = foldedFaces(fold);
  const note = stages.find(s=>s.value === fold)!.note;
  return <svg className="pyramid-fold-solid" viewBox="0 0 300 216" role="img"
    aria-label={`${note}${section ? " "+section.guide : ""}${reveal && section ? " Kesit: "+section.shape+"." : ""}`}>
    <polygon points={points(baseCorners)} className="pyramid-fold-base"/>
    {[0,3,1,2].map(index=><polygon key={index} points={points(faces[index])}
      className={`pyramid-fold-face face-${index}`} data-face={index}/>)}
    {fold===0 && <polygon points={points(baseCorners)} className="pyramid-fold-hinges"/>}
    {section && <polygon points={points(section.plane)} className="pyramid-fold-plane"/>}
    {reveal && section && <polygon points={points(section.points)} className="pyramid-fold-section"/>}
  </svg>;
}

function TrueSection({cut}: {cut: Cut}) {
  const section = pyramidCuts[cut];
  // In the cutting plane the second axis is y for a horizontal cut and z for a vertical one.
  const coords = section.points.map(([x,y,z]) => {
    const vertical = cut === "parallel" ? y : z-2;
    return [80+20*x,55-20*vertical].join(",");
  });
  return <div className="pyramid-fold-profile">
    <svg viewBox="0 0 160 110" role="img" aria-label={`Kesite dik bakış: ${section.shape}. ${section.lengths}.`}>
      <polygon points={coords.join(" ")} className="pyramid-fold-section"/>
    </svg>
    <p><strong>{section.shape}</strong> · {section.lengths}<br/>Kesit alanı {section.calculation}.</p>
  </div>;
}

function Cuts() {
  const [cut,setCut] = useState<Cut>("parallel");
  const [guess,setGuess] = useState<Shape>();
  const [revealed,setRevealed] = useState(false);
  const section = pyramidCuts[cut];
  function selectCut(next: Cut) {
    if (next === cut) return;
    setCut(next);
    setGuess(undefined);
    setRevealed(false);
  }
  return <>
    <fieldset><legend>Kesme düzlemi</legend>{cuts.map(kind=>
      <button key={kind} type="button" className="secondary" aria-pressed={cut===kind} onClick={()=>selectCut(kind)}>{pyramidCuts[kind].label}</button>)}</fieldset>
    <p>{section.guide} Kesikli çerçeve düzlemin yönünü gösteriyor.</p>
    <Solid fold={1} cut={cut} reveal={revealed}/>
    <fieldset><legend>Kesite tam karşıdan bakarsan hangi şekli görürsün?</legend>{shapes.map(shape=>
      <button key={shape} type="button" className="secondary" aria-pressed={shape===guess}
        onClick={()=>{setGuess(shape);setRevealed(false);}}>{shape}</button>)}</fieldset>
    <button type="button" className="secondary" disabled={!guess} onClick={()=>setRevealed(true)}>Kesiti aç</button>
    <div role="status" aria-atomic="true">{revealed && <>
      <p>{guess===section.shape ? "Tahminin kesitle örtüşüyor." : `Tahminin ${guess?.toLocaleLowerCase("tr")}. Kesitte ${section.points.length} köşe var.`} {section.reason}</p>
      <TrueSection cut={cut}/>
    </>}</div>
  </>;
}

function Practice() {
  const [fold,setFold] = useState<Fold>(0);
  const active = stages.find(s=>s.value === fold)!;
  return <>
    <fieldset><legend>Kartonun katlanışı</legend>{stages.map(stage=>
      <button key={stage.value} type="button" className="secondary" aria-pressed={fold===stage.value} onClick={()=>setFold(stage.value)}>{stage.label}</button>)}</fieldset>
    <p role="status">{active.note}</p>
    {fold===1 ? <Cuts/> : <Solid fold={fold}/>}
  </>;
}

function Worked() {
  return <>
    <Solid fold={0}/>
    <p>Karton alanı karenin alanı ile dört yan yüzün alanları toplamıdır. 6² + 4 × (6 × 5 / 2) = 96 cm². Kapatınca yan yüz yüksekliği 5 cm kalır. Cismin dik yüksekliği √(5² − 3²) = 4 cm’dir.</p>
    {cuts.map(cut=><div className="pyramid-fold-example" key={cut}>
      <p><strong>{pyramidCuts[cut].label}</strong> · {pyramidCuts[cut].guide}</p>
      <div className="pyramid-fold-pair"><Solid fold={1} cut={cut} reveal/><TrueSection cut={cut}/></div>
      <p>{pyramidCuts[cut].reason}</p>
    </div>)}
  </>;
}

export default function PyramidFoldFigure({reference=false}: {reference?: boolean}) {
  return <figure className="pyramid-fold"><figcaption>Kare tabanlı karton piramit</figcaption>
    {reference ? <Worked/> : <Practice/>}
  </figure>;
}
