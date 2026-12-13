import { useRef, useState } from "react";
import { grainKey, grainNames, grains, grainSort, sortTools, toolName, type Grain, type SortTrial } from "./grainSort";
import "./grainSort.css";

function Tray({ kinds, x, y, bin }: { kinds: Grain[]; x: number; y: number; bin: string }) {
  return <g data-bin={bin} transform={"translate(" + x + " " + y + ")"}>
    <path d="M-74 -11 l5 26 h138 l5 -26" stroke="#445870" strokeWidth="2" fill="#dae6ee" />
    {kinds.map((k, i) => {
      const r = grains[k].diameter * 1.5;
      const color = k === "demir" ? "#405873" : k === "ahşap" ? "#d78b35" : "#8adccc";
      return <g key={k} data-kind={k} transform={"translate(" + (i - (kinds.length - 1) / 2) * 43 + " " + (13 - r) + ")"}>
        {[-1, 1].map(side => <g key={side} transform={"translate(" + side * (r + 1) + " 0)"}>
          <circle r={r} fill={color} stroke="#23374a" strokeWidth="1.25" />
          {k === "ahşap" ? <path d="M-3 1 Q0 -2 3 -1" stroke="#663514" strokeWidth="1.5" fill="none" />
            : <circle cx={-r / 3} cy={-r / 3} r={r / 4} fill="white" />}
        </g>)}
      </g>;
    })}
  </g>;
}

function Station({ trial }: { trial: SortTrial }) {
  const { input, result, saved } = grainSort(trial);
  const { tool } = trial;
  const report = result ? result.left + " " + grainNames(result.held) + ". " + result.right + " " + grainNames(result.free) + "." : "";
  return <div className="grain-station">
    {saved.length > 0 && <p>Ayırdığın grup · {grainNames(saved)}</p>}
    <strong>{saved.length ? "2" : "1"}. aşama · {tool ? toolName(tool) : "Araç seç"}</strong>
    <p>Giriş · {grainNames(input)}</p>
    <svg viewBox={tool ? "0 0 330 169" : "0 0 330 50"} role="img" aria-label={"Girişte " + grainNames(input) + ". " + report}>
      <Tray x={165} y={23} kinds={input} bin="input" />
      {tool && result && <>
        <path d="M165 43 v14 M161 52 l4 5 4 -5 M149 98 L82 123 M85 116 l-3 7 8 1 M181 98 l67 25 M240 124 l8 -1 -3 -7" stroke="#344c60" strokeWidth="2.5" fill="none" />
        {tool === "Mıknatıs" ? <g fill="none" strokeWidth="9">
          <path d="M152 88 V78 a13 13 0 0 1 26 0 V88" stroke="#b83733" />
          <path d="M152 87 v7 M178 87 v7" stroke="#50627c" />
        </g> : <g data-gap={tool}>
          {[-2, -1, 0, 1, 2].map(index => <rect key={index} x={161 + index * (tool * 3 + 8)} y={70}
            width="8" height="13" rx="2" fill="#405873" />)}
        </g>}
        <Tray x={82} y={143} kinds={result.held} bin="held" />
        <Tray x={248} y={143} kinds={result.free} bin="free" />
      </>}
    </svg>
    {result && <div className="grain-outputs">
      <div><strong>{result.left}</strong><br />{grainNames(result.held)}</div>
      <div><strong>{result.right}</strong><br />{grainNames(result.free)}</div>
    </div>}
    <p role="status">{result
      ? result.why + (result.complete ? " Altı bilyeyi üç ayrı gruba ayırdın." : result.separated ? " Sağdaki grupla devam et." : " Başka bir araç dene.")
      : "Hangi araç bu grubu ikiye ayırır?"}</p>
  </div>;
}

export default function GrainSortFigure({ reference = false }: { reference?: boolean }) {
  const [trial, set] = useState<SortTrial>({});
  const firstButton = useRef<HTMLButtonElement>(null);
  const advance = () => {
    if (trial.tool === 5 || trial.tool === "Mıknatıs") {
      set({ first: trial.tool });
      firstButton.current?.focus();
    }
  };
  return <figure className="grain-sort" data-mode={reference ? "paper" : "explore"}>
    <figcaption>Altı bilye, üç malzeme</figcaption>
    <p>Tür ve çap · {grainKey}.</p>
    {reference ? <div className="grain-paper">
      <Station trial={{ tool: 5 }} />
      <Station trial={{ first: 5, tool: "Mıknatıs" }} />
    </div> : <>
      <div className="grain-tools" role="group" aria-label="Ayırma aracı">
        {sortTools.map(tool => <button key={tool} type="button" className="secondary"
          ref={tool === sortTools[0] ? firstButton : undefined} aria-pressed={tool === trial.tool}
          onClick={() => set({ ...trial, tool })}>{toolName(tool)}</button>)}
      </div>
      <Station trial={trial} />
      <div className="grain-tools">
        {!trial.first && <button type="button" className="secondary" disabled={!grainSort(trial).result?.separated}
          onClick={advance}>İkinci aşamaya geç</button>}
        <button type="button" className="secondary" onClick={() => set({})}>Başa dön</button>
      </div>
    </>}
  </figure>;
}
