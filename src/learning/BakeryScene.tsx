import { roles, type Role, type Story } from "./sentenceGroups";

function Baker() {
  return <g transform="translate(70 87)">
    <path d="M-43 96V61Q-43 20 0 21Q40 20 45 54L67 60L63 82H35V96" fill="#266872" />
    <path d="M63 59Q71 53 75 60L84 61Q93 65 87 72L81 80H60Z" fill="#efb57d" />
    <path d="M-27 27L-17 25V47H15V25L25 27V96H-27Z" fill="#fff5da" />
    <path d="M-13 67H12V82H-13Z" fill="#edcb97" />
    <circle r="33" fill="#efb57d" />
    <path d="M-31 -1Q-44 -24 -26 -31H24Q42 -22 32 0L22 -15H-19L-25 1Z" fill="#a88160" />
    <path d="M-30 -22V-36C-60 -44 -35 -74 -17 -62C-12 -83 20 -78 23 -60C49 -69 56 -33 31 -34V-22Z" fill="#fff8df" />
    <path d="M-30 -32H31M-14 -33V-46M9 -33L13 -49" fill="none" />
    <path d="M-12 -11Q-7 -15 -2 -12M15 -12L23 -11M3 18Q9 23 15 17" fill="none" />
    <circle cx="-6" cy="-3" r="2.4" /><circle cx="20" cy="-3" r="2.4" />
    <path d="M7 7Q1 2 -6 10L-12 14Q1 20 7 12Q17 18 27 12Q21 12 15 6Q10 4 7 7" fill="#835038" />
  </g>;
}

function Child({ second }: { second: boolean }) {
  return <g transform={second ? "translate(309 95)" : "translate(246 111)"}>
    <path d="M-32 76V53Q-33 19 0 22Q31 19 31 53V76Z" fill={second ? "#48876b" : "#da7644"} />
    <path d="M-20 27L0 39L15 26V35L0 47L-20 36Z" fill="#f7d879" />
    {second && <path d="M19 -23Q40 -32 36 -7L29 33L14 26Z" fill="#432831" />}
    <circle r="25" fill={second ? "#ac7049" : "#f6c394"} />
    <path d="M-26 -4Q-35 -26 -9 -28Q9 -39 24 -18L24 3L11 -12Q-3 -5 -13 -13Z" fill={second ? "#432831" : "#834331"} />
    <circle cx="-16" cy="0" r="2" /><circle cx="5" cy="0" r="2" />
    <path d="M-14 11Q-7 18 0 11" fill="none" />
  </g>;
}

function RingBread({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}>
    <ellipse rx="23" ry="10" fill="none" strokeWidth="13" />
    <ellipse rx="23" ry="10" fill="none" stroke="#ce7132" strokeWidth="10" />
    <ellipse rx="23" ry="10" fill="none" stroke="#ffe299" strokeWidth="2" strokeDasharray="1 5" />
  </g>;
}

export function BakeryScene({ scene, returning, focus }: { scene: Story; returning: boolean; focus?: Role }) {
  const baker = [70, 85, 43];
  const children = [277, 107, 63];
  const x = returning ? (focus ? 143 : 208) : (focus ? 208 : 143);
  const highlights = {
    subject: returning ? children : baker,
    recipient: returning ? baker : children,
    predicate: [179, 117, 41],
    object: [x, 147, 46],
    time: [returning ? 182 : 142, returning ? 39 : 69, 23],
  };
  const [cx, cy, r] = highlights[focus ?? "predicate"];
  const alt = returning ? "Öğle vakti çocuklarla fırıncı arasında boş bir tepsi var." : "Sabah vakti fırıncıyla çocuklar arasında simit dolu bir tepsi var.";
  return <svg className="bakery-scene" viewBox="0 0 360 212" role="img" aria-label={alt + (focus
    ? ` ${roles[focus].label} olarak ${scene.find(focus).text} işaretlendi.` : "")}
    stroke="#422e29" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="#422e29">
    <rect x="3" y="3" width="354" height="205" rx="14" fill="#f1cd8f" />
    <rect x="99" y="12" width="155" height="104" rx="4" fill={returning ? "#9bdbef" : "#ffd69c"} />
    <circle cx={returning ? 182 : 142} cy={returning ? 39 : 69} r="16" fill="#ffb632" stroke="#f08b37" />
    <path d="M100 89H117V73L152 93V102L197 69L222 88L253 66V116H100Z" fill="#a57255" />
    <path d="M115 83V72L154 94M181 79L197 68L222 87L253 65" strokeWidth="5" fill="none" stroke="#ca5841" />
    <rect x="96" y="112" width="162" height="9" fill="#d48e51" />
    {Array.from({length: 10}, (_, i) => <path key={i} transform={`translate(${5 + i * 35} 4)`}
      d="M0 0H35V8Q18 25 0 8Z" fill={i % 2 ? "#fbf3cb" : "#b84035"} />)}
    <Baker /><Child second /><Child second={false} />
    <path d="M4 173H356V194Q356 208 342 208H17Q4 207 4 194Z" fill="#ba7047" />
    <path d="M4 173H356V182H4ZM46 193H109M83 199H122M209 190H294M259 200H331" fill="#e7ac72" />
    <g className="bakery-tray" style={{ transform: `translateX(${x}px)` }}>
      <ellipse cy="162" rx="64" ry="12" fill="#c6e4e8" />
      {!returning && <><RingBread x={-22} y={150} /><RingBread x={22} y={150} /><RingBread x={0} y={140} /></>}
      <path d="M-64 162Q0 186 64 162L54 174Q0 193 -54 174Z" fill="#6698ab" />
    </g>
    {focus === "predicate" ? <g transform={returning ? "translate(350 0) scale(-1 1)" : undefined}>
      <path d="M122 83Q160 55 192 80L201 69L211 102L177 102L184 92Q157 75 122 95Z" fill="#fff4b4" />
    </g> : focus && <g data-focus={focus}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#fff" strokeWidth="6" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1e3558" strokeWidth="3" strokeDasharray="6 5" />
    </g>}
  </svg>;
}
