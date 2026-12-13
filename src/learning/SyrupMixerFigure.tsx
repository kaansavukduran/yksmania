import { useState } from "react";
import { syrupOrder, syrupStart, weighSyrup } from "./syrupMixer";
import { SyrupScale } from "./SyrupScale";
import "./syrupMixer.css";

function NewRecipe() {
  const [choice, choose] = useState("");
  return <fieldset>
    <legend>Şekeri eşitle</legend>
    <p>Başka bir tarifte 100 g A kullanıyorsun. A ve B’den gelen şeker kütleleri eşit olsun. Kaç gram B almalısın?</p>
    {["50", "100", "200"].map(item => <button type="button" key={item} className="secondary"
      aria-pressed={choice === item} onClick={() => choose(item)}>{item} g</button>)}
    <div role="status" aria-atomic="true">{choice && <p>{choice === "50"
      ? "Doğru. 100 g A’da 20 g şeker var. B’de şeker oranı iki kat olduğu için yarısı yeter. 50 × 40/100 = 20 g."
      : choice === "100" ? "Şurup kütlelerini eşitledin. 100 g B’de 40 g şeker var. A’nın getirdiği şekerin iki katı."
      : "200 g B’den 80 g şeker gelir. B daha derişik olduğundan aynı şeker miktarı için daha azı yeter."}</p>}</div>
  </fieldset>;
}

export default function SyrupMixerFigure({ reference }: { reference?: boolean }) {
  const [amounts, set] = useState(syrupStart);
  const row = weighSyrup(reference ? syrupOrder : amounts);
  return <figure className="syrup-mixer" data-mode={reference ? "solved" : "mix"}>
    <figcaption>200 g şurup hazırla. Şeker oranı %25 olsun.</figcaption>
    {!reference && <>
      <p>Her iki şuruptan da 25 gramlık paylar alabilirsin. Önce B’yi bir pay azalt, sonra A’yı bir pay artır.</p>
      {(["a", "b"] as const).map(key => {
        const label = key === "a" ? "A şurubu (%20)" : "B şurubu (%40)";
        return <label key={key}>{label} · {amounts[key]} g
          <input type="range" min={0} max={200} step={25} value={amounts[key]} aria-label={label}
            aria-valuetext={amounts[key] + " gram"}
            onChange={event => set({ ...amounts, [key]: event.currentTarget.valueAsNumber })}/>
        </label>;
      })}
    </>}
    <p>Her sıra 25 g şurup. Her eşkenar dörtgen 5 g şekeri, her daire 5 g suyu gösterir. Alttaki cetvel son şeker yüzdesini gösterir.</p>
    <SyrupScale row={row}/>
    <div className="syrup-reading" role="status" aria-atomic="true">
      <p>Şeker · {row.sugarA} g + {row.sugarB} g = <strong>{row.sugar} g</strong><br/>
        Şurup · {row.sugar} g şeker + {row.water} g su = <strong>{row.total} g</strong></p>
      <p><strong>{row.result}</strong> {row.balance}</p>
      <p>{row.order}</p>
    </div>
    {reference ? <p>25 g A yerine 25 g B koyarsan kütle yine 200 g kalır. Şeker 50 − 5 + 10 = 55 g, yeni oran %27,5 olur.</p> : <>
      <button type="button" className="secondary" onClick={() => set({ a: amounts.b, b: amounts.a })}>Miktarları değiş tokuş et</button>
      <button type="button" className="secondary" onClick={() => set(syrupStart)}>Eşit kütlelere dön</button>
      <NewRecipe/>
    </>}
  </figure>;
}
