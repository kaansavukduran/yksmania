import { useState, type ReactNode } from "react";
import {
  bondWindows, buildingBlocks, specimens, windowFeedback, type BuildingBlock, type Lens, type Specimen,
} from "./bondWindow";
import "./bondWindow.css";

const blocks: readonly BuildingBlock[] = ["glucose", "glycerolAcids", "aminoAcids"];
const lenses: Record<Lens, string> = { units: "Yapı taşlarını izle", bonds: "Bağları izle" };
const ink = "#344a4a";

function SymbolAt({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return <text x={x} y={y + 4} textAnchor="middle" fontFamily="system-ui, sans-serif"
    fontSize="14" fontWeight="650" fill="#233c3c">{children}</text>;
}

function UnitOutline({ x, y, width, height }: { x: number; y: number; width: number; height: number }) {
  return <rect data-unit-outline="" x={x} y={y} width={width} height={height} rx="9" fill="#d9ebe3" stroke="#3b6c61" strokeDasharray="4 3" />;
}

function Bond({ x1, x2, y, focus, kind }: { x1: number; x2: number; y: number; focus: Lens; kind: string }) {
  return <line data-link={kind} x1={x1} x2={x2} y1={y} y2={y}
    stroke={focus === "bonds" ? "#994113" : ink} strokeWidth={focus === "bonds" ? 5 : 2.4} />;
}

function Sugar({ focus }: { focus: Lens }) {
  return <>
    {focus === "units" && [66, 174, 282].map(x => <UnitOutline key={x} x={x - 36} y={38} width={72} height={94} />)}
    <g stroke={ink} strokeWidth="2.4" strokeDasharray="4 3">
      <line x1="9" x2="38" y1="97" y2="97" /><line x1="310" x2="340" y1="97" y2="97" />
    </g>
    {[66, 174, 282].map(x => <g key={x}>
      <path d={`M${x + 21} 82l7 15 -14 24h-28l-14 -24 14 -24h17`} fill="none" stroke={ink} strokeWidth="2.4" />
      <line x1={x - 14} x2={x - 14} y1="73" y2="62" stroke={ink} strokeWidth="2" />
      <SymbolAt x={x - 9} y={50}>CH₂OH</SymbolAt><SymbolAt x={x + 12} y={74}>O</SymbolAt>
    </g>)}
    {[120, 228].map(x => <g key={x} data-bridge="glycosidic">
      <Bond x1={x - 26} x2={x - 8} y={97} focus={focus} kind="glycosidic" /><SymbolAt x={x} y={97}>O</SymbolAt>
      <Bond x1={x + 8} x2={x + 26} y={97} focus={focus} kind="glycosidic" />
    </g>)}
  </>;
}

function Fat({ focus }: { focus: Lens }) {
  const rows = [49, 98, 147];
  return <>
    {focus === "units" && <>
      <UnitOutline x={22} y={29} width={87} height={135} />
      {rows.map(y => <UnitOutline key={y} x={128} y={y - 38} width={189} height={46} />)}
    </>}
    <g stroke={ink} strokeWidth="2.2"><line x1="50" x2="50" y1="61" y2="87" /><line x1="50" x2="50" y1="110" y2="136" /></g>
    {rows.map((y, i) => <g key={y}>
      <SymbolAt x={50} y={y}>{i === 1 ? "CH" : "CH₂"}</SymbolAt><SymbolAt x={96} y={y}>O</SymbolAt>
      <line x1="66" x2="86" y1={y} y2={y} stroke={ink} strokeWidth="2.2" />
      <Bond x1={104} x2={137} y={y} focus={focus} kind="ester" />
      <SymbolAt x={146} y={y}>C</SymbolAt><SymbolAt x={146} y={y - 26}>O</SymbolAt>
      {[143, 149].map(x => <line key={x} x1={x} x2={x} y1={y - 18} y2={y - 9} stroke={ink} strokeWidth="1.8" />)}
      <polyline points={`155,${y} 174,${y - 9} 194,${y + 2} 214,${y - 9} 234,${y + 2} 254,${y - 9} 274,${y + 2} 294,${y - 9} 308,${y - 2}`}
        fill="none" stroke={ink} strokeWidth="2.4" />
    </g>)}
  </>;
}

function Peptide({ focus }: { focus: Lens }) {
  const positions = [29, 135, 241];
  return <>
    {focus === "units" && positions.map(x => <UnitOutline key={x} x={x - 14} y={29} width={90} height={103} />)}
    <g stroke={ink} strokeWidth="2.4" strokeDasharray="4 3">
      <line x1="5" x2="17" y1="82" y2="82" /><line x1="313" x2="340" y1="82" y2="82" />
    </g>
    {positions.map((x, i) => <g key={x}>
      <SymbolAt x={x} y={82}>NH</SymbolAt><SymbolAt x={x + 32} y={82}>CH</SymbolAt>
      <SymbolAt x={x + 63} y={82}>C</SymbolAt><SymbolAt x={x + 63} y={119}>O</SymbolAt>
      <SymbolAt x={x + 32} y={43}>{["R₁", "R₂", "R₃"][i]}</SymbolAt>
      <g stroke={ink} strokeWidth="2">
        <line x1={x + 11} x2={x + 20} y1="82" y2="82" /><line x1={x + 44} x2={x + 56} y1="82" y2="82" />
        <line x1={x + 32} x2={x + 32} y1="54" y2="71" />
        {[60, 66].map(d => <line key={d} x1={x + d} x2={x + d} y1="93" y2="108" />)}
      </g>
      {i < 2 && <Bond x1={x + 70} x2={positions[i + 1] - 12} y={82} focus={focus} kind="peptide" />}
    </g>)}
  </>;
}

function Drawing({ specimen, lens }: { specimen: Specimen; lens: Lens }) {
  const w = bondWindows[specimen];
  return <svg role="img" aria-label={`Kart ${w.letter}. ${w[lens]}`} viewBox="0 0 348 174">
    <rect x="1" y="1" width="346" height="172" rx="12" stroke="#7a8070" fill="#faf6e9" />
    {specimen === "amylose" ? <Sugar focus={lens} /> : specimen === "triglyceride" ? <Fat focus={lens} /> : <Peptide focus={lens} />}
  </svg>;
}

export default function BondWindowFigure({ reference = false }: { reference?: boolean }) {
  const [specimen, setSpecimen] = useState<Specimen>("amylose");
  const [lens, setLens] = useState<Lens>("units");
  const [block, setBlock] = useState<BuildingBlock | null>(null);
  if (reference) return <figure className="bond-window">
    <figcaption>Çözümlü yapı kartları</figcaption>
    {specimens.map(key => {
      const w = bondWindows[key];
      return <div key={key} className="bond-window-worked">
        <strong>Kart {w.letter} · {w.name}</strong><Drawing specimen={key} lens="bonds" />
        <p>{buildingBlocks[w.block]} · {w.bond}. {w.conclusion}</p>
      </div>;
    })}
  </figure>;
  const w = bondWindows[specimen];
  return <figure className="bond-window">
    <figcaption>Bağı ve yapı taşını eşleştir</figcaption>
    <fieldset><legend>Yapı kartı</legend>
      {specimens.map(key => <button type="button" className="secondary" key={key} aria-pressed={key === specimen} onClick={() => {
        if (key !== specimen) { setSpecimen(key); setBlock(null); }
      }}>Kart {bondWindows[key].letter}</button>)}
    </fieldset>
    <fieldset><legend>Çizimde neyi izliyorsun?</legend>
      {(["units", "bonds"] as const).map(key => <button type="button" className="secondary" key={key} aria-pressed={key === lens}
        onClick={() => setLens(key)}>{lenses[key]}</button>)}
    </fieldset>
    <Drawing specimen={specimen} lens={lens} />
    <p>{lens === "bonds" ? "Kalın çizgiler birimler arasındaki bağları gösterir." : "Kesik çerçeveler yapıya katılmış parçaları gösterir."} {w[lens]}</p>
    <fieldset><legend>Bu yapıyı hangi birimler kurar?</legend>
      {blocks.map(key => <button type="button" className="secondary" key={key} aria-pressed={key === block}
        onClick={() => setBlock(key)}>{buildingBlocks[key]}</button>)}
    </fieldset>
    <p role="status" aria-atomic="true">{block === null ? "Seçimini çizimdeki bağlantıya göre yap." : windowFeedback(specimen, block)}</p>
  </figure>;
}
