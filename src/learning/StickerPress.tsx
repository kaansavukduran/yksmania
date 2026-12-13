import { machines, type Level, type Ribbon } from "./stickerOrder";

const stages = ["Girdi", "Ara sonuç", "Çıktı"];

export function StickerPress({ ribbon, level, solved = false }: { ribbon: Ribbon; level: Level; solved?: boolean }) {
  const { numbers, strips, steps } = ribbon;
  const summary = numbers.map((v, i) => `${stages[i]} ${v} şekil`).join(". ");
  return <svg className="sticker-press" viewBox="0 0 370 264" role="img"
    aria-label={`${summary}. Önce ${steps[0]}, sonra ${steps[1]}. ${solved ? "Ters işlemler sağda." : "Seçili şerit " + stages[level] + "."}`}>
    <rect x="1" y="1" width="368" height="262" rx="12" fill="#183950" stroke="#0d2542" strokeWidth="2" />
    {strips.map((strip, i) => <g key={i} transform={`translate(0 ${i * 96})`} data-strip={i}>
      <text x="17" y="22" fill="#fff5d7" fontWeight="700" fontSize="17">{stages[i]} · {numbers[i]}</text>
      <rect x="13" y="29" width="344" height="35" rx="6" fill="#fff3d7" />
      <path d="M21 34H349" stroke="#997751" strokeWidth="2.5" strokeDasharray="4 5" />
      <path d="M21 59H349" stroke="#997751" strokeWidth="2.5" strokeDasharray="4 5" />
      {[...strip].map((shape, index) => <g key={index} data-sticker={shape === "o" ? "dot" : "star"}
        transform={`translate(${32 + 18 * index} 46.5)`}>
        {shape === "o" ? <>
          <circle r="7" fill="#3183cf" stroke="#163960" strokeWidth="1.6" />
          <circle cx="-2" cy="-2" r="2" fill="#c3f0ff" />
        </> : <path d="M0-8L2.5-3L8-2L4 2L5 7L0 4.5L-5 7L-4 2L-8-2L-2.5-3Z"
          fill="#ffb630" stroke="#833417" strokeWidth="1.4" strokeLinejoin="round" />}
      </g>)}
    </g>)}
    {steps.map((step, i) => {
      const done = solved || level <= i;
      return <g key={step} className="sticker-die" data-machine={step} style={{ transform: `translateY(${i * 96 + 82}px)` }}>
        <rect x="120" y="-13" width="87" height="26" rx="7" fill={step === "f" ? "#ffcf77" : "#8be2d4"} />
        <path d="M134-8V7L129 2L134 7L139 2" fill="none" stroke="#172633" strokeWidth="2" />
        <text x="170" y="6" textAnchor="middle" fill="#162940" fontWeight="700" fontSize="17">{step} {machines[step].forward}</text>
        <rect x="220" y="-13" width="116" height="26" rx="7" fill={done ? "#e7f7ca" : "#3e5970"} />
        <path d="M235 8V-7L230-2L235-7L240-2" fill="none" stroke={done ? "#16342f" : "#ffffff"} strokeWidth="2" />
        <text x="282" y="6" textAnchor="middle" fill={done ? "#16342f" : "#ffffff"} fontWeight="700" fontSize="17">
          {done ? step + "⁻¹ " + machines[step].inverse : "?"}
        </text>
      </g>;
    })}
    {!solved && <rect className="sticker-marker" data-active={level} x="9" y="25" width="352" height="43" rx="9"
      style={{ transform: `translateY(${96 * level}px)` }} fill="none" stroke="#fbb337" strokeWidth="3" />}
  </svg>;
}
