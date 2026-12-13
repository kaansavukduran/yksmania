import { useState } from "react";
import { firstTile, measureSquare } from "./rootMeasurement";
import { TileGauge } from "./TileGauge";
import "./rootCaliper.css";

function Measurement({ values }: { values: typeof firstTile }) {
  const row = measureSquare(values);
  return <div className="tile-reading">
    <TileGauge row={row}/>
    <div role="status" aria-atomic="true">
      <p><strong>{row.reading}</strong></p>
      <p>{row.proof}</p>
    </div>
  </div>;
}

function Transfer() {
  const [choice, choose] = useState("");
  return <fieldset>
    <legend>Yeni ölçüyle dene</legend>
    <p>Alanı 8 cm² olan dört eş kareyle daha büyük bir kare yaptın. Yeni kenar kaç santimetre?</p>
    {["2√2", "4√2", "8√2"].map(item => <button key={item} type="button" className="secondary"
      aria-pressed={choice === item} onClick={() => choose(item)}>{item} cm</button>)}
    <div role="status" aria-atomic="true">{choice && <p>{choice === "4√2"
      ? "Doğru. Alan 4 × 8 = 32 cm². Kenar √32 = 4√2 cm."
      : choice === "2√2" ? "Bu tek seramiğin kenarı. Bir sıraya iki seramik koydun."
      : "Bu uzunluk için bir sırada dört seramik gerekirdi. Sırada yalnız iki tane var."}</p>}</div>
  </fieldset>;
}

function Experiment() {
  const [values, set] = useState(firstTile);
  const { area, tiled, mark } = values;
  const target = measureSquare(values).target;
  return <>
    <label>Tek seramiğin alanı · {area} cm²
      <input type="range" min={1} max={25} step={1} value={area} aria-label="Tek seramiğin alanı"
        onChange={event => set({ ...values, area: event.currentTarget.valueAsNumber })}/>
    </label>
    <button type="button" className="secondary" onClick={() => set({ ...values, tiled: !tiled })}>
      {tiled ? "Tek kareye dön" : "Dört kareyi birleştir"}
    </button>
    <p>Üçgeni sağ kenara getir. Tam denk gelmiyorsa hemen soldaki çizgiyi seç. Cetvelde küçük çizgiler 1 mm aralıklı.</p>
    <Measurement values={values}/>
    <label>Cetvel işareti · {mark} mm
      <input type="range" min={0} max={100} step={1} value={mark} aria-label="Cetvel işareti"
        onChange={event => set({ ...values, mark: event.currentTarget.valueAsNumber })}/>
    </label>
    <button type="button" className="secondary" onClick={() => set({ ...values, mark: target })}>İşareti kenara yaklaştır</button>
    <button type="button" className="text-button" onClick={() => set(firstTile)}>İlk ölçüye dön</button>
    <Transfer/>
  </>;
}

export default function RootCaliperFigure({ reference }: { reference?: boolean }) {
  return <figure className="root-caliper">
    <figcaption>Kenar uzunluğunu cetvelle sınırla</figcaption>
    {reference ? <>
      <p>Tek seramikte kenar 31 ile 32 mm arasındadır.</p>
      <Measurement values={{ ...firstTile, mark: 31 }}/>
      <p>Aynı cetvelde dört seramiğin alanı dört katına, bir sıranın uzunluğu iki katına çıkar.</p>
      <Measurement values={{ ...firstTile, tiled: true, mark: 63 }}/>
    </> : <Experiment/>}
  </figure>;
}
