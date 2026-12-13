import { useState } from "react";
import { checkReading, groupChoices, copula, openingFrames, verbal, type Reading, type Workshop } from "./curtainGrammar";
import "./curtainGrammar.css";

function Stage({ gap, focus }: { gap: number; focus?: number | null }) {
  const edge = 136 - gap;
  const target = focus == null ? undefined : [83, 139, 214][focus];
  const label = focus === null ? "Oyuncu ipi çekip perdeyi açıyor ve gülümsüyor. Yanında bir saat var."
    : focus === undefined ? "Perde açıklığı, çizimde yüzde " + gap + "."
    : "Işık " + ["ip çekme hareketini", "oyuncuyu", "gülümseme anını"][focus] + " gösteriyor.";
  return <svg className="curtain-stage" viewBox="0 0 276 156" role="img" aria-label={label}
    stroke="#29364c" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" fill="none">
    <rect x="5" y="6" width="266" height="144" rx="7" fill="#674041" />
    <rect x="14" y="19" width="248" height="116" fill="#344560" />
    <circle cx="197" cy="43" r="17" fill="#fee4a4" />
    <path d="M20 112L58 48L111 93L143 55L228 115Z" fill="#708aa6" />
    <path d="M19 126L112 86L161 109L208 76L254 123V135H19Z" fill="#537977" />
    <path d="M20 118H256L267 139H8Z" fill="#c28b61" />
    {[38, 78, 118, 158, 198, 238].map(x => <path key={x} d={"M" + x + " 118l" + (x - 138)/7 + " 20"} stroke="#895535" />)}
    {[false, true].map(right => <g key={String(right)} transform={right ? "translate(276 0) scale(-1 1)" : undefined}>
      <rect x="12" y="14" width="10" height="119" fill="#d19b54" />
      <g className="curtain-folds" data-side={right ? "right" : "left"}
        style={{transform: "translate(18px, 0) scaleX(" + (edge - 16)/122 + ")"}}>
        <path d="M0 21H122V126Q109 133 98 126Q86 133 74 126Q62 133 50 126Q38 133 26 126Q13 133 0 126Z"
          fill="#b24750" />
        {[0, 24, 48, 72, 96].map(x => <g key={x} transform={"translate(" + x + " 21)"}>
          <path d="M3 0H10L5 105L1 104Z" fill="#86354b" stroke="none" />
          <path d="M19 12L21 97" stroke="#e58272" strokeWidth="4" />
          <path d="M1 98Q12 104 25 98" stroke="#ffd390" strokeWidth="3" />
        </g>)}
      </g>
    </g>)}
    <rect x="9" y="9" width="258" height="15" fill="#af5850" rx="4" />
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={17 + 22*i} cy="16" r="3.5" fill="#ffdf91" />)}
    {focus !== undefined && <>
      <path d="M83 25V118" stroke="#ffe495" strokeWidth="4" />
      <circle cx="83" cy="105" r="5" fill="#c67b54" />
      <path d="M122 91L90 78L90 60M155 91L169 103" stroke="#29364c" strokeWidth="12" />
      <path d="M122 91L90 78L90 60M155 91L169 103" stroke="#80bbbf" strokeWidth="8" />
      <path d="M81 61Q75 60 79 54L87 53Q95 45 96 55L94 65H86Z" fill="#ffcda1" />
      <path d="M128 117L124 131H116M149 117L155 131H163" strokeWidth="7" />
      <path d="M115 117Q112 83 139 83Q166 83 162 117Z" fill="#99cfca" />
      <circle cx="139" cy="65" r="22" fill="#ffd6ab" />
      <path d="M116 65Q105 41 128 39Q152 26 164 50L160 63Q153 57 149 48Q140 57 119 55Z" fill="#754631" />
      <path d="M127 64q4 -5 8 0M143 64q4 -5 8 0M131 73Q139 82 147 73" strokeWidth="2.5" />
      <circle cx="214" cy="74" r="21" fill="#fff3d6" />
      <path d="M214 57V61M231 74H227M214 91V87M197 74H201M214 64V74L223 79" />
      <path d="M187 75L170 75L176 69M170 75L176 81" stroke="#fce7b1" strokeWidth="3" />
      {target !== undefined && <g fill="none">
        <circle className="curtain-outline" cx={target} cy={focus === 0 ? 63 : 72} r="32" stroke="#342448" strokeWidth="7" />
        <circle className="curtain-focus" data-target={focus} cx={target} cy={focus === 0 ? 63 : 72} r="32"
          stroke="#fff3a1" strokeWidth="4" />
      </g>}
    </>}
  </svg>;
}

function Frames({ row, reference }: { row: Reading; reference: boolean }) {
  const [frame, select] = useState(1);
  const openings = openingFrames[row.kind];
  return <>
    <Stage gap={openings[reference ? 3 : frame]} />
    <ol className="curtain-frames" aria-label="Dört karede temsili perde açıklığı">
      {openings.map((value, i) => <li key={i}>
        {reference ? <span>%{value}</span> : <button type="button" className="secondary" aria-pressed={frame === i}
          aria-label={(i + 1) + ". kare, açıklık yüzde " + value} onClick={() => select(i)}>{i + 1}. kare<br />%{value}</button>}
      </li>)}
    </ol>
    <p className="small">Yüzdeler çizimde perdenin ne kadar açık olduğunu gösterir. Cümle kesin bir ölçü vermez.</p>
  </>;
}

function ReadingTask({ workshop, row }: { workshop: Workshop; row: Reading }) {
  const [word, chooseWord] = useState("");
  const [group, chooseGroup] = useState("");
  const [kind, chooseKind] = useState<number>();
  const [checked, check] = useState(false);
  const result = checked && kind !== undefined ? checkReading(row, word, kind, group) : undefined;
  const ready = word && (!row.verbalGroup || group) && kind !== undefined;
  const transfer = row === workshop.transfer;
  const candidates = groupChoices(row);
  return <>
    <p className="curtain-line">{row.words.join(" ")}.</p>
    {!transfer && (row.verbalGroup ? <>
      <Stage gap={100} focus={kind ?? null} />
      <p>{kind === undefined ? "Görevi seçtiğinde ışık tahminini gösterecek." :
        "Seçtiğin odak, " + ["ipi çekme işi", "oyuncu", "gülümsemenin zamanı"][kind] + "."}</p>
    </> : <Frames row={row} reference={false} />)}
    <fieldset><legend>Yüklem hangisi?</legend>
      {row.words.map(w => <button type="button" className="secondary" key={w} aria-pressed={word === w}
        onClick={() => { chooseWord(w); check(false); }}>{w}</button>)}
    </fieldset>
    {row.verbalGroup && <fieldset><legend>Fiilimsiyi bağlı sözlerle birlikte seç</legend>
      {candidates.map(g => <button type="button" className="secondary" key={g} aria-pressed={group === g}
        onClick={() => { chooseGroup(g); check(false); }}>{g}</button>)}
    </fieldset>}
    <fieldset><legend>{row.verbalGroup ? "Bu yapı ne yapıyor?" : "Yüklemde son ekten önce ne var?"}</legend>
      {workshop.choices.map((text, i) => <button type="button" className="secondary" key={text} aria-pressed={kind === i}
        onClick={() => { chooseKind(i); check(false); }}>{text}</button>)}
    </fieldset>
    <button type="button" disabled={!ready} onClick={() => check(true)}>Bağı kontrol et</button>
    <div role="status">{result && <p>{result.correct && <><strong>{row.analysis}</strong><br /></>}{result.feedback}</p>}</div>
  </>;
}

function CurtainGrammar({ workshop, reference }: { workshop: Workshop; reference: boolean }) {
  const [index, choose] = useState(0);
  const rows = [...workshop.scenes, workshop.transfer];
  const row = rows[index];
  return <figure className="curtain-grammar">
    <figcaption>{workshop === verbal ? "Sahnedeki işi, kişiyi ve zamanı ayır" : "Sahne günlüğünden dört kare"}</figcaption>
    {reference ? rows.map(r => <div key={r.tab} className="curtain-worked">
      <p className="curtain-line">{r.words.join(" ")}.</p>
      {r !== workshop.transfer && (r.verbalGroup ? <Stage gap={100} focus={r.kind} /> : <Frames row={r} reference />)}
      <p>Yüklem <strong>{r.predicate}</strong></p>
      <p><b>{r.analysis}</b> · {workshop.choices[r.kind]}</p>
      <p>{r.why}</p>
    </div>) : <>
      <p>{workshop.task}</p>
      <fieldset><legend>Bir cümle seç</legend>
        {rows.map((r, i) => <button key={r.tab} type="button" className="secondary" aria-pressed={index === i}
          onClick={() => choose(i)}>{r === workshop.transfer ? "Bahçede dene" : r.tab}</button>)}
      </fieldset>
      <ReadingTask key={index} workshop={workshop} row={row} />
    </>}
  </figure>;
}
export function CurtainCopulaFigure({ reference = false }: { reference?: boolean }) {
  return <CurtainGrammar workshop={copula} reference={reference} />;
}
export function CurtainVerbalFigure({ reference = false }: { reference?: boolean }) {
  return <CurtainGrammar workshop={verbal} reference={reference} />;
}
