import type { assembleWord } from "./morphemeStrip";

type Reading = ReturnType<typeof assembleWord>;

// The drum and its player share the same front projection and contact point.
function Drum({ player, second }: { player: boolean; second: boolean }) {
  const skin = second ? "#bb7452" : "#ffcd99";
  return <g strokeLinejoin="round" strokeLinecap="round" stroke="#202634" strokeWidth="1.6">
    <ellipse cy="119" rx="42" ry="5" fill="#a66c57" stroke="none" />
    {player && <>
      <path fill="#2d3f5b" d="M-16 89h32l2 27h-12l-6-21-6 21h-12z"/>
      <path fill="#202634" d="M-6 114v5h-19q0-6 9-5zM6 114v5h19q0-6-9-5z"/>
      <path fill={second ? "#7956ad" : "#23878b"} d="M-32 69Q-28 45-9 44h18q20 1 23 25l-10 5-4-10v31h-36V64l-4 10z"/>
      <path d="M-14 45L15 78" stroke="#ffdf94" strokeWidth="5"/>
      <path fill={skin} d="M-6 37v8q6 10 12 0v-8z"/>
      <path fill={skin} d="M-16 22q4-15 16-15t16 15v12Q15 42 0 43q-16-1-16-15z"/>
      <path fill="#343341" d={second ? "M-16 33Q-29 8-8 7Q18-3 18 24L7 13q-3 10-20 10z"
        : "M-15 30Q-29 16-13 8Q-3 1 6 7Q22 5 16 19L4 15q-6 9-17 7z"}/>
      <path fill="none" d="M-7 26v2m14-2v2m-11 6q4 4 8 0"/>
      <path d="M-32 67l17-13M32 67L15 54" stroke="#663924" strokeWidth="3.3"/>
      <g fill="#edbe77"><circle cx="-15" cy="54" r="3"/><circle cx="15" cy="54" r="3"/></g>
      <g fill={skin}><circle cx="-30" cy="67" r="4.6"/><circle cx="30" cy="67" r="4.6"/></g>
    </>}
    <g transform={player ? "translate(0 82)" : "translate(0 91) scale(1.55)"}>
      <path d="M-26 -10h52v21c0 9-52 9-52 0z" fill="#bd452a"/>
      <path d="M-25 -8l5 21 7-17 7 19 6-17 6 17 7-19 7 17 5-21" fill="none" stroke="#ffe0aa" strokeWidth="1.4"/>
      <path fill="#f2ad56" d="M-27 9c5 8 49 8 54 0v4c-5 8-49 8-54 0zM-27-11h54v4c-5 8-49 8-54 0z"/>
      <ellipse cy="-11" rx="27" ry="6.5" fill="#fff1d8"/>
      <path d="M-20-12q15-5 38 0" stroke="#d9bd98" fill="none"/>
    </g>
  </g>;
}

export function MorphemeStage({ word }: { word: Reading }) {
  const { player, plural, role, pieces } = word;
  const x = 160 - 38 * pieces.length;
  const boundary = x + (player ? 152 : 76);
  const end = 320 - x;
  return <svg viewBox="0 0 320 252" role="img" aria-label={word.description} className="morpheme-stage">
    <rect x="6" y="3" width="308" height="153" rx="12" fill="#efe7d9"/>
    <path fill="#dda078" d="M6 112h308v32q0 12-12 12H18q-12 0-12-12z"/>
    <path stroke="#ae674b" strokeWidth="1" fill="none" d="M6 123h308M6 140h308M129 112l-15 44m77-44 15 44"/>
    {role === "İyelik" && <g fill="#273751">
      <rect x="8" y="4" width="304" height="26" rx="9"/>
      <text x="160" y="23" textAnchor="middle" fontSize="17" fill="white">Orkestranın</text>
      <path d={plural ? "M94 30h14l-7 7zM212 30h14l-7 7z" : "M153 30h14l-7 7z"}/>
    </g>}
    <g className="morpheme-focus" style={{ transform: "translate(" + (plural ? 101 : 160) + "px, 32px)" }}>
      <Drum player={player} second={false}/>
    </g>
    {plural && <g transform="translate(219 32)"><Drum player={player} second/></g>}
    {role === "Belirtme" && <g fill="none" stroke="#26394f" strokeWidth="3.5">
      <path d="M50 15h-25v26m245-26h25v26M50 145h-25v-26m245 26h25v-26"/>
      <circle cx="49" cy="32" r="5" stroke="none" fill="#b43125"/>
    </g>}
    <g textAnchor="middle" fontWeight="700">
      {pieces.map(({ text, label }, i) => {
        const start = x + 76 * i;
        const core = start < boundary;
        return <g key={label} transform={"translate(" + start + " 165)"} data-part={label}>
          <rect x="2" y=".5" width="72" height="52" rx="6" fill={core ? i === 0 ? "#ffd294" : "#a4ebdf" : "#d6ddf5"}
            stroke="#243247" strokeWidth="1.5" strokeDasharray={core ? undefined : "5 2"}/>
          <text x="38" y="23" fontSize="20" fill="#172035">{text}</text>
          <text x="38" y="43" fontSize="14" fill="#273751">{label}</text>
        </g>;
      })}
      <g fill="currentColor" fontSize="15">
        <path d={"M" + (x+3) + " 220v6H" + (boundary-3) + "v-6"} fill="none" stroke="currentColor" strokeWidth="2"/>
        <text x={(x+boundary)/2} y="244">{player ? "Gövde" : "Kök"}</text>
        {word.count > 0 && <>
          <path d={"M" + (boundary+3) + " 220v6H" + (end-3) + "v-6"} fill="none" stroke="currentColor" strokeWidth="2"/>
          <text x={(boundary+end)/2} y="244">Çekim</text>
        </>}
      </g>
    </g>
  </svg>;
}
