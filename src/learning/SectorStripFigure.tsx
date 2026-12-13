import { useState } from "react";
import { sectorCounts, sectorStrip } from "./sectorStrip";
import "./sectorStrip.css";

type Strip = ReturnType<typeof sectorStrip>;
const number = (x: number) => x.toLocaleString("tr-TR", { maximumFractionDigits: 6 });
const pi = (x: number) => x === 1 ? "π" : number(x) + "π";

export function SectorSketch({ row, compare }: { row: Strip; compare: boolean }) {
  const { n, r, pieces } = row;
  const R = 15 * r, d = 15 * row.halfChord, h = 15 * row.height;
  const path = `M0 0 L${-d} ${-h} A${R} ${R} 0 0 1 ${d} ${-h} Z`;
  const mid = R + 15, stripY = 2 * R + 47 + R / 2;
  const width = Math.PI * R;
  return <svg viewBox={`0 0 360 ${3 * R + 82}`} role="img"
    aria-label={`${r} cm yarıçaplı daire. ${n} eş dilim altta sırayla ters ve düz dizili. Üstte ve altta ${n/2} yay var.${compare ? " Kesikli dikdörtgenin eni " + r + "π cm, boyu " + r + " cm." : ""}`}>
    <rect width="360" height={3 * R + 82} rx="12" fill="#fff7ec"/>
    {pieces.map(({ x, y, rotation }, i) => <g key={i} data-sector={i} fill={i % 2 ? "#a6dedc" : "#ffb474"}
      stroke="#26344b" strokeWidth={n > 32 ? .85 : 1.3} strokeLinejoin="round">
      <path d={path} transform={`translate(180 ${mid}) rotate(${360*i/n})`}/>
      <path d={path} transform={`translate(${180+15*x} ${stripY+15*y}) rotate(${rotation})`}/>
    </g>)}
    <circle cx="180" cy={mid} r="3" fill="#26344b"/>
    {compare && <g fill="none" stroke="#6c2259" strokeWidth="2">
      <rect data-target="rectangle" x={180-width/2} y={stripY-R/2} width={width} height={R} strokeDasharray="6 4"/>
      <path d={`M${180-width/2} ${stripY+R/2+22}h${width}`}/>
      {[-1,1].map(side => <path key={side} d={`M${180+side*width/2} ${stripY+R/2+17}v10`}/>)}
    </g>}
  </svg>;
}

function ScaleCheck() {
  const [choice, choose] = useState(0);
  return <fieldset>
    <legend>İki daire de 8 eş dilime ayrıldı. Yarıçap 3 cm’den 6 cm’ye çıkınca bir dilimin alanı kaç katına çıkar?</legend>
    {[2,4,8].map(factor => <button type="button" className="secondary" key={factor}
      aria-pressed={choice === factor} onClick={() => choose(factor)}>{factor} katına</button>)}
    <div role="status">{choice > 0 && <p>{choice === 4
      ? "Doğru. Yarıçap iki katına çıkınca hem taban hem yükseklik iki katına çıkar. Alan oranı 2 × 2 = 4."
      : choice === 2 ? "Yayın uzunluğu iki katına çıkar. Alan için şeridin yüksekliğinin de değiştiğini düşün."
        : "Sekiz, iki dairede de dilim sayısı. Karşılaştırırken her iki alanı da sekize böl."}</p>}</div>
  </fieldset>;
}

export default function SectorStripFigure({ reference }: { reference?: boolean }) {
  const [radius, resize] = useState(4);
  const [count, divide] = useState(8);
  const [compare, toggle] = useState(!!reference);
  const row = sectorStrip(radius, count);
  return <figure className="sector-strip" data-mode={reference ? "solved" : "try"}>
    <figcaption>Aynı dilimler, iki farklı diziliş</figcaption>
    {!reference && <>
      <label>Yarıçap · {radius} cm
        <input type="range" min={2} max={6} step={1} aria-label="Yarıçap" value={radius} aria-valuetext={radius + " cm"}
          onChange={e => resize(e.currentTarget.valueAsNumber)}/>
      </label>
      <fieldset>
        <legend>Daireyi kaç eş dilime bölelim?</legend>
        {sectorCounts.map(n => <button type="button" className="secondary" key={n}
          aria-pressed={count === n} onClick={() => divide(n)}>{n}</button>)}
      </fieldset>
      <button type="button" className="secondary" aria-pressed={compare} onClick={() => toggle(!compare)}>Dikdörtgenle karşılaştır</button>
    </>}
    <SectorSketch row={row} compare={compare}/>
    <div role="status" aria-atomic="true" className="strip-reading">
      <p><strong>Yarıçap {radius} cm.</strong> Çevre {2*radius}π cm. Her iki şeklin alanı {row.areaPi}π cm².</p>
      <p>Bir dilim {number(row.angle)}°. Yayı {pi(row.arcPi)} cm, alanı {pi(row.piecePi)} cm².</p>
      <p>Üstteki {count/2} yayın toplamı {radius}π cm. Her yayın iki ucunu düz bir çizgiyle birleştir. Yay bu çizgiden en çok yaklaşık {(10*row.sagitta).toLocaleString("tr-TR", { maximumFractionDigits: 3 })} mm yükselir.</p>
      {compare && <p>Kesikli sınır {radius}π cm × {radius} cm. Alttaki ölçü çizgisi tabanı gösterir. Dilimler inceldikçe şerit bu dikdörtgene yaklaşır. Alan hep aynı kalır.</p>}
    </div>
    {!reference && <ScaleCheck/>}
  </figure>;
}
