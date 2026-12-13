import { useState } from "react";
import { puppetRow, puppetRows, type RowKind } from "./puppetRow";
import "./puppetRow.css";

const center = (i: number, n: number) => 180 + (i - (n - 1) / 2) * 84;

function Owl({ letter, x, y }: { letter: string; x: number; y: number }) {
  return <g transform={"translate(" + x + " " + y + ")"}>
    <path d="M-29 -36L-14 -29Q0 -34 14 -29L29 -36L27 -15C37 12 25 36 0 36C-25 36 -37 12 -27 -15Z"
      stroke="#18253b" strokeWidth="2" fill={["#2f8f9d", "#dc8046", "#8877bc", "#618853"]["ABCD".indexOf(letter)]} />
    <ellipse cy="17" rx="20" ry="17" fill="#fff2cd" />
    {[-12, 12].map(cx => <g key={cx}>
      <circle cx={cx} cy="-11" r="12" fill="white" stroke="#27334a" strokeWidth="1.7" />
      <circle cx={cx} cy="-11" r="6" fill="#17273e" />
      <circle cx={cx - 2} cy="-13" r="2" fill="white" />
    </g>)}
    <path d="M-6 -4L0 4L6 -4Z" fill="#ffbd46" stroke="#6f4522" />
    <text y="25" fill="#15243a" fontSize="24" fontWeight="700">{letter}</text>
  </g>;
}

function Stage({ kind, prefix }: { kind: RowKind; prefix: string }) {
  const { seats } = puppetRows[kind];
  const { remaining, options, free, total, formula } = puppetRow(kind, prefix);
  const occupied = Array.from({ length: seats }, (_, i) => prefix[i] || "boş");
  const branch = options.map(o => o.count).join(" + ");
  return <>
    <svg role="img" viewBox="0 0 360 232" textAnchor="middle"
      aria-label={"Bekleyen kuklalar " + (remaining.split("").join(", ") || "yok") + ". Soldan sağa koltuklar " + occupied.join(", ") + "."}>
      <rect x="3" y="2" width="354" height="89" rx="13" fill="#273546" />
      <rect x="14" y="79" width="332" height="7" rx="3" fill="#eba467" />
      {[...remaining].map((letter, i) => <Owl key={i} x={center(i, remaining.length)} y={43} letter={letter} />)}
      {occupied.map((letter, i) => <g key={i} transform={"translate(" + center(i, seats) + " 0)"} data-seat={i + 1}>
        <rect x="-34" y="108" width="68" height="75" rx="15" fill="#a94e43" stroke="#5b2d35" strokeWidth="2" />
        <rect x="-28" y="114" width="56" height="61" rx="10" fill="#ce6b56" />
        {prefix[i] && <Owl letter={letter} x={0} y={140} />}
        <rect x="-36" y="172" width="72" height="14" rx="6" fill="#9b453d" stroke="#612d37" strokeWidth="2" />
        {i === prefix.length && <rect x="-39" y="101" width="78" height="91" rx="15" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="6 4" />}
        <text y="215" fontSize="21" fontWeight="700" fill="currentColor">{i + 1}</text>
      </g>)}
    </svg>
    <div aria-live="polite">
      <p><strong>{prefix || "Henüz boş"}</strong> · {free ? "Uygun sıra sayısı" : "Tamamlanan sıra"} · {formula} = {total}</p>
      {options.length > 1 && <p>Sonraki harfe göre ayırırsan {branch} = {total} sıra elde edersin.</p>}
      {!free && <p>{kind === "pair"
        ? "Ters sıra " + prefix[1] + prefix[0] + ". Aynı iki kukla farklı koltuklarda. İkisi de ayrı sonuçtur."
        : "Boş yer kalmadı. Bu sırayı olduğu gibi bırakmak tek seçenektir."}</p>}
    </div>
  </>;
}

function Theatre({ kind, reference }: { kind: RowKind; reference?: boolean }) {
  const [prefix, set] = useState("");
  const [compare, show] = useState(false);
  const spec = puppetRows[kind];
  const { options, total, free } = puppetRow(kind, prefix);
  return <figure className="puppet-row" data-mode={reference ? "paper" : "explore"}>
    <figcaption>{spec.rule}</figcaption>
    {reference ? <div className="puppet-pair">
      {spec.paper.map(row => <div key={row}><Stage kind={kind} prefix={row} /></div>)}
    </div> : <>
      <Stage kind={kind} prefix={prefix} />
      {free > 0 && <>
        <p>{prefix.length + 1}. koltuğa bir kukla seç. Her harfin altında o seçimle kaç farklı sıra yapılabileceğini gör.</p>
        <div className="puppet-choices">
          {options.map(({ letter, count }) => <button key={letter} type="button" className="secondary" aria-label={letter + " · " + count + " sıra"}
            onClick={() => set(prefix + letter)}>
            <strong>{letter}</strong>
            <span>{count} sıra</span>
            <span className="puppet-track" aria-hidden="true"><i style={{ width: (count / total * 100) + "%" }} /></span>
          </button>)}
        </div>
      </>}
      <button type="button" className="secondary" aria-pressed={compare} onClick={() => show(!compare)}>
        Başlangıçla karşılaştır
      </button>
      {compare && <div className="puppet-baseline">
        <p>İlk seçimden önce <strong>{puppetRow(kind, "").total}</strong> farklı sıra vardı.
          Bu seçimlerle <strong>{total}</strong> sıra mümkün.</p>
        {prefix && <Stage kind={kind} prefix="" />}
      </div>}
      <div className="puppet-controls">
        <button type="button" className="secondary" disabled={!prefix} onClick={() => set(prefix.slice(0, -1))}>Son seçimi geri al</button>
        <button type="button" className="secondary" disabled={!prefix} onClick={() => { set(""); show(false); }}>Başa dön</button>
      </div>
    </>}
  </figure>;
}

type Props = { reference?: boolean };
export const FirstRowFigure = (props: Props) => <Theatre kind="first" {...props} />;
export const GuestRowFigure = (props: Props) => <Theatre kind="guest" {...props} />;
export const PairRowFigure = (props: Props) => <Theatre kind="pair" {...props} />;
export const TwinRowFigure = (props: Props) => <Theatre kind="twin" {...props} />;
