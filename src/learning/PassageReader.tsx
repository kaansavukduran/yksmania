import { passageLines, type Passage } from "./passageLayers";

const spines = ["#d47540", "#6a9b88", "#e6b966", "#7289a2", "#bc6b52"];

function Books({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}>
    {spines.map((color, i) => <g key={color} transform={`translate(${i * 9} ${i % 3 * 3})`}>
      <rect width="9" height={29 - i % 3 * 3} rx="1" fill={color} />
      <path d="M2 4H7M2 7H7" stroke="#fff0cb" />
    </g>)}
    <rect y="29" width="45" height="4" fill="#b87947" />
  </g>;
}

function Ledger({ compare }: { compare: boolean }) {
  return <>
    <Books x={17} y={21} />
    {compare && <>
      <path d="M21 61H58V104H21Z" fill="#faf0c9" />
      <path d="M31 59H48V65H31Z" fill="#e5ae44" />
      {[0, 1, 2].map(i => <path key={i} d={`M28 ${73 + i * 10}h23`} stroke="#806348" strokeWidth="2" />)}
    </>}
    <g transform={compare ? "translate(67 14)" : "translate(49 24)"}>
      <path d="M1 2H83V93H1Z" fill="#ab5934" />
      <path d="M6 0H79V88H6Z" fill="#ffefcc" />
      <path d="M13 12H73M13 16H73" stroke="#b78556" />
      {[0, 1, 2].map(i => <g key={i} transform={`translate(14 ${26 + i * 21})`}>
        {i === 2 && !compare && <rect x="-3" y="-4" width="65" height="20" rx="2" fill="#ffc657" stroke="#ad5b30" />}
        <rect y="1" width="10" height="13" rx="1" fill={spines[i]} />
        <circle cx="25" cy="4" r="3" fill="#d8925f" />
        <path d="M19 13Q25 3 31 13Z" fill="#4c887b" />
        <rect x="45" y="1" width="12" height="12" fill="#f9f8df" />
        <path d="M45 4H57" stroke="#be542d" strokeWidth="2" />
      </g>)}
    </g>
  </>;
}

function Desk({ compare }: { compare: boolean }) {
  return <>
    <Books x={100} y={11} />
    {compare && <>
      <path d="M11 45L38 24L66 45V96H11Z" fill="#f2d093" />
      <path d="M8 45L38 20L69 45" fill="none" stroke="#b45635" strokeWidth="5" />
      {[21, 38, 55].map(x => <g key={x}>
        <circle cx={x} cy="62" r="6" fill="#db9965" />
        <path d={`M${x - 7} 82v-7q7 -13 14 0v7Z`} fill="#768999" />
      </g>)}
    </>}
    <g transform={compare ? "translate(73 17)" : "translate(27 17)"}>
      <path d="M2 67H78V73H2ZM9 73V90H14V73ZM66 73V90H71V73Z" fill="#be7b44" />
      <path d="M20 64H9L13 59L7 37L20 23" fill="none" strokeWidth="3" />
      <path d="M19 21Q31 17 36 30L14 37Z" fill="#e6a943" />
      <path d="M16 38L36 32L48 62L22 62Z" fill="#f6ce79" opacity=".5" stroke="none" />
      <circle cx="54" cy="35" r="10" fill="#e2a276" />
      <path d="M44 34Q44 20 58 23Q70 27 63 42L57 36V30Z" fill="#62453e" />
      <path d="M40 65L43 49Q56 38 65 52L69 66Z" fill="#52897f" />
      <path d="M23 55L41 58L59 55L57 65H24ZM41 58V65" fill="#fff0d2" />
    </g>
  </>;
}

export function PassageReader({ passage, version, line }: { passage: Passage; version: 0 | 1; line: number | null }) {
  const lines = passageLines(passage, version);
  const compare = passage.versions[version].method === "Karşılaştırma";
  const scene = passage.scene === "ledger" ? (compare ? "Raf listesi ve ödünç defteri" : "Ödünç defterindeki bir kayıt")
    : (compare ? "Ev ve okuma köşesi" : "Okuma köşesindeki öğrenci");
  return <svg className="passage-reader" viewBox="0 0 360 130" role="img" stroke="#3e403c"
    strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.3"
    aria-label={scene + ". " + (line === null ? "Henüz cümle seçilmedi." : `Seçili cümle ${line + 1}. ${lines[line]}`)}>
    <rect x="2" y="3" width="356" height="124" rx="7" fill="#b77449" />
    <rect x="7" y="8" width="346" height="114" rx="5" fill="#dca571" />
    <rect x="14" y="12" width="162" height="105" rx="3" fill="#fdf0cc" />
    <path d="M28 17V110" stroke="#c28674" />
    {lines.map((sentence, i) => <g key={i} transform={`translate(20 ${24 + i * 31})`}>
      {line === i && <rect x="-3" y="-5" width="154" height="25" rx="4" fill="#ffd16d" data-highlight={i} />}
      <text y="11" x="0" fontSize="10" fontWeight="700" fill="#383e43" stroke="none">{i + 1}</text>
      <path d={`M14 2H139M14 8H130M14 14h${Math.min(115, sentence.length)}`} stroke="#8b7256" strokeWidth="2" />
    </g>)}
    <g transform={`translate(150 ${line === null ? 28 : 31 + line * 31})`} data-focus={line}>
      <path d="M10 9L29 25" strokeWidth="6" />
      <circle r="14" fill="#e9faf9" fillOpacity=".65" strokeWidth="3" />
      <path d="M-9 -3Q-6 -9 1 -9" stroke="white" fill="none" strokeWidth="3" />
    </g>
    <g transform="translate(190 0)">
      {passage.scene === "ledger" ? <Ledger compare={compare} /> : <Desk compare={compare} />}
    </g>
  </svg>;
}
