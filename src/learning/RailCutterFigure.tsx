import { useState } from "react";
import { anglePairs, readRails, type AnglePair, type RailTilt } from "./railCutter";
import "./railCutter.css";

export function RailDrawing({ theta, tilt, pair }: { theta:number; tilt:RailTilt; pair:AnglePair }) {
  const m = readRails(theta,tilt,pair);
  const alt = anglePairs.find(p => p.key === pair)!;
  return <svg viewBox="0 0 380 223" role="img" aria-label={(tilt ? "Alt ray 10° eğimli. " : "Raylar paralel. ") + alt.name + " açı çifti. Üst " + m.top.size + "°, alt " + m.bottom.size + "°."}>
    <rect width="380" height="223" rx="10" fill="#eef1e6"/>
    <text x="11" y={m.upper.y+5} fill="#27332b" fontSize="15" fontWeight="700">Üst ray</text>
    <text x="11" y={m.lowerLeft.y+5} fill="#27332b" fontSize="15" fontWeight="700">Alt ray</text>
    <path d={m.top.fill} data-sector="upper" data-degrees={m.top.size} fill="#e6b46f"/>
    <path d={m.bottom.fill} data-sector="lower" data-degrees={m.bottom.size} fill="#9bcbd5"/>
    <line x1="87" y1={m.upper.y} x2="363" y2={m.upper.y} stroke="#38483e" strokeWidth="4"/>
    <line x1={m.lowerLeft.x} y1={m.lowerLeft.y} x2={m.lowerRight.x} y2={m.lowerRight.y} stroke="#38483e" strokeWidth="4"/>
    {!tilt && [m.upper.y,m.lower.y].map(y => <polyline key={y} points={'96,' + (y-4) + ' 102,' + y + ' 96,' + (y+4)} fill="none" stroke="#26392d" strokeWidth="2.5"/>)}
    <line x1={m.rodTop.x} y1={m.rodTop.y} x2={m.rodEnd.x} y2={m.rodEnd.y} stroke="#543e56" strokeWidth="4" strokeLinecap="round"/>
    <path d={m.top.arc} fill="none" stroke="#81430a" strokeWidth="3"/>
    <path d={m.bottom.arc} fill="none" stroke="#215971" strokeWidth="3" strokeDasharray="4 2"/>
    {[m.upper,m.lower].map((p,i) => <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#26362e"/>)}
  </svg>;
}

const answers = [
  ["Evet, paraleller", "Doğru. İki farklı doğru bir kesenle kesildiğinde aynı yandaki iç açıların toplamı 180° ise doğrular paraleldir."],
  ["Hayır, paralel olamazlar", "72° + 108° = 180°. Aynı yandaki iç açılar bütünlerse paralellik koşulu sağlanır."],
  ["Açıların eşit olması gerekir", "Aynı yandaki iki iç açı aranıyor. Yöndeş veya iç ters açı eşitliği bu çiftin kuralı değil."],
] as const;

export default function RailCutterFigure({ reference }: { reference?:boolean }) {
  const [angle, changeAngle] = useState(65);
  const [tilt, changeTilt] = useState<RailTilt>(0);
  const [pair, changePair] = useState<AnglePair>("alternateInside");
  const [answer, choose] = useState("");
  const shown = reference ? "sameInside" : pair;
  const theta = reference ? 65 : angle;
  const railTilt = reference ? 0 : tilt;
  const m = readRails(theta,railTilt,shown);
  const position = anglePairs.find(item => item.key === shown)!;
  return <figure className="rail-cutter" data-mode={reference ? "solved" : "try"}>
    <figcaption>{reference ? "Aynı yandaki iki iç açı" : "Paralellik değişirse açılar ne olur?"}</figcaption>
    <p>Üst açı düz yayla, alt açı kesikli yayla işaretli. Rayların üzerindeki eş oklar paralelliği gösterir.</p>
    <RailDrawing theta={theta} tilt={railTilt} pair={shown}/>
    {!reference && <>
      <fieldset><legend>Hangi açı çifti?</legend>
        {anglePairs.map(item => <button type="button" className="secondary" key={item.key}
          aria-pressed={item.key===pair} onClick={() => changePair(item.key)}>{item.name}</button>)}
      </fieldset>
      <label>Çubuğun sağa yatay yönle açısı · {angle}°
        <input type="range" aria-label="Çubuğun açısı" aria-valuetext={angle + " derece"} min={40} max={140} step={5} value={angle}
          onChange={event => changeAngle(event.currentTarget.valueAsNumber)}/>
      </label>
      <fieldset><legend>Alt rayın yönü</legend>
        {([0,10] as const).map(value => <button type="button" className="secondary" key={value}
          aria-pressed={value===tilt} onClick={() => changeTilt(value)}>{value === 0 ? "Üst raya paralel" : "Sağ ucu 10° kaldır"}</button>)}
      </fieldset>
    </>}
    <div className="rail-reading" role="status" aria-atomic="true">
      <p>{position.name}. {position.position}</p>
      <p>Üst açı {m.top.size}°, alt açı {m.bottom.size}°. {m.reading}.</p>
      <p>{railTilt ? "Rayların yönleri farklı. Alt kesişimdeki ölçüleri eğik rayın yeni yönünden oku."
        : shown === "sameInside" ? "Raylar paralel. Aynı yandaki iç açılar bir doğru açıyı tamamlıyor."
          : "Raylar paralel. Bu iki açının ölçüsü çubuğu döndürdüğünde de eşit kalır."}</p>
    </div>
    {reference ? <p>Üstte 65° verilirse altta 180° − 65° = 115° kalır. Alt rayın sağ ucu 10° kaldırılırsa alttaki iç açı 125° olur.</p>
      : <fieldset><legend>Yeni ray çiftini denetle</legend>
        <p>Bir kesenin aynı yanındaki iç açılar 72° ve 108°. Bu ölçüler iki doğrunun paralel olduğunu gösterir mi?</p>
        {answers.map(([label]) => <button className="secondary" type="button" key={label}
          aria-pressed={answer===label} onClick={() => choose(label)}>{label}</button>)}
        <p role="status">{answers.find(([label]) => label===answer)?.[1]}</p>
      </fieldset>}
  </figure>;
}
