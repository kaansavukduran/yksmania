import { useState } from "react";
import { initialEquation, panFrame, weighings, type PanMove, type PanTarget } from "./panBalance";
import "./panBalance.css";

type Frame = ReturnType<typeof panFrame>;
type Move = PanMove | "divide";

function Pan({ x, y, boxes, grams }: { x: number; y: number; boxes: number; grams: number }) {
  const stack = grams > 0 ? 30 : 0;
  const start = -(boxes * 22 + stack) / 2;
  return <g className="pan-hanger" style={{ transform: "translate(" + x + "px," + y + "px)" }}>
    <path d="M-63 106L0 0L63 106" fill="none" stroke="currentColor" strokeWidth="2.3" />
    <circle cx="0" cy="0" r="5" fill="#f5c172" />
    <path d="M-66 107H66L48 121H-48Z" fill="#c38b59" />
    <path d="M-67 104H67V110H-67Z" fill="#ffd689" />
    {Array.from({ length: boxes }, (_, i) =>
      <g key={i} data-box="" transform={"translate(" + (start + 22 * i) + " 76)"}>
        <rect width="21" height="28" rx="3" fill="#8bd9d6" />
        <path d="M0 6H21M5 0V6M16 0V6" fill="none" />
        <text x="10.5" y="23" fill="#183146" textAnchor="middle" stroke="none" fontWeight="700" fontSize="18">x</text>
      </g>)}
    {Array.from({ length: Math.ceil(grams) }, (_, i) => {
      const value = Math.min(1, grams - i);
      return <g key={i} data-gram={value} transform={"translate(" + (start + boxes * 22 + 15) + " " + (98 - i * 6) + ")"}>
        <rect x={-13 * value} width={26 * value} height="6" rx="1.6" fill="#ffc868" />
        <path d="M-3 2H3" stroke="#fff5c8" />
      </g>;
    })}
  </g>;
}

function Balance({ frame }: { frame: Frame }) {
  const { sign, leftBoxes, rightBoxes, leftGrams, rightGrams, expression, direction } = frame;
  const drop = 17 * sign;
  const reach = Math.sqrt(106 ** 2 - drop ** 2);
  const lift = Math.asin(drop / 106);
  return <>
    <svg role="img" aria-label={direction + ". " + expression} viewBox="0 0 360 205"
      stroke="#203249" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <path d="M149 188Q170 184 173 147V39H187V147Q190 184 211 188Z" fill="#acc7ce" />
      <rect x="139" y="186" width="82" height="8" rx="3" fill="#60819a" />
      <path d="M139 22Q180 -3 221 22L203 43H157Z" fill="#fff0cb" />
      <path d="M180 11V17M169 12L170 17M191 12L190 17" fill="none" />
      <g className="pan-beam" style={{ transform: "rotate(" + -lift + "rad)" }}>
        <path d="M74 43L180 35L286 43V51L180 53L74 51Z" fill="#d99559" />
        <path d="M175 46L180 14L185 46Z" fill="#b64f32" />
      </g>
      <circle cx="180" cy="47" r="10" fill="#ffdb8a" />
      <circle cx="180" cy="47" r="3" fill="#21344a" />
      <Pan x={180 - reach} y={47 + drop} boxes={leftBoxes} grams={leftGrams} />
      <Pan x={180 + reach} y={47 - drop} boxes={rightBoxes} grams={rightGrams} />
    </svg>
    <p className="pan-equation"><strong>{expression}</strong></p>
    <div aria-live="polite">
      <p><strong>{direction}.</strong> {frame.note}</p>
      {frame.check && <p>{frame.check}</p>}
    </div>
  </>;
}

const worked: Move[] = [{ item: "boxes", target: "both" }, { item: "grams", target: "both" }, "divide"];
const targets = [["both", "İki kefeden"], ["left", "Yalnız soldan"], ["right", "Yalnız sağdan"]] as const;

export default function PanBalanceFigure({ reference = false }: { reference?: boolean }) {
  const [index, setIndex] = useState(0);
  const [moves, setMoves] = useState<Move[]>([]);
  const [target, setTarget] = useState<PanTarget>("both");
  if (reference) return <figure className="pan-balance">
    <figcaption>Bir kutu kaç gram? Kesirli sonucu kontrol et.</figcaption>
    <p>Her kutu x gram, her tam ağırlık 1 gram. Yarım ağırlık 1/2 gramdır.</p>
    <div className="pan-steps">
      {[0, 1, 2, 3].map(i => <div key={i}>
        <Balance frame={panFrame(weighings[2], worked.slice(0, i))} />
      </div>)}
    </div>
  </figure>;
  const w = weighings[index];
  const frame = panFrame(w, moves);
  const { pending, canDivide, divided } = frame;
  const apply = (move: Move) => {
    setMoves([...moves, move]);
    setTarget("both");
  };
  const reset = (nextIndex: number) => {
    setIndex(nextIndex);
    setMoves([]);
    setTarget("both");
  };
  return <figure className="pan-balance">
    <figcaption>Bir kutu kaç gram?</figcaption>
    <fieldset>
      <legend>Başlangıç dengesi</legend>
      {weighings.map((item, i) => <button type="button" key={i} aria-pressed={i === index}
        className="secondary" onClick={() => reset(i)}>{initialEquation(item)}</button>)}
    </fieldset>
    <p>Her kutu x gram. Tam ağırlık 1 gram, yarım ağırlık 1/2 gramdır. Eğim ağır tarafı gösterir.</p>
    <Balance frame={frame} />
    {pending ? <button type="button" className="primary" onClick={() => apply(pending)}>
      {pending.target === "right" ? "Sağdan da " : "Soldan da "}{pending.item === "boxes" ? "bir kutu" : w.grams + " g"} al
    </button> : canDivide ? <button type="button" className="primary" onClick={() => apply("divide")}>
      İki tarafı da {frame.parts} eşit paya ayır
    </button> : !divided && <>
      <fieldset>
        <legend>Yükü nereden alacaksın?</legend>
        {targets.map(([side, label]) => <button type="button" key={side} className="secondary"
          aria-pressed={target === side} onClick={() => setTarget(side)}>{label}</button>)}
      </fieldset>
      <div className="pan-actions">
        {frame.rightBoxes > 0 && <button type="button" className="primary" onClick={() => apply({ item: "boxes", target })}>Bir kutu al</button>}
        {frame.leftGrams > 0 && <button type="button" className="primary" onClick={() => apply({ item: "grams", target })}>{w.grams} g al</button>}
      </div>
    </>}
    <div className="pan-actions">
      <button type="button" className="secondary" disabled={!moves.length}
        onClick={() => { setMoves(moves.slice(0, -1)); setTarget("both"); }}>Geri al</button>
      <button type="button" className="secondary" onClick={() => reset(index)}>Başa dön</button>
      {divided && <button type="button" className="primary" onClick={() => reset((index + 1) % weighings.length)}>Başka denge dene</button>}
    </div>
    <details>
      <summary>Sıfırla çarpsam da denge korunur mu?</summary>
      <p>İki kefeyi boşaltırsan ikisi de 0 g olur. Ama 0 = 0 her x için doğru. Kutunun kütlesine ilişkin bilgiyi kaybettin.
        Çözüm kümesini korumak için iki tarafı da sıfırdan farklı bir sayıyla çarpmalısın.</p>
    </details>
  </figure>;
}
