import { useState } from "react";
import { targetNames, vialItems, vialSnapshot, vialStages, vialStructures, type CountTarget, type Stage } from "./sealedVial";
import "./sealedVial.css";

const radius = { H: 8, O: 11 };
const stages: Stage[] = [0, 1, 2];
const targets: CountTarget[] = ["molecule", "H", "O"];

function Cell({ stage, marked }: { stage: Stage; marked: ReadonlySet<string> }) {
  const { molecules, speciesCount: n } = vialSnapshot(stage);
  return <svg role="img" viewBox="0 0 348 211"
    aria-label={`Sızdırmaz kap. ${n.peroxide} H₂O₂, ${n.water} H₂O ve ${n.oxygen} O₂ molekülü.`}>
    <rect x="18" y="23" width="312" height="177" rx="14" fill="#f2f7f5" stroke="#3e6166" strokeWidth="2.8" />
    <rect x="12" y="12" width="324" height="17" rx="5" fill="#48686d" />
    <rect x="33" y="10" width="12" height="24" rx="2.5" fill="#c0a571" stroke="#4e4b42" />
    <rect x="302" y="10" width="12" height="24" rx="2.5" fill="#c0a571" stroke="#4e4b42" />
    {molecules.map(({ species, x, y }, i) => {
      const { atoms, bonds } = vialStructures[species];
      const height = species === "peroxide" ? 70 : 47;
      return <g key={i} transform={`translate(${x} ${y})`} data-species={species}>
        {marked.has(String(i)) && <rect data-count-mark="molecule" x="-37" y={-height / 2} width="74" height={height} rx="13"
          fill="none" stroke="#744600" strokeWidth="2.4" strokeDasharray="5 3" />}
        {bonds.map(([from, to, order]) => {
          const a = atoms[from], b = atoms[to];
          const d = Math.hypot(b.x - a.x, b.y - a.y);
          const dx = (b.x - a.x) / d, dy = (b.y - a.y) / d;
          return (order === 2 ? [-2.8, 2.8] : [0]).map(offset =>
            <line key={`${from}-${to}-${offset}`} stroke="#3c4950" strokeWidth="2.3"
              x1={a.x + dx * radius[a.element] - dy * offset} y1={a.y + dy * radius[a.element] + dx * offset}
              x2={b.x - dx * radius[b.element] - dy * offset} y2={b.y - dy * radius[b.element] + dx * offset} />,
          );
        })}
        {atoms.map((atom, j) => <g key={j} transform={`translate(${atom.x} ${atom.y})`} data-atom={atom.element}>
          {marked.has(`${i}-${j}`) && <circle data-count-mark={atom.element} r={radius[atom.element] + 3}
            stroke="#754400" strokeWidth="2" fill="none" />}
          <circle r={radius[atom.element]} fill={atom.element === "H" ? "#e5edf0" : "#bd5544"} stroke="#36434a" strokeWidth="1" />
          <text textAnchor="middle" y={atom.element === "H" ? 3.3 : 4.3} fontSize={atom.element === "H" ? 10 : 12}
            fontWeight="700" fontFamily="system-ui, sans-serif" fill={atom.element === "H" ? "#1b2d35" : "#fff"}>{atom.element}</text>
        </g>)}
      </g>;
    })}
  </svg>;
}

function Inventory({ stage }: { stage: Stage }) {
  const { speciesCount: n, mass } = vialSnapshot(stage);
  return <p><strong>Toplam {mass} u</strong> · H₂O₂ için {n.peroxide * 34} u, H₂O için {n.water * 18} u,
    {" "}O₂ için {n.oxygen * 32} u.</p>;
}

export default function SealedVialFigure({ reference = false }: { reference?: boolean }) {
  const [stage, setStage] = useState<Stage>(0);
  const [target, setTarget] = useState<CountTarget>("molecule");
  const [count, setCount] = useState(0);
  if (reference) return <figure className="sealed-vial">
    <figcaption>Çözümlü sayım · Kaptaki maddelerin tamamı</figcaption>
    <div className="sealed-vial-pair">{stages.map(s => {
      const { counts } = vialSnapshot(s);
      return <div key={s}><strong>{vialStages[s]}</strong>
        <Cell stage={s} marked={new Set(vialItems(s, "O"))} />
        <p>{counts.molecule} molekül · {counts.H} H atomu ve {counts.O} O atomu. Halkalar oksijen atomlarını gösterir.</p>
        <Inventory stage={s} />
      </div>;
    })}</div>
    <p>İki H₂O₂ ayrıştığında beş molekül vardır. O₂ kapta kaldığı için onun 32 u kütlesi de toplama girer.</p>
  </figure>;
  const items = vialItems(stage, target);
  return <figure className="sealed-vial">
    <figcaption>Kapalı kapta tanecik sayımı</figcaption>
    <fieldset><legend>Tepkime durumu</legend>{stages.map(s =>
      <button type="button" key={s} aria-pressed={stage === s} onClick={() => {
        if (s !== stage) { setStage(s); setCount(0); }
      }}>{vialStages[s]}</button>,
    )}</fieldset>
    <Cell stage={stage} marked={new Set(items.slice(0, count))} />
    <fieldset><legend>Neyi sayıyorsun?</legend>{targets.map(t =>
      <button type="button" key={t} aria-pressed={target === t} onClick={() => {
        if (t !== target) { setTarget(t); setCount(0); }
      }}>{targetNames[t]}</button>,
    )}</fieldset>
    <div className="sealed-vial-counter">
      <button type="button" disabled={count >= items.length} onClick={() => setCount(c => Math.min(c + 1, items.length))}>Sıradakini işaretle</button>
      <button type="button" disabled={count === 0} onClick={() => setCount(c => Math.max(0, c - 1))}>Son işareti kaldır</button>
    </div>
    <div role="status" aria-atomic="true">
      <p><strong>İşaretlenen {target === "molecule" ? "molekül" : targetNames[target]} sayısı {count}.</strong>
        {" "}{count === items.length && "Sayım tamamlandı."}</p>
      <Inventory stage={stage} />
    </div>
    <p>H için 1 u, O için 16 u alınmıştır. Gösterge, kaptaki çizili moleküllerin yaklaşık toplam kütlesini verir. Kap ağırlığı hesaba katılmaz.</p>
  </figure>;
}
