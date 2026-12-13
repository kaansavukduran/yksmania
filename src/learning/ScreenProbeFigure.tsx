import { useState } from "react";
import { edges, screenProbe, type Edge } from "./screenProbe";
import "./screenProbe.css";

type Probe = ReturnType<typeof screenProbe>;
const Y = (v: number) => 112-6*v;
const location = (p: number) => p === 0 ? "Merkez" : Math.abs(p).toLocaleString("tr-TR") + " cm " + (p > 0 ? "yukarıda" : "aşağıda");

export function ScreenSketch({ row }: { row: Probe }) {
  const { point, source, low, high, rawUmbra, umbra, total } = row;
  const tipX = rawUmbra < 0 ? 26+144*source/(source-6) : 314;
  return <svg role="img" viewBox="0 0 366 224"
    aria-label={`${source ? source+" cm boyunda lamba" : "Noktasal kaynak"}, ortada 6 cm opak kart, sağda perde. ${row.edge}. ${location(point)}. ${row.reading}`}>
    <rect width="366" height="224" rx="12" fill="#fff2d6"/>
    <path d={`M170 94L314 ${Y(total/2)}V${Y(-total/2)}L170 130Z`} fill="#c3b6ca"/>
    <path d={`M170 94L${tipX} ${Y(umbra/2)}V${Y(-umbra/2)}L170 130Z`} fill="#39435d"/>
    <rect x="314" y="10" width="18" height="204" fill="#fff"/>
    <rect x="314" y={Y(total/2)} width="18" height={6*total} fill="#c3b6ca"/>
    {umbra > 0 && <rect x="314" y={Y(umbra/2)} width="18" height={6*umbra} fill="#39435d" data-core="band"/>}
    {rawUmbra === 0 && <circle cx="314" cy="112" r="3.5" fill="#17253d" data-core="point"/>}
    <rect x="314" y="10" width="18" height="204" stroke="#263951" strokeWidth="1.5" fill="none"/>
    {row.rays.map(({start, end, cross}, i) => <line data-ray={i} key={i} x1="26" y1={Y(start)} x2="314" y2={Y(end)}
      stroke={cross ? "#a33b1b" : "#183e6b"} strokeWidth="2.3" strokeDasharray={cross ? "6 4" : undefined}/>)}
    {[low, high].filter(s => Math.abs(s)<source/2).map(s =>
      <line key={s} data-sight={s} x1="26" y1={Y(s)} x2="314" y2={Y(point)}
        stroke="#711759" strokeWidth="2.3" strokeLinecap="round" strokeDasharray="1 4"/>)}
    <path d="M170 94V130" stroke="#111a2a" strokeWidth="8"/>
    {source ? <>
      <rect x="20" width="12" y={Y(source/2)} height={6*source} stroke="#783909" strokeWidth="2" fill="#ffbb25"/>
      {high > low && <rect x="22" width="8" y={Y(high)} height={6*(high-low)} fill="#39435d" data-covered=""/>}
    </> : <circle cx="26" cy="112" r="6" fill="#ffbb25" stroke="#783909" strokeWidth="2"/>}
    <path d="M334 0L354 -8V8Z" fill="#711759" transform={`translate(0 ${Y(point)})`} data-probe=""/>
  </svg>;
}

function SourceCheck() {
  const [answer, choose] = useState("");
  return <fieldset>
    <legend>Bir masa lambasının ışık veren yüzeyi tek noktaya küçülse gölge kenarında hangi bölge kaybolur?</legend>
    {["Tam gölge", "Yarı gölge"].map(option => <button className="secondary" type="button" key={option}
      aria-pressed={answer === option} onClick={() => choose(option)}>{option}</button>)}
    <div role="status">{answer && <p>{answer === "Yarı gölge"
      ? "Doğru. Bir nokta ya görünür ya da tamamen örtülür. Gölgenin kenarı keskinleşir."
      : "Kart noktasal kaynaktan gelen ışığı hâlâ kesebilir. Kaynağın sadece bir parçasını görmek mümkün mü?"}</p>}</div>
  </fieldset>;
}

export default function ScreenProbeFigure({ reference }: { reference?: boolean }) {
  const [source, resize] = useState(8);
  const [point, move] = useState(6);
  const [edge, trace] = useState<Edge>(reference ? "Üst kenar" : "İki kenar");
  const row = screenProbe(source, point, edge);
  const size = source ? source+" cm" : "Noktasal";
  const dark = row.umbra ? row.umbra+" cm" : row.rawUmbra === 0 ? "tek nokta" : "yok";
  return <figure className="screen-probe" data-mode={reference ? "solved" : "try"}>
    <figcaption>Lamba solda, opak kart ortada, perde sağda</figcaption>
    {!reference && <>
      <label>Kaynak boyu · {size}
        <input type="range" min="0" max="16" step="1" aria-label="Kaynak boyu" aria-valuetext={size} value={source}
          onChange={e => resize(e.currentTarget.valueAsNumber)}/>
      </label>
      <label>Perdedeki işaret · {location(point)}
        <input type="range" min="-16" max="16" step="0.5" aria-label="Perdedeki işaret" aria-valuetext={location(point)}
          value={point} onChange={e => move(e.currentTarget.valueAsNumber)}/>
      </label>
      <fieldset><legend>Kartın hangi kenarındaki ışınları izleyelim?</legend>
        {edges.map(name => <button className="secondary" type="button" key={name}
          aria-pressed={edge === name} onClick={() => trace(name)}>{name}</button>)}
      </fieldset>
    </>}
    {reference && <p>Kaynak {size}. İşaret, merkezden {location(point)}. Üst kenardan geçen ışınları izle.</p>}
    <ScreenSketch row={row}/>
    <div role="status" aria-atomic="true" className="probe-reading">
      <p><strong>{row.reading}</strong></p>
      <p>Tam gölge {dark}. Yarı gölge toplamı {row.penumbra} cm.</p>
      <p>{!source ? "Noktasal kaynaktan kartın kenarına ulaşan ışın sınırı belirler."
        : "Düz çizgiler aynı taraftaki uçları, kesik çizgiler karşı uçları birleştirir. Soldaki çubuğun işaretten görünmeyen kısmı koyudur."}</p>
      {row.high > row.low && row.high-row.low < source && <p>Üçgenden lambaya doğru noktalı yolu izle. Görünen bölümün sınırını bulacaksın.</p>}
    </div>
    {!reference && <SourceCheck/>}
  </figure>;
}
