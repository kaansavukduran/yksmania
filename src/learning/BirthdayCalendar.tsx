import type { BirthdayView } from "./birthdayTimeline";

function Cake({ x, today }: { x: number; today: boolean }) {
  return <g transform={`translate(${x} 119)`} stroke="#5c392c" strokeWidth="1.2" strokeLinejoin="round">
    <rect x="-3" y="-12" width="6" height="12" rx="1" fill="#80cbcb" />
    {today && <path d="M0 -11C-8 -14 0 -20 0 -22C0 -18 8 -15 0 -11Z" fill="#ffb12c" />}
    <rect x="-13" y="-3" width="26" height="14" rx="2" fill="#e58861" />
    <path d="M-13 4H13M-16 11H16" strokeWidth="2" />
    <path d="M-13 -3Q-10 -8 -6 -5Q-2 -10 2 -5Q8 -8 13 -3V1Q9 5 6 1Q1 5 -2 1Q-6 6 -13 1Z" fill="#fff8df" />
  </g>;
}

export function BirthdayCalendar({ view }: { view: BirthdayView }) {
  const { nil, umut, gap, month } = view;
  // This is a section of the age scale, from the tenth to the eighteenth birthday.
  const step = 320 / 96;
  const start = 20 + (umut.total - 120) * step;
  const span = gap * step;
  return <svg className="birthday-calendar" role="img" viewBox="0 0 360 291"
    aria-label={`${view.label}. Nil ${nil.total} aylık, Umut ${umut.total} aylık. İki işaretin arası ${gap} ay.`}>
    <rect x="3" y="10" width="354" height="279" rx="13" fill="#a67951" />
    <rect x="3" y="6" width="354" height="278" rx="13" fill="#fff2d5" stroke="#453346" strokeWidth="2" />
    <path d="M4 52V20Q4 7 18 7H342Q356 7 356 20V52Z" fill="#283c60" />
    {[26, 51, 309, 334].map(x => <g key={x} transform={`translate(${x} 0)`}>
      <circle cy="19" r="5" fill="#0b1a2c" />
      <path d="M0 4V19" stroke="#efc782" strokeWidth="6" strokeLinecap="round" />
    </g>)}
    <text x="180" y="38" fill="#fff5d6" fontSize="20" textAnchor="middle" fontWeight="700">{view.label}</text>
    <rect className="birthday-month" x="18" y="62" width="27" height="29" rx="5" fill="#ffcd62" stroke="#60421d" strokeWidth="2"
      style={{ transform: `translateX(${month * 27}px)` }} />
    {Array.from({ length: 12 }, (_, i) => <text key={i} x={31.5 + i * 27} y="82" fill="#29283b" textAnchor="middle"
      fontWeight={month === i ? "800" : "500"} fontSize="16">{i + 1}</text>)}
    <g fill="#2e3246" fontWeight="700" fontSize="15">
      <Cake x={85.5} today={nil.birthday} />
      <text x="108" y="125">Nil</text>
      <Cake x={247.5} today={umut.birthday} />
      <text x="268" y="125">Umut</text>
    </g>
    <path d="M15 142H345" stroke="#947758" strokeDasharray="5 3" />
    <text x="180" y="162" textAnchor="middle" fontSize="15" fontWeight="600" fill="#41342c">Yaş cetveli · Her küçük aralık 1 ay</text>
    <path d="M20 237H340" stroke="#40343a" strokeWidth="2" />
    {Array.from({ length: 97 }, (_, i) => <g key={i} transform={`translate(${20 + i * step} 237)`}>
      <path d={`M0 0V${i % 12 === 0 ? 13 : i % 6 === 0 ? 9 : 5}`} stroke="#493c35" strokeWidth={i % 12 === 0 ? 2 : 1} />
      {i % 12 === 0 && <text y="31" textAnchor="middle" fontWeight="700" fontSize="15" fill="#312b3d">{10 + i / 12}</text>}
    </g>)}
    <g className="birthday-pair" style={{ transform: `translateX(${start}px)` }}>
      <path d={`M0 230V190H${span}V230`} stroke="#284756" strokeWidth="2" fill="none" />
      <rect x={span / 2 - 34} y="176" width="68" height="28" rx="14" fill="#284756" />
      <text x={span / 2} y="196" fontWeight="700" textAnchor="middle" fontSize="18" fill="#ffffff">{gap} ay</text>
      <g data-birth="umut">
        <circle cy="237" r="7" fill="#00675d" />
        <rect x="-29" y="202" width="58" height="22" rx="5" fill="#00675d" />
        <text y="218" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">Umut</text>
      </g>
      <g data-birth="nil" transform={`translate(${span} 0)`}>
        <path d="M0 228L9 237L0 246L-9 237Z" fill="#ad3e27" />
        <rect x="-19" y="202" width="38" height="22" rx="5" fill="#ad3e27" />
        <text y="218" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">Nil</text>
      </g>
    </g>
  </svg>;
}
