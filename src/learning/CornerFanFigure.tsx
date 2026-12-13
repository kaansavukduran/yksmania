import { useState } from "react";
import { cornerFan, fanShapes, panelQuestion, vertex } from "./cornerFan";
import "./cornerFan.css";

type Fan = ReturnType<typeof cornerFan>;
const ink = "#233452";
const colors = ["#76c6be", "#f5af75", "#9fb3e1", "#f4d575", "#9ac59c", "#de9a9f"];
const at = (t: number, radius = 112) => 180 + t * radius;

function Drawing({ model, edge }: { model: Fan; edge?: number }) {
  const { n, vertices, cuts, regions, summary } = model;
  const shape = (points: Fan["vertices"]) => points.map(p => at(p.x) + "," + at(p.y)).join(" ");
  return <svg viewBox="0 0 360 360" role="img" className="fan-drawing"
    aria-label={`Düzgün ${n} kenarlı çokgen. ${summary}. Bölgeler ${regions.map(r => r.label + " " + r.kind).join(", ")}.`}>
    <rect x="1" y="1" width="358" height="358" rx="18" fill="#f7f1e3" />
    {regions.map(({ points, label, triangle }, i) => {
      const cx = at(points.reduce((sum, p) => sum + p.x, 0) / points.length);
      const cy = at(points.reduce((sum, p) => sum + p.y, 0) / points.length);
      return <g key={label} data-region={label}>
        <polygon points={shape(points)} fill={triangle ? colors[i] : "#fffef9"} />
        {triangle && <circle data-triangle={label} cx={cx} cy={cy} r="5" fill={ink} />}
      </g>;
    })}
    <polygon points={shape(vertices)} stroke={ink} strokeWidth="4" strokeLinejoin="round" fill="none" />
    {cuts.map(i => <line key={i} data-cut={"A" + vertex(i)} x1={at(vertices[0].x)} y1={at(vertices[0].y)} x2={at(vertices[i].x)}
      y2={at(vertices[i].y)} stroke={ink} strokeWidth="3" />)}
    {edge !== undefined && <line data-edge={"A" + vertex(edge)} x1={at(vertices[0].x)} y1={at(vertices[0].y)} x2={at(vertices[edge].x)}
      y2={at(vertices[edge].y)} stroke="#b63718" strokeWidth="6" strokeDasharray="9 4" />}
    {vertices.map(({ x, y, label }, i) => <g key={label}>
      <circle cx={at(x)} cy={at(y)} r={i ? 5 : 9} fill={i ? ink : "#ffb02d"} stroke={ink} strokeWidth="2" />
      <text x={at(x, 146)} y={at(y, 146) + 7} textAnchor="middle" fontSize="21" fontWeight="700" fill={ink}>{label}</text>
    </g>)}
  </svg>;
}

function WorkedFan() {
  return <figure className="corner-fan" data-mode="sheet">
    <figcaption>Altıgende iki bölgeden dört üçgene</figcaption>
    <div className="fan-pair">
      {[[3], [2, 3, 4]].map(cuts => {
        const model = cornerFan(6, cuts);
        return <div key={cuts.length}>
          <strong>{cuts.length === 1 ? "Yalnız AD" : "AC, AD ve AE"}</strong>
          <Drawing model={model} />
          <p><strong>{model.summary}</strong></p><p>{model.result}</p>
        </div>;
      })}
    </div>
    <p>AD’nin iki yanındaki dörtgenleri AC ve AE ile böl. Noktalı bölgeler ABC, ACD, ADE ve AEF üçgenleridir. Üçgenlerin A’daki açıları yan yana gelip altıgenin o köşedeki iç açısını oluşturdu.</p>
  </figure>;
}

function Transfer() {
  const [choice, pick] = useState<number>();
  const [checked, check] = useState(false);
  return <div className="fan-transfer">
    <fieldset>
      <legend>{panelQuestion.prompt}</legend>
      {panelQuestion.options.map(({ text }, i) => <button key={text} type="button" className="secondary" aria-pressed={choice === i}
        onClick={() => { pick(i); check(false); }}>{text}</button>)}
    </fieldset>
    <button type="button" disabled={choice === undefined || checked} onClick={() => check(true)}>Açıyı kontrol et</button>
    <p role="status">{checked && choice !== undefined && <>
      <strong>{choice === panelQuestion.correct ? "Doğru." : "Bir daha dene."}</strong> {panelQuestion.options[choice].why}
    </>}</p>
  </div>;
}

export default function CornerFanFigure({ reference = false }: { reference?: boolean }) {
  const [n, select] = useState(6);
  const [cuts, setCuts] = useState<number[]>([]);
  const [edge, mark] = useState<number>();
  if (reference) return <WorkedFan />;
  const model = cornerFan(n, cuts);
  const reset = (next: number) => { select(next); setCuts([]); mark(undefined); };
  const toggle = (i: number) => {
    if (i === 1 || i === n - 1) { mark(i); return; }
    mark(undefined);
    setCuts(cuts.includes(i) ? cuts.filter(v => v !== i) : [...cuts, i]);
  };
  return <figure className="corner-fan" data-mode="lesson">
    <figcaption>A’dan çiz, oluşan üçgenleri say.</figcaption>
    <fieldset>
      <legend>Düzgün çokgeni seç</legend>
      {fanShapes.map(s => <button key={s.n} type="button" className="secondary" aria-pressed={s.n === n}
        onClick={() => { if (n !== s.n) reset(s.n); }}>{s.name}</button>)}
    </fieldset>
    <div className="fan-pair">
      <Drawing model={model} edge={edge} />
      <div>
        <fieldset>
          <legend>Çizmek veya silmek için bir parça seç</legend>
          {model.vertices.slice(1).map(({ label }, i) => <button key={label} type="button" className="secondary"
            aria-pressed={cuts.includes(i + 1)} onClick={() => toggle(i + 1)}>A{label}</button>)}
        </fieldset>
        <div aria-live="polite" aria-atomic="true" className="fan-result">
          {edge !== undefined && <p><strong>A{vertex(edge)} zaten bir kenar.</strong> A ile {vertex(edge)} komşu. Kesikli çizgi bu kenarı gösteriyor. Bölge sayısı değişmedi.</p>}
          <p><strong>{model.summary}</strong></p>
          <p>{model.result}</p>
        </div>
        <button type="button" className="secondary" disabled={!cuts.length && edge === undefined} onClick={() => reset(n)}>Çizgileri temizle</button>
      </div>
    </div>
    <p>Renkli her üçgenin içinde bir nokta var. Beyaz kalan bölgelerin kenarlarını say.</p>
    <Transfer />
  </figure>;
}
