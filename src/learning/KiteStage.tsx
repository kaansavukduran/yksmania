import type { readKite } from "./kiteVoice";

type Scene = ReturnType<typeof readKite>;

function Maker({ named }: { named: boolean }) {
  if (!named) return <g transform="translate(80 40)">
    <circle r="33" fill="#fff8ee" stroke="#80522e" strokeDasharray="4 3" strokeWidth="2"/>
    <text y="15" fontSize="44">?</text>
  </g>;
  return <g transform="translate(80 41)" stroke="#312b3a" strokeWidth="1.6" strokeLinejoin="round">
    <path d="M-21 14q-21-1-14-16t16-6Q-23-35 1-34t21 26Q32-17 36-6t-10 19" fill="#633e3d"/>
    <path d="M-30 32Q-27 10 0 10t30 22Z" fill="#bf5731"/>
    <path d="M-8 6v11q8 10 16 0V6" fill="#e8a166"/>
    <path d="M-23-15q-2 28 23 28T22-15L8-28Q-7-19-23-15Z" fill="#ffca91"/>
    <path d="M-21-15q21-1 27-10 8 11 15 10" fill="#633e3d"/>
    <path d="M-8 -8v4M9-8v4m-13 7q4 4 8 0" fill="none" strokeWidth="2.6" strokeLinecap="round"/>
    <path d="M-21 31l3-12m38 12-3-12" stroke="#ffda93" strokeWidth="4"/>
  </g>;
}

function PatchedKite() {
  return <g transform="translate(240 37) rotate(-18)" stroke="#18394a" strokeLinejoin="round">
    <path d="M0 30q14 21 24 8t21 6" strokeWidth="1.6" fill="none"/>
    <path d="M10 34l4 7 8-2-5 8-4-5-7 2zM30 28l3 6 8-3-4 7-6-3-6 4z" fill="#e15d3b"/>
    <path d="M-36-9L0-32 36-9 0 30Z" fill="#aedfd8" strokeWidth="2"/>
    <path d="M0-32v23h36ZM-36-9H0v39Z" fill="#28918e"/>
    <path d="M0-32v62M-36-9h72" strokeWidth="1.8"/>
    <g transform="translate(11 1) rotate(15)">
      <rect x="-9" y="-8" width="18" height="16" fill="#ffe3a7"/>
      <rect x="-7" y="-6" width="14" height="12" fill="none" strokeDasharray="2 2"/>
    </g>
  </g>;
}

function Track({ start, end, color, label, role, absent = false }: {
  start: number; end: number; color: string; label: string; role: string; absent?: boolean;
}) {
  const path = "M" + start + " 99C" + start + " 123 " + end + " 105 " + end + " 132";
  return <g stroke={color} strokeWidth="2.5" fill="none">
    <path d={path} stroke="#f5efe5" strokeWidth="7"/>
    <path className={absent ? undefined : "kite-line"} d={path} pathLength="100" strokeDasharray={absent ? "7 4" : "100"}/>
    <path d={"M" + (end - 5) + " 126l5 6 5-6"} strokeLinecap="round"/>
    <g transform={"translate(" + end + " 165)"}>
      <rect x="-74" y="-28" width="148" height="57" rx="7" fill="white" strokeDasharray={absent ? "4 3" : undefined}/>
      <text y="-5" fill={color} stroke="none" fontSize="16">{label}</text>
      <text y="17" fill="#242b39" stroke="none" fontSize="15">{role}</text>
    </g>
  </g>;
}

export function KiteStage({ scene }: { scene: Scene }) {
  const { passive, named } = scene;
  return <svg className="kite-stage" viewBox="0 0 320 237" role="img" aria-label={scene.description}
    textAnchor="middle" fontWeight="700" fontSize="16" fill="#242b39">
    <rect width="320" height="237" rx="12" fill="#f5efe5"/>
    <Maker named={named}/>
    <PatchedKite/>
    <text x="80" y="93">Yapan</text>
    <text x="240" y="93">Etkilenen</text>
    <g key={scene.voice}>
      <Track start={80} end={passive ? 240 : 80} color="#864222" role={scene.actorRole} label={scene.actor} absent={passive && !named}/>
      <Track start={240} end={passive ? 80 : 240} color="#125e68" role={scene.kiteRole} label={scene.kite}/>
    </g>
    <text x="160" y="222">Yüklem · {scene.breakdown}</text>
  </svg>;
}
