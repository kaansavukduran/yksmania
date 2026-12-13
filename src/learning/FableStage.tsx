import type { readFable } from "./fableLinks";

type Scene = ReturnType<typeof readFable>;

function Animal({ rabbit = false }: { rabbit?: boolean }) {
  const fur = rabbit ? "#f4ebdb" : "#dc7942";
  return <g stroke="#392e36" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
    {rabbit ? <circle cx="-18" cy="13" r="8" fill="white"/> : <>
      <path fill="#b75732" d="M-8 20C-54 21-50-35-32-36S-14-13-27-12Q-31 2-8 4Z"/>
      <path fill="none" stroke="#f8ba72" strokeWidth="3" d="M-30-30q-10 4-6 21t15 21"/>
    </>}
    <path fill={fur} d="M-16 16Q-24-12 0-12T17 16Q24 16 23 21H-20Q-24 17-16 16Z"/>
    <ellipse cx="2" cy="7" rx="10" ry="12" fill="#fff2d4" stroke="none"/>
    {rabbit ? <>
      {[-9, 7].map(x => <g key={x} transform={"translate(" + x + " -40) rotate(" + x + ")"}>
        <ellipse rx="6" ry="18" fill={fur}/><ellipse rx="2.8" ry="12" fill="#f39f8c" stroke="none"/>
      </g>)}
    </> : <path d="M-17-21l2-18 13 10 11-10 6 17" fill={fur}/>}
    <path d="M-18-16q-2-17 16-17t20 13q9 4 2 11Q12 0-2-4Q-20-4-18-16Z" fill={fur}/>
    <path d="M-10-11q10-8 21-7t8 8Q4-1-10-11Z" fill="#fff2d4" stroke="none"/>
    <g fill="#352637" stroke="none">
      <ellipse cx="-5" cy="-20" rx="2" ry="3"/><ellipse cx="12" cy="-21" rx="2" ry="3"/>
      <path d="M4-16q4-3 8 0l-4 4Z"/>
    </g>
    <path d="M4-10q4 2 6-1M-13 0q9 11 12 5M16 0q-5 10-9 6" fill="none"/>
  </g>;
}

function Brush() {
  return <g transform="translate(267 86) rotate(22)" stroke="#423437" strokeWidth="1.8">
    <path d="M-15-8v13Q-4 11-6 24q-2 13 6 13t6-13Q4 11 15 5V-8Z" fill="#f2a949"/>
    <circle cy="29" r="3" fill="#faf1da"/>
    <path d="M-15-11l-3-23 7 3 8-4 6 4 14-3-2 23Z" fill="#f5dcc5"/>
    <path d="M-16-24l-2-10 7 3 8-4 6 4 14-3-1 10q-6 5-11 2t-9-1-12-1Z" fill="#2683b2"/>
    <rect x="-16" y="-13" width="32" height="13" rx="2" fill="#8da5b9"/>
    <path d="M-14-8H14M-14-4H14" stroke="#ecf3fa"/>
  </g>;
}

function Narrator({ scene }: { scene: Scene }) {
  const { feeling } = scene;
  return <g stroke="#412e34" strokeLinejoin="round" strokeWidth="1.4" transform="translate(33 25)">
    <path fill="#996044" d="M-16-18l9 5Q0-16 7-13l9-5V1q0 16-16 16T-16 1Z"/>
    {[-7,7].map(x => <g key={x}>
      <circle cx={x} cy="-1" r="7" fill="#ffefbf"/>
      <circle cx={x} cy="-1" r={feeling === "kaygı" ? 3.8 : 2.4} fill="#392c36"/>
    </g>)}
    <path d="M-4 4h8l-4 6Z" fill="#fabe47"/>
    {feeling && <>
      <path fill="white" d="M33-16h75q9 0 9 9V6q0 8-9 8H33q-8 0-8-8V5l-7-4 7-4v-4q0-9 8-9Z"/>
      <text x="70" y="5" textAnchor="middle" fill="#243042" stroke="none" fontSize="17" fontWeight="700">{scene.voice}</text>
    </>}
  </g>;
}

export function FableStage({ scene }: { scene: Scene }) {
  const { tool, choice } = scene;
  return <svg className="fable-stage" viewBox="0 0 320 210" role="img" aria-label={scene.description}>
    <rect x="2" y="2" width="316" height="206" rx="10" fill="#f5ebd7"/>
    <path d="M3 103Q80 81 149 101T317 92V126H3Z" fill="#d3e1bf"/>
    <Narrator scene={scene}/>
    <g stroke="#363542" strokeWidth="2" strokeLinejoin="round">
      <path d="M123 123V70q0-29 37-29t37 29v53Z" fill="#d69853"/>
      <path d="M131 123V70q0-22 29-22t29 22v53Z" fill="#2177a7"/>
      <path d="M145 52v70m15-73v73m15-70v70" stroke="#185a7b"/>
      <path d="M132 73h12m-12 35h12" strokeWidth="4"/>
      <circle cx="179" cy="90" r="4" fill="#ffe087"/>
    </g>
    <g transform="translate(61 100)"><Animal/></g>
    {tool ? <Brush/> : <g transform="translate(258 100) scale(-1 1)"><Animal rabbit/></g>}
    <g fill="#202a35" textAnchor="middle" fontSize="17" fontWeight="700">
      <text x="57" y="145">Sincap</text>
      <text x="160" y="145">Kapı</text>
      <text x="262" y="145">{tool ? "Fırça" : "Tavşan"}</text>
      <g key={scene.link} className="fable-tracks">
        <path d={tool ? "M57 152v15h103v-14" : "M57 152v15h103v-14m102-1v15H160"} stroke="#304560" fill="none" strokeWidth="2.6" strokeDasharray={choice ? "5 4" : undefined}/>
        <path d="M154 158l6-8 6 8z"/>
        {tool && <g fill="none" stroke="#285967" strokeWidth="2.3">
          <path d="M262 152v15h-94m6-5-6 5 6 5"/>
          <path d="M211 160l7 7-7 7-7-7z" fill="#a1d5ce"/>
        </g>}
        {choice && <text x="160" y="193">Hangisi?</text>}
        {!choice && <text x="57" y="193">Boyayan</text>}
        {!choice && <text x="262" y="193">{tool ? "Araç" : "Boyayan"}</text>}
      </g>
    </g>
  </svg>;
}
