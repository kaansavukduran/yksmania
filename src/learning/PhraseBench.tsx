import type { PhraseView } from "./phraseWorkshop";

// Each opening has the same footprint. The lid can seat on either rim.
const top = "M-68 0L-30 -26H68L30 0Z";
const side = "M30 0L68 -26V26L30 52Z";
const wood = ["#eeb36e", "#c88349", "#99522f", "#683624"];
const cane = ["#f8d78b", "#d89f56", "#b6773e", "#87512a"];
const blue = ["#9ce7ff", "#369ed9", "#1969ae", "#144278"];

function Rim({ paint }: { paint: string[] }) {
  return <>
    <path d={top} fill={paint[0]} />
    <path d="M-54 -4L-27 -22H54L27 -4Z" fill={paint[3]} />
    <path d="M-27 -22V-4H27L54 -22Z" fill="#4b342d" />
    <path d="M-68 0V52H30V0Z" fill={paint[1]} />
    <path d={side} fill={paint[2]} />
  </>;
}

function Box({ painted }: { painted: boolean }) {
  const paint = painted ? blue : wood;
  return <g data-blue={painted ? "box" : undefined}>
    <Rim paint={paint} />
    {[16, 33].map(y => <path key={y} d={`M-68 ${y}H30l38 -26`} fill="none" stroke={paint[3]} />)}
    {[-63, 19].map(x => <g key={x} transform={`translate(${x} 0)`}>
      <rect x="-1" width="7" height="52" fill={paint[0]} />
      {[6, 24, 45].map(y => <circle key={y} cx="2.5" cy={y} r="1.4" fill="#6d4130" />)}
    </g>)}
    <rect x="-38" y="19" width="38" height="11" rx="5" fill={paint[3]} />
    <path d="M-34 27H-4" stroke={paint[0]} />
    <path d="M-49 6H-5M-23 10H11M-52 43H-19M-10 39H9M38 13L58 -1" stroke={paint[0]} />
  </g>;
}

function Basket({ painted }: { painted: boolean }) {
  const paint = painted ? blue : cane;
  return <g data-blue={painted ? "basket" : undefined}>
    <Rim paint={paint} />
    {Array.from({length: 6}, (_, row) => <g key={row} transform={`translate(0 ${row * 7 + 5})`}>
      <path d="M-67 0H29L67 -26" fill="none" stroke={paint[3]} strokeWidth=".9" />
      {Array.from({length: 6}, (_, i) => <path key={i}
        d={`M${-65 + i * 16 + row % 2 * 7} 1q4 2 7 0v5q-3 2 -7 0Z`}
        fill={paint[0]} stroke="none" />)}
      <path d={row % 2 ? "M35 1L40 -2M51 -10L56 -13" : "M43 -4L48 -8M59 -15L64 -19"} stroke={paint[1]} strokeWidth="4" />
    </g>)}
    <path d="M-68 0H30L68 -26V-22L30 4H-68ZM-68 47H30L68 21V26L30 52H-68Z" fill={paint[2]} />
    <path d="M-33 11Q-19 32 -5 11" fill="none" stroke={paint[3]} strokeWidth="4" />
  </g>;
}

function Lid({ view }: { view: PhraseView }) {
  const painted = view.target === "lid";
  const paint = painted ? blue : wood;
  return <g className="phrase-cover" data-owner={view.container} data-blue={painted ? "lid" : undefined}>
    <path d="M-69 0H31L69 -26V-34L31 -8H-69Z" fill={paint[2]} />
    <path d="M-69 -8H31V0H-69Z" fill={paint[1]} />
    <path d="M-69 -8L-31 -34H69L31 -8Z" fill={paint[0]} />
    <path d="M-57 -12L-31 -30H56L30 -12Z" fill={paint[1]} strokeWidth="1" />
    <path d="M-47 -16H-14M21 -26H44" stroke={paint[0]} />
    <path d="M-15 -20V-29Q-15 -34 -10 -34H10Q15 -34 15 -29V-20H10V-29H-10V-20Z" fill="#edb958" />
    <path d="M-24 -7H-14V4H-24Z" fill="#ebba63" />
    <circle cx="-19" cy="0" r="1.4" fill="#6b4630" />
  </g>;
}

export function PhraseBench({ view }: { view: PhraseView }) {
  return <svg className="phrase-bench" viewBox="0 0 360 188" role="img"
    aria-label={view.phrase + ". " + view.adjectiveReason} stroke="#443630" strokeWidth="1.4"
    strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 172L49 92H356V174L348 184H8Z" fill="#895839" />
    <path d="M4 172L49 92H356L348 174Z" fill="#e6bb86" />
    <path d="M35 116H353M20 142H351M81 93L42 171M201 93L176 172M333 94L325 173"
      stroke="#bf8c60" fill="none" />
    {[90, 270].map(x => <path key={x} transform={`translate(${x} 114)`}
      d="M-68 52L-26 24H75L35 56H-61Z" stroke="none" fill="#845438" opacity=".45" />)}
    <g transform="translate(90 114)">
      <Box painted={view.target === "container" && view.container === "box"} />
      <g transform="translate(180 0)"><Basket painted={view.target === "container" && view.container === "basket"} /></g>
      <Lid view={view} />
    </g>
  </svg>;
}
