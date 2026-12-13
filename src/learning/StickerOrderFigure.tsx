import { useState } from "react";
import { StickerPress } from "./StickerPress";
import { machines, returnPuzzle, reverseStep, stickerOrder, type Level, type Machine, type Order } from "./stickerOrder";
import "./stickerOrder.css";

function WorkedOrder() {
  return <figure className="sticker-order" data-mode="sheet">
    <figcaption>Aynı dört daireden iki ayrı şerit</figcaption>
    <p>f(x) = x + 3 sona üç yıldız ekler. g(x) = 2x bütün şeridi kopyalar. Soldaki okları aşağı, sağdakileri yukarı izle.</p>
    <div className="sticker-examples">
      {(["gf", "fg"] as const).map(order => {
        const ribbon = stickerOrder(4, order);
        const [x, middle, out] = ribbon.numbers;
        return <div key={order}>
          <strong>({ribbon.name})(x) = {ribbon.formula}</strong>
          <StickerPress ribbon={ribbon} level={0} solved />
          <p>İleri · {x} → {middle} → {out}</p>
          <p>{ribbon.inverse}</p>
          <p>Geri · {reverseStep(ribbon, 2, ribbon.steps[1]).message} {reverseStep(ribbon, 1, ribbon.steps[0]).message}</p>
        </div>;
      })}
    </div>
    <p>İlk şeritte üç yıldızın da kopyası var. İkinci şeride yıldızlar kopyalamadan sonra eklendi. 14 ile 11 arasındaki fark bu üç yıldız.</p>
    <p>Her iki fonksiyon da ℝ’den ℝ’ye bire bir ve örtendir. Tersleri f⁻¹(y) = y − 3 ve g⁻¹(y) = y/2 olur. Örneğin 14’ten önce 3 çıkarıp sonra ikiye bölseydin 5,5 bulurdun. Başlangıçtaki 4’e dönemezdin.</p>
  </figure>;
}

function AnotherOrder() {
  const [answer, choose] = useState<number>();
  const [checked, check] = useState(false);
  return <div className="sticker-transfer">
    <fieldset>
      <legend>{returnPuzzle.prompt}</legend>
      {returnPuzzle.options.map(({ text }, i) => <button type="button" key={text} className="secondary" aria-pressed={answer === i}
        onClick={() => { choose(i); check(false); }}>{text}</button>)}
    </fieldset>
    <button type="button" disabled={answer === undefined || checked} onClick={() => check(true)}>Girdiyi kontrol et</button>
    <p role="status">{checked && answer !== undefined && <>
      <strong>{answer === returnPuzzle.correct ? "Doğru." : "Yeniden dene."}</strong> {returnPuzzle.options[answer].why}
    </>}</p>
  </div>;
}

export default function StickerOrderFigure({ reference = false }: { reference?: boolean }) {
  const [input, setInput] = useState(4);
  const [order, setOrder] = useState<Order>("gf");
  const [level, setLevel] = useState<Level>(2);
  const [note, setNote] = useState("");
  if (reference) return <WorkedOrder />;
  const ribbon = stickerOrder(input, order);
  const { name, steps, numbers, formula, inverse, other } = ribbon;
  const reset = () => { setLevel(2); setNote(""); };
  const undo = (choice: Machine) => {
    if (level === 0) return;
    const result = reverseStep(ribbon, level, choice);
    setLevel(result.level);
    setNote(result.message);
  };
  return <figure className="sticker-order" data-mode="lesson">
    <figcaption>İki makineyi değiştir, sonra adımları geri al.</figcaption>
    <label>Başlangıçtaki daire sayısı · {input}
      <input type="range" aria-label="Başlangıçtaki daire sayısı" min={0} max={6} value={input}
        onChange={e => { setInput(e.currentTarget.valueAsNumber); reset(); }} />
    </label>
    <button type="button" className="secondary" onClick={() => { setOrder(order === "gf" ? "fg" : "gf"); reset(); }}>Sırayı değiştir</button>
    <div className="sticker-examples">
      <div>
        <p><strong>Önce {steps[0]}, sonra {steps[1]} · ({name})(x) = {formula}</strong></p>
        <StickerPress ribbon={ribbon} level={level} />
        <p>İleri · {numbers.join(" → ")}. Diğer sırada sonuç {other}.</p>
        <p>{order === "gf" ? "Yıldızları da kopyaladın. Şeritte altı yıldız var." : "Yıldızlar en son eklendi. Şeritte üç yıldız var."}</p>
      </div>
      <div>
        <fieldset>
          <legend>Son işlemi hangi kural geri alır?</legend>
          {(["f", "g"] as const).map(op => <button key={op} type="button" className="secondary"
            disabled={!level} onClick={() => undo(op)}>{machines[op].undo}</button>)}
        </fieldset>
        <div aria-live="polite" aria-atomic="true" className="sticker-back">
          <p><strong>Geri · {numbers.slice(level).reverse().join(" → ")}</strong></p>
          {note && <p>{note}</p>}
          {level === 0 && <p>Başlangıca döndün. {inverse}.</p>}
        </div>
        <button type="button" className="secondary" disabled={level === 2 && !note} onClick={reset}>Çıktıya dön</button>
      </div>
    </div>
    <AnotherOrder />
  </figure>;
}
