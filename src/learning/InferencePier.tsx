import { total, type Report } from "./inferenceScope";

function Boat({ out }: { out: boolean }) {
  return <g transform={out ? "translate(0 57)" : undefined} stroke="#253e4d" strokeWidth="1.4">
    <path d="M-19 28Q-9 32 0 29T19 28" stroke="#c4f3ef" strokeWidth="2" fill="none" />
    <path d="M-22 13H22L14 23H-15Z" fill={out ? "#db643c" : "#f4e9cb"} />
    <path d="M-19 17H18M-1 12V-27" />
    {out ? <>
      <path d="M-4 -23L-18 9H-4Z" fill="#f4b545" />
      <path d="M1 -25Q16 -11 18 9H1Z" fill="#fff5d6" />
      <path d="M-1 -28L9 -24L-1 -21Z" fill="#d44927" />
      <path d="M6 -8L11 5" stroke="#e3bb79" strokeWidth="2" />
    </> : <>
      <path d="M-14 12L-10 4H9L13 12Z" fill="#6a8498" />
      <path d="M-16 2H14" stroke="#fff0cb" strokeWidth="3" />
      <path d="M-18 13L-29 -21" stroke="#675741" fill="none" />
    </>}
  </g>;
}

function Lamp({ on }: { on: boolean }) {
  return <g stroke="#172a3c" strokeWidth="1.5">
    {on && <>
      <circle cy="-25" r="25" fill="#ffd776" stroke="none" opacity=".2" />
      <path d="M-22 -26H-16M16 -26H22M-19 -39L-14 -35M14 -35L19 -39" stroke="#ffdb84" strokeWidth="2" />
      {[0,1,2,3,4].map(i => <path key={i} d={`M${-11 + i} ${42 + i * 6}h${22 - i * 2}`} strokeWidth="3" stroke="#e6b56e" opacity={.85 - i * .13} />)}
    </>}
    <path d="M-2 -14H2V19H-2Z" fill="#7794a2" />
    <path d="M-7 20V14H7V20Z" fill="#c3bda8" />
    <path d="M-11 -34H11L7 -14H-7Z" fill={on ? "#ffdf80" : "#718aa0"} />
    <path d="M-14 -34L0 -44L14 -34Z" fill="#d39061" />
    <path d="M0 -34V-14" />
    {on ? <path d="M-5 -31L-3 -20" stroke="#ffffdb" strokeWidth="3" />
      : <path d="M-8 -14L10 -33" stroke="#263b4d" strokeWidth="3" />}
  </g>;
}

export function InferencePier({ report, count, worked = false }: { report: Report; count: number; worked?: boolean }) {
  const boats = report.scene === "boats";
  const pier = boats ? 50 : 86;
  return <svg className="inference-pier" role="img" viewBox="0 0 360 166"
    aria-label={`${worked ? "Çözülmüş örnek" : "Deneme"}. ${report.describe(count)}`}
    strokeLinejoin="round" strokeLinecap="round">
    <path fill={boats ? "#fbe4b9" : "#22344e"} d="M0 0H360V166H0Z" />
    <circle cx="294" cy="20" r="13" fill={boats ? "#f49e51" : "#fcf0c1"} />
    {!boats && <circle cx="288" cy="16" r="12" fill="#22344e" />}
    <path d="M0 26Q43 11 100 28T215 26T360 31V56H0Z" fill={boats ? "#99ac91" : "#475e77"} />
    {Array.from({ length: 15 }, (_, i) => <g key={i} transform={`translate(${2 + i * 24} ${21 + i % 4 * 4})`}>
      <path d="M0 19V3L7 0L15 4V19Z" fill={boats ? "#6b837b" : "#33455c"} />
      <path d="M4 7H7M10 7H12" stroke="#f3d498" strokeWidth="3" />
    </g>)}
    <path d="M0 40H360V166H0Z" fill={boats ? "#4f9cad" : "#194c68"} />
    <path d="M0 40H360M13 124H37M283 102H319M121 93H155M97 156H116M303 163H349M10 145H59" stroke="#e9f6ec" opacity=".55" />
    <g transform={`translate(0 ${pier})`}>
      <path d="M0 -7H360V7H0Z" fill="#b5764f" />
      <path d="M0 2H360V7H0Z" fill="#664632" />
      <path d="M0 -4H360" stroke="#e2b684" />
      {Array.from({length: total + 1}, (_, i) =>
        <g key={i} transform={`translate(${6 + 58 * i} 0)`}>
          <rect x="-3" y="-9" width="6" height="20" rx="1" fill="#583c31" />
          <ellipse cy="-9" rx="3" ry="1.8" fill="#d7a775" />
        </g>)}
      {Array.from({length: total}, (_, i) =>
        <g key={i} data-active={i < count} transform={`translate(${35 + 58 * i} ${boats ? 19 : -20})`}>
          {boats ? <Boat out={i < count} /> : <Lamp on={i < count} />}
        </g>)}
    </g>
  </svg>;
}
