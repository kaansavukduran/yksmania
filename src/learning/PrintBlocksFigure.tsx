import { useState } from "react";
import { blocks, initialBlocks, pascalRow, readPrint, toggleBlock, type Block } from "./printBlocks";
import "./printBlocks.css";

type View = "selection" | "binomial";
const cx = (i: number) => 54 + i * 77;

function Leaf() {
  return <>
    <path d="M-10 7 Q-15 -10 11 -12 Q16 8 -10 7Z" fill="#367758"/>
    <path d="M-10 8 Q-3 0 7 -8" fill="none" stroke="#dcebb8" strokeWidth="2"/>
  </>;
}

export function PrintPress({ selected }: { selected: readonly Block[] }) {
  return <svg viewBox="0 0 340 201" role="img"
    aria-label={"Baskı şeridi. " + (selected.length ? "Yapraklı konumlar " + selected.join(", ") : "Dört hücre de boş") + "."}>
    <rect x="2" y="2" width="336" height="197" rx="11" fill="#f1e6d2" stroke="#554535" strokeWidth="3"/>
    <rect x="19" y="20" width="302" height="7" rx="3" fill="#907e67"/>
    <rect x="13" y="119" width="314" height="57" rx="4" fill="#fffdf1" stroke="#6e6554" strokeWidth="2"/>
    {blocks.map((block,i) => {
      const pressed = selected.includes(block);
      return <g key={block} data-block={block} data-leaf={pressed}>
        <rect x={cx(i)-4} y="15" width="8" height="42" rx="3" fill="#64747a"/>
        <g className="print-die" style={{ transform: pressed ? "translateY(19px)" : "translateY(0px)" }}>
          <rect x={cx(i)-12} y="34" width="24" height="44" rx="8" fill="#a46d45" stroke="#644638" strokeWidth="2"/>
          <path d={'M' + (cx(i)-17) + ' 68h34l8 14v8h-50v-8Z'} fill="#99693f" stroke="#644638" strokeWidth="2"/>
          <rect x={cx(i)-26} y="90" width="52" height="7" rx="2" fill="#324c43"/>
        </g>
        <rect x={cx(i)-27} y="124" width="54" height="46" rx="4" fill={pressed ? "#e3edd5" : "#fcf7e9"} stroke="#9e977d"/>
        {pressed && <g transform={'translate(' + cx(i) + ' 148)'}><Leaf/></g>}
        <text x={cx(i)} y="192" fontSize="16" fontWeight="700" textAnchor="middle" fill="#3d3c31">{block}</text>
      </g>;
    })}
  </svg>;
}

const tasks = {
  selection: {
    prompt: "Şimdi beş kalıbın dördü basılacak. Kaç farklı son desen çıkar?",
    choices: [["4", "Dört, basılan kalıp sayısı. Her boş konum ayrı bir desen verir."], ["5", "Doğru. Tek boş hücreyi beş yerde bırakabilirsin."], ["120", "120, dört kalıbı basabileceğin sıraları da sayar. Son şeritte bu sıra görünmez."]],
  },
  binomial: {
    prompt: "Beş çarpanlı (1 + x)⁵ açılımında x² teriminin katsayısı kaçtır?",
    choices: [["2", "İki, x seçilen çarpan sayısı. Hangi iki çarpanın seçildiğini de say."], ["10", "Doğru. İki konumu 5 × 4 ÷ 2 = 10 şekilde seçebilirsin."], ["20", "Her çifti iki sırayla saydın. İki seçimin yerini değiştirmek çarpımı değiştirmez."]],
  },
} as const;

function PrintWorkshop({ reference, view }: { reference?: boolean; view: View }) {
  const binomial = view === "binomial";
  const [order, setOrder] = useState(initialBlocks);
  const [answer, setAnswer] = useState("");
  const shown = reference ? (binomial ? [1, 3, 4] as const : initialBlocks) : order;
  const row = readPrint(shown);
  const task = tasks[view];
  return <figure className="print-blocks" data-view={view} data-mode={reference ? "solved" : "try"}>
    <figcaption>{binomial ? "Her kalıp bir çarpan" : "Dört kalıplı yaprak baskısı"}</figcaption>
    <p>{binomial ? "Bir kalıba basınca hücresine yaprak çıkar ve o çarpandan x seçilir. Boş hücre 1 verir." :
      "Her kalıp yalnız kendi hücresine basıyor. İki kalıp seç, sonra basış sırasını tersine çevir."}</p>
    <PrintPress selected={row.selected}/>
    {!reference && <fieldset><legend>Kâğıtta hangi kalıpların izi olsun?</legend>
      {blocks.map(block => <button className="secondary" type="button" key={block}
        aria-pressed={row.selected.includes(block)} onClick={() => setOrder(previous => toggleBlock(previous, block))}>{block}. kalıp</button>)}
      {!binomial && <button className="secondary" type="button" disabled={order.length < 2}
        onClick={() => setOrder(previous => [...previous].reverse())}>Basış sırasını tersine çevir</button>}
    </fieldset>}
    <div className="print-reading" role="status" aria-atomic="true">
      {!binomial && <p>Basış sırası: {shown.length ? shown.join(" → ") : "hiç basılmadı"}.</p>}
      <p>Son desen: {row.k ? row.selected.join(", ") + " numaralı hücreler dolu." : "dört hücre de boş."}</p>
      {binomial && <p>{blocks.map(block => row.selected.includes(block) ? "x" : "1").join(" · ")} = {row.rowTerm}. Açılımdaki terim: {row.term}.</p>}
      <p>{row.k} yapraklı desen sayısı: C(4, {row.k}) = {row.coefficient}.</p>
    </div>
    <p>{row.k ? "Olası konum seçimleri: " + row.ways.map(group => "{" + group.join(", ") + "}").join(" · ") : "Tek seçim boş kümedir: ∅."}</p>
    {binomial && <p>Pascal satırı: {pascalRow.join(", ")}. Soldan ilk sayı sabit terime, sonraki sayılar sırasıyla x, x², x³ ve x⁴ terimlerine aittir.</p>}
    {reference ? <p>{binomial ? "Dört konumdan üçü x verdiğinde boş bırakılabilecek tek hücre için dört seçenek vardır. x³’ün katsayısı 4’tür."
      : "1 → 3 ve 3 → 1, aynı iki hücreyi doldurur. Her iki kalıplı son desen iki basış sırasına karşılık gelir."}</p>
      : <fieldset><legend>Başka bir baskı</legend><p>{task.prompt}</p>
        {task.choices.map(([label]) => <button type="button" className="secondary" key={label}
          aria-pressed={label === answer} onClick={() => setAnswer(label)}>{label}</button>)}
        <p role="status">{task.choices.find(([label]) => label === answer)?.[1]}</p>
      </fieldset>}
  </figure>;
}

export function PrintSelectionFigure({ reference }: { reference?: boolean }) {
  return <PrintWorkshop reference={reference} view="selection"/>;
}
export function PrintBinomialFigure({ reference }: { reference?: boolean }) {
  return <PrintWorkshop reference={reference} view="binomial"/>;
}
