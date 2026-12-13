import { useState } from "react";
import { headlineScope, passages, type Passage } from "./headlineFrame";
import "./headlineFrame.css";

function Still({ picture }: { picture: Passage["pictures"][number] }) {
  switch (picture) {
    case "jar":
      return <>
        <path d="M22 13H54V21Q62 23 62 32V59Q62 66 55 66H21Q14 66 14 59V32Q14 23 22 21Z" fill="#bfd2cd" />
        <path d="M21 29V55" stroke="white" strokeWidth="4" />
        {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={23 + i % 4 * 10} cy={59 - Math.floor(i / 4) * 8 - i % 2 * 2}
          rx="4" ry="2.7" fill="#ffe7ac" strokeWidth="1" />)}
        <rect x="18" y="7" width="40" height="10" rx="2" fill="#ad6748" />
        <path d="M24 7V17M31 7V17M38 7V17M45 7V17M52 7V17" strokeWidth="1" />
      </>;
    case "tomato":
      return <>
        <path d="M38 15Q66 7 67 37Q66 65 38 63Q8 64 9 37Q9 6 38 15Z" fill="#d77655" />
        <path d="M38 16L23 7L36 10L43 4L42 11L52 9Z" fill="#678b6f" />
        <path d="M38 27Q11 14 18 43Q22 57 32 55L38 44L44 55Q54 57 58 43Q65 14 38 27Z" fill="#f8c698" strokeWidth="1" />
        {[26, 50].map(x => <g key={x}>
          <path d={`M${x} 31l2 3m-4 4l2 3m0 4l2 3`} strokeWidth="3" />
        </g>)}
      </>;
    case "packets":
      return <>{[0, 1, 2].map(i => <g key={i} transform={`translate(${5 + 16*i} ${6 + i*6})`}>
        <rect width="34" height="47" rx="2" fill="#f4d9a7" />
        <path d="M0 1L17 12L34 1M0 38H34" fill="#e6b482" strokeWidth="1.5" />
        <path d="M17 33V24Q11 14 7 19Q8 25 17 24Q23 15 27 21Q25 26 17 24" fill="#82aa77" />
      </g>)}</>;
    case "recorder":
      return <>
        <rect x="18" y="5" width="40" height="62" rx="5" fill="#798da4" />
        <path d="M24 12H52M24 17H52M24 22H52" />
        <rect x="23" y="29" width="30" height="13" rx="2" fill="#b9e2db" />
        <path d="M26 36H30L33 32L36 39L39 33L43 36H50" fill="none" strokeWidth="1.5" />
        <circle cx="38" cy="54" r="7" fill="#e77755" />
      </>;
    case "map":
      return <>
        <path d="M6 16L26 8L49 16L70 8V56L49 64L26 56L6 64Z" fill="#aac5a4" />
        <path d="M26 8V56M49 16V64" strokeWidth="1" />
        <path d="M7 50L26 43L49 51L69 43M16 13V60M60 12V60" stroke="#fff2ce" strokeWidth="5" fill="none"/>
        <path d="M38 46Q23 30 28 22A12 12 0 0 1 49 24Q53 32 38 46Z" fill="#d97556" />
        <circle cx="38" cy="28" r="4" fill="white" />
      </>;
    case "earphones":
      return <>
        <path d="M11 44V35A27 27 0 1 1 65 35V44H59V35A21 21 0 1 0 17 35V44Z" fill="#70839b" />
        {[0, 1].map(i => <g key={i} transform={i ? "translate(76 0) scale(-1 1)" : undefined}>
          <rect x="6" y="37" width="14" height="22" rx="7" fill="#d97556" />
          <rect x="16" y="33" width="9" height="30" rx="4" fill="#70839b" />
        </g>)}
      </>;
  }
}

function Film({ passage, choice }: { passage: Passage; choice?: Passage["titles"][number] }) {
  const { first, last, extra, label } = headlineScope(choice);
  // Three 98-unit cells, with unused space at either end for unsupported additions.
  const left = 44 + 98 * (first - 1) - (extra ? 17 : 0);
  const right = 44 + 98 * last + (extra ? 17 : 0);
  return <svg viewBox="0 0 382 170" role="img"
    aria-label={(choice ? choice.text + ". " : "") + label} className="headline-film">
    <rect x="23" y="150" width="42" height="16" rx="5" fill="#323746" />
    <rect x="317" y="150" width="42" height="16" rx="5" fill="#323746" />
    <rect x="3" y="10" width="376" height="151" rx="11" fill="#4b576e" />
    <rect x="3" y="4" width="376" height="150" rx="11" fill="#8897ad" />
    <rect x="14" y="25" width="354" height="108" rx="2" fill="#1d2735" />
    {[12, 370].map(x => <g key={x}>{[14, 144].map(y => <g key={y} transform={`translate(${x} ${y})`}>
      <circle r="4" fill="#bac9dd" stroke="#46566d" />
      <path d="M-2 -2L2 2" stroke="#46566d" strokeWidth="1.5" />
    </g>)}</g>)}
    {[14, 144].map(y => <g key={y}>
      <path d={`M20 ${y}H362`} stroke="#445269" strokeWidth="8" />
      <path d={`M20 ${y-1}H362`} stroke="#d7e3f0" strokeWidth="3" />
    </g>)}
    {[29, 122].map(y => <g key={y}>{Array.from({ length: 29 }, (_, i) =>
      <rect key={i} x={19 + i*12} y={y} width="8" height="7" rx="2" fill="#c9d7de" />
    )}</g>)}
    {extra && [32, 338].map(x => <g key={x} transform={`translate(${x} 40)`}>
      <rect width="12" height="78" fill="#ffe6c6" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M0 ${13*i+12}l12 -12`} stroke="#914121" strokeWidth="2" />)}
    </g>)}
    {passage.pictures.map((picture, i) => <g key={picture} transform={`translate(${44 + 98 * i} 0)`}
      data-framed={choice && first <= i+1 && last >= i+1 ? "yes" : "no"}>
      <rect x="4" y="40" width="90" height="78" rx="4" fill="#fff1d7" />
      <g transform="translate(11 43)" stroke="#364454" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
        <Still picture={picture} />
      </g>
    </g>)}
    {choice && [left, right].map((x, i) => <g key={i}>
      <rect className="headline-mask" x={i ? x : 14} y="25" width={i ? 368-x : x-14} height="108" fill="#131c2b" opacity=".76" />
      <g className="headline-stop" style={{ transform: `translateX(${x}px)` }}>
        <path d="M0 14V144" stroke="#2a3345" strokeWidth="8" />
        <path d="M0 14V144" stroke="#ff9d5e" strokeWidth="5" />
        {[14, 144].map(y => <g key={y} transform={`translate(0 ${y})`}>
          <rect x="-8" y="-8" width="16" height="16" rx="3" fill="#f28b4d" stroke="#403124" />
          <path d="M-4 -5V5M0 -5V5M4 -5V5" stroke="#803821" strokeWidth="2" />
        </g>)}
      </g>
    </g>)}
  </svg>;
}

function Article({ passage, title }: { passage: Passage; title?: Passage["titles"][number] }) {
  const scope = headlineScope(title);
  return <>
    <ol>{passage.sentences.map((text, i) => <li key={text}
      data-covered={title && scope.first <= i + 1 && scope.last >= i + 1}>{text}</li>)}</ol>
    <Film choice={title} passage={passage} />
  </>;
}

function Experiment({ passage }: { passage: Passage }) {
  const [title, setTitle] = useState<Passage["titles"][number]>();
  const [idea, setIdea] = useState<Passage["ideas"][number]>();
  const [checked, setChecked] = useState(false);
  const frame = headlineScope(title);
  return <>
    <Article passage={passage} title={title} />
    <p role="status">{title ? <><b>{title.text}</b> · {frame.label}</> : "Her kare bir cümle. Bir başlık seç ve iki sürgünün arasında kalan karelere bak."}</p>
    <fieldset><legend>Hangi başlık metnin tamamına uyuyor?</legend>
      {passage.titles.map(option => <button key={option.text} type="button" className="secondary"
        aria-pressed={title === option} onClick={() => { setTitle(option); setChecked(false); }}>{option.text}</button>)}
    </fieldset>
    <fieldset><legend>Yazarın asıl anlatmak istediği ne?</legend>
      {passage.ideas.map(option => <button key={option.text} type="button" className="secondary"
        aria-pressed={idea === option} onClick={() => { setIdea(option); setChecked(false); }}>{option.text}</button>)}
    </fieldset>
    <button type="button" className="primary" disabled={!idea || !title} onClick={() => setChecked(true)}>Gerekçeyi gör</button>
    <div role="status">{checked && title && idea && <p>
      <strong>{!frame.fits ? "Başlığı yeniden düşün. " : !idea.supported ? "Ana düşünceye dön. " : "İki seçimin de metne uyuyor. "}</strong>
      {title.why} {frame.fits && idea.why}
      {frame.fits && idea.supported && <><br /><b>Konu</b> · {passage.topic}</>}
    </p>}</div>
  </>;
}

export default function HeadlineFrameFigure({ reference = false }: { reference?: boolean }) {
  const [index, setIndex] = useState(0);
  return <figure className="headline-frame">
    <figcaption>Üç karede bir paragraf</figcaption>
    {reference ? passages.map(passage => {
      const title = passage.titles.find(t => headlineScope(t).fits)!;
      const idea = passage.ideas.find(i => i.supported)!;
      return <div className="headline-worked" key={passage.name}>
        <strong>{title.text}</strong>
        <Article passage={passage} title={title} />
        <p><b>Konu</b> · {passage.topic}</p>
        <p><b>Başlık</b> · {title.why}</p>
        <p><b>Ana düşünce</b> · {idea.text} {idea.why}</p>
      </div>;
    }) : <>
      <fieldset><legend>Bir metin seç</legend>
        {passages.map((p, i) => <button key={p.name} type="button" className="secondary"
          aria-pressed={index === i} onClick={() => setIndex(i)}>{p.name}</button>)}
      </fieldset>
      <Experiment key={index} passage={passages[index]} />
    </>}
  </figure>;
}
