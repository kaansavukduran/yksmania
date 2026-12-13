import { useState } from "react";
import { compareLight, controls, firstPair, groupName, lightContrast, lightRows, treatments, type LightChoice } from "./lightPairs";
import "./lightPairs.css";

function Grid({ choice }: { choice?: LightChoice }) {
  const from = choice ? [choice.control] : controls;
  const to = choice ? [choice.treatment] : treatments;
  const left = 52;
  const right = 216;
  const startY = (row: number) => 36 + row * 96;
  const description = lightRows.map(({ a, b, meanA, meanB }) =>
    a.water + " mL su. " + a.id + ", " + a.light + " saat, " + meanA + " cm. " +
    b.id + ", " + b.light + " saat, " + meanB + " cm.").join(" ");
  const lines = from.map((control, i) => {
    const first = lightRows[control / 2].a;
    const second = lightRows[(to[i] - 1) / 2].b;
    const y1 = startY(control / 2) + 42;
    const y2 = startY((to[i] - 1) / 2) + 42;
    const angle = Math.atan2(y2 - y1, 40) * 180 / Math.PI;
    return { y1, y2, angle, pair: first.id + second.id };
  });
  return <svg role="img" aria-label={"Ortalama boy artışları. " + description + " Seçilen gruplar " + lines.map(line => line.pair.split("").join(" ve ")).join(", ") + "."}
    viewBox="0 0 340 226" textAnchor="middle" fill="#1c3042" fontSize="16" fontWeight="600">
    <text x="26" y="23">Su</text>
    <text x={left + 58} y="23">{lightRows[0].a.light} saat</text>
    <text x={right + 58} y="23">{lightRows[0].b.light} saat</text>
    {lightRows.map(({ a, b, meanA, meanB }, row) => (
      <g key={a.id} transform={"translate(0 " + startY(row) + ")"}>
        <text x="26" y="38">{a.water}</text>
        <text x="26" y="58">mL</text>
        {[a, b].map((group, col) => {
          const mean = col === 0 ? meanA : meanB;
          const picked = lines.some(line => line.pair.includes(group.id));
          return <g key={group.id} data-group={group.id} transform={"translate(" + (col ? right : left) + " 0)"}>
            <rect width="116" height="84" rx="9" fill={picked ? "#fff5dc" : "#fff"}
              stroke={picked ? "#8f400c" : "#97a7b1"} strokeWidth={picked ? 3 : 1} />
            <text x="22" y="33" fontSize="20">{group.id}</text>
            <text x="22" y="57">{mean}</text>
            <path d="M43 74 H108" stroke="#485761" strokeWidth="2" />
            {group.readings.map((value, i) => (
              <g key={i} transform={"translate(" + (54 + i * 22) + " 74)"}>
                <line y2={-5 * value} stroke="#23715c" strokeWidth="3" />
                <circle cy={-5 * value} r="5" fill="#23715c" />
              </g>
            ))}
            <line data-mean={mean} x1="41" x2="110" y1={74 - 5 * mean} y2={74 - 5 * mean}
              stroke="#203445" strokeWidth="2.5" strokeDasharray="5 3" />
          </g>;
        })}
      </g>
    ))}
    {lines.map(({ y1, y2, angle, pair }) => <g key={pair} data-pair={pair} stroke="#8f400c" strokeWidth="3" fill="none">
      <line x1="172" x2="212" y1={y1} y2={y2} />
      <path d="M-9 -5 L0 0 L-9 5" transform={"translate(212 " + y2 + ") rotate(" + angle + ")"} />
    </g>)}
  </svg>;
}

export default function LightPairsFigure({ reference = false }: { reference?: boolean }) {
  const [choice, set] = useState<LightChoice>(firstPair);
  const { control, treatment, answer } = choice;
  const { a, b, equation, feedback, valid } = compareLight(choice);
  return <figure className="light-pairs" data-mode={reference ? "paper" : "explore"}>
    <figcaption>Ortalama boy artışı (cm) · Temsili veriler</figcaption>
    <p>Her nokta bir bitkinin uzamasını gösterir. Kesikli çizgi ve harfin altındaki sayı grup ortalamasıdır.</p>
    <Grid choice={reference ? undefined : choice} />
    {reference ? <p>{lightContrast} Su miktarı değişince iki grup arasında gözlediğimiz fark da değişti. Bu sayıları başka türlere genelleyemeyiz.</p> : <>
      <div className="light-pair-picker" role="group" aria-label="Kontrol grubu">
        <strong>Kontrol · {a.light} saat ışık</strong>
        {controls.map(index => <button type="button" key={index} className="secondary" aria-pressed={control === index}
          onClick={() => set({ control: index, treatment })}>{groupName(index)}</button>)}
      </div>
      <div className="light-pair-picker" role="group" aria-label="Deney grubu">
        <strong>Deney · {b.light} saat ışık</strong>
        {treatments.map(index => <button type="button" key={index} className="secondary" aria-pressed={treatment === index}
          onClick={() => set({ control, treatment: index })}>{groupName(index)}</button>)}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p>{a.id} grubu · {a.readings.join(", ")} cm<br />{b.id} grubu · {b.readings.join(", ")} cm</p>
        <strong>{equation}</strong>
      </div>
      <div className="light-pair-picker" role="group" aria-label="Karşılaştırmayı değerlendir">
        <strong>Değişen tek koşul ışık süresi mi?</strong>
        {[true, false].map(value => <button type="button" key={String(value)} className="secondary" aria-pressed={answer === value}
          onClick={() => set({ ...choice, answer: value })}>{value ? "Evet" : "Hayır"}</button>)}
      </div>
      <p role="status">{feedback}{valid && answer && " Diğer satırda fark kaç santimetre?"}</p>
      <button type="button" className="secondary" onClick={() => set(firstPair)}>Başa dön</button>
    </>}
  </figure>;
}
