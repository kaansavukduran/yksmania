import { useId, useState } from "react";
import { answers, cleanAirQuestion, sampleWindow, vessels, views, type Vessel, type View } from "./sampleWindow";
import "./sampleWindow.css";

const ink = "#263c55";
const blue = "#20789c";
const crystal = "#dc9250";
const positions = [0, 1, 2] as const;
const grains = [[22, 160], [50, 155], [78, 162], [104, 154], [65, 143]];
const drops = [[209, 78, 14], [244, 53, 18], [298, 74, 20], [256, 107, 16], [213, 138, 21], [295, 139, 17], [256, 162, 12]];

function Crystals() {
  return <g stroke={ink} strokeWidth="1.5">
    {grains.map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}>
      <polygon points="0,0 7,-12 20,-11 24,2 15,11 3,10" fill={crystal} />
      <path d="M1 0L15 2L20 -11L7 -12Z" fill="#ffdb94" />
      <path d="M15 2L15 11" fill="none" />
    </g>)}
  </g>;
}

function Lens({ vessel, view }: { vessel: Vessel; view: View }) {
  const { evidence, scene, target } = sampleWindow(vessel, view);
  const clip = useId();
  const top = view === 2 ? 132 : 69;
  const field = vessel === 1 ? "#fff6db" : "#cee9f1";
  const molecules = scene === "solution" || scene === "lattice";
  return <svg viewBox="0 0 365 213" role="img" aria-label={`İncelenen alan: ${target}. ${evidence}`}>
    <defs><clipPath id={clip}><circle cx="258" cy="106" r="83" /></clipPath></defs>
    <rect x="1" y="1" width="363" height="211" fill="#f5f1e8" rx="14" />
    <rect x="18" y="61" width="116" height="117" rx="7" fill={field} />
    <path d="M18 61Q76 67 134 61" fill="none" stroke={blue} strokeWidth="2" />
    <path d="M12 34H18V169Q18 178 27 178H125Q134 178 134 169V34H140" fill="none" stroke={ink} strokeWidth="4" strokeLinejoin="round" />
    {vessel === 0 && <Crystals />}
    <rect data-view={view} x="24" y={top} width="104" height={view ? 40 : 103} rx="4"
      stroke="#9b3925" strokeDasharray="6 4" strokeWidth="3" fill="none" />
    <line x1="128" x2="196" y1={top} y2="49" stroke={ink} strokeWidth="2" />
    <line x1="128" x2="196" y1={top + (view ? 40 : 103)} y2="162" stroke={ink} strokeWidth="2" />
    <g key={scene} data-detail={scene} clipPath={`url(#${clip})`}>
      <rect x="173" y="21" width="170" height="170" fill={field} />
      {scene === "crystals" && <g transform="translate(144 -87) scale(1.5)"><Crystals /></g>}
      {scene === "drops" && <>
        {drops.map(([x, y, r]) => <g key={y} data-drop="">
          <circle cx={x} cy={y} r={r} fill="#e7aa4e" stroke={ink} strokeWidth="2.5" />
          <circle cx={x - 4} cy={y - 4} r={r * .25} fill="#fff1bd" />
        </g>)}
        {[[202, 108], [241, 81], [271, 136], [310, 112], [229, 159]].map(([x, y]) => <g key={y} fill="#85598f">
          <circle cx={x} cy={y} r="4" /><circle cx={x + 6} cy={y - 4} r="4" /><circle cx={x + 7} cy={y + 3} r="4" />
        </g>)}
      </>}
      {molecules && Array.from({ length: scene === "lattice" ? 40 : 64 }, (_, i) => {
        const x = 182 + (i % 8) * 22 + 3 * Math.sin(i);
        const y = 30 + Math.floor(i / 8) * 22 + 3 * Math.cos(i);
        return i % 5 === 1 ? <rect key={i} x={x - 6} y={y - 6} width="12" height="12" rx="2" fill={crystal} stroke={ink} strokeWidth="1.5" />
          : <circle key={i} cx={x} cy={y} r="4" fill={blue} />;
      })}
      {scene === "lattice" && Array.from({ length: 40 }, (_, i) =>
        <rect key={i} x={184 + i % 10 * 16} y={132 + Math.floor(i / 10) * 16} width="14" height="14" rx="2"
          fill={crystal} stroke={ink} strokeWidth="1.5" />)}
    </g>
    <circle cx="258" cy="106" r="84" fill="none" stroke={ink} strokeWidth="5" />
  </svg>;
}

function Choice({ labels, why, correct, prompt }: { labels: readonly string[]; why: string | readonly string[]; correct: string; prompt: string }) {
  const [answer, pick] = useState<number>();
  const [checked, check] = useState(false);
  return <div className="sample-choice">
    <fieldset>
      <legend>{prompt}</legend>
      {labels.map((label, i) => <button key={label} type="button" className="secondary" aria-pressed={answer === i}
        onClick={() => { pick(i); check(false); }}>{label}</button>)}
    </fieldset>
    <button type="button" disabled={answer === undefined || checked} onClick={() => check(true)}>Kararı kontrol et</button>
    <p role="status">{checked && answer !== undefined && <>
      <strong>{labels[answer] === correct ? "Doğru." : "Yeniden düşün."}</strong> {typeof why === "string" ? why : why[answer]}
    </>}</p>
  </div>;
}

function Sheet() {
  return <figure className="sample-window" data-mode="sheet">
    <figcaption>Şekerli suyun dibinde kristal kalırsa</figcaption>
    <div className="sample-pair">
      {([1, 2] as const).map(view => {
        const sample = sampleWindow(0, view);
        return <div key={view}>
          <strong>{views[view]} · {sample.answer}</strong>
          <Lens vessel={0} view={view} />
          <p>{sample.evidence}</p>
          <p>{sample.why}</p>
        </div>;
      })}
    </div>
    <p>Noktalar suyu, kareler şekeri gösterir. Aynı kapta nereden örnek aldığın sonucu değiştirdi.</p>
  </figure>;
}

export default function SampleWindowFigure({ reference = false }: { reference?: boolean }) {
  const [vessel, set] = useState<Vessel>(0);
  const [view, see] = useState<View>(1);
  if (reference) return <Sheet />;
  const sample = sampleWindow(vessel, view);
  return <figure className="sample-window" data-mode="lesson">
    <figcaption>Aynı kabı önce üstten, sonra dipten incele.</figcaption>
    <fieldset>
      <legend>Karışımı seç</legend>
      {positions.map(i => <button type="button" key={i} className="secondary" aria-pressed={i === vessel} onClick={() => set(i)}>{vessels[i]}</button>)}
    </fieldset>
    <fieldset>
      <legend>Gözlemi seç</legend>
      {positions.map(i => <button type="button" key={i} className="secondary" aria-pressed={i === view} onClick={() => see(i)}>{views[i]}</button>)}
    </fieldset>
    <div className="sample-pair">
      <div>
        <Lens vessel={vessel} view={view} />
        <p>{!view ? "Çıplak gözle görülen dağılım." : vessel === 1
          ? "Sarı daireler yağ damlacıkları, mor kümeler proteinler. Sulu ortam arka planda."
          : "Mavi noktalar su, turuncu kareler şeker molekülleri."}</p>
      </div>
      <div>
        <p aria-live="polite">{sample.evidence}</p>
        <Choice key={vessel + "-" + view} labels={answers} why={sample.why} correct={sample.answer}
          prompt={`Bu görüntüye göre ${sample.target} için kararın ne?`} />
      </div>
    </div>
    <p>Çizimler birer model. Sütteki damlacıklar ve şekerli sudaki moleküller farklı ölçeklerde gösterilir.</p>
    <div className="sample-air">
      <Choice labels={cleanAirQuestion.options.map(o => o.text)} why={cleanAirQuestion.options.map(o => o.why)} correct={cleanAirQuestion.options[cleanAirQuestion.correct].text} prompt={cleanAirQuestion.prompt} />
    </div>
  </figure>;
}
