import type { readTrays } from "./seedTrays";
const ink = "#22393b";

function Seedling({ x, y }: { x: number; y: number }) {
  return <g transform={"translate(" + x + " " + y + ")"} stroke={ink} strokeLinejoin="round" strokeWidth="1.2" data-fide="">
    <path fill="#c86b46" d="M-8 0H8L6 10Q0 13-6 10Z"/>
    <ellipse rx="8" ry="3" fill="#6e422a"/>
    <path d="M0 0V-6" strokeWidth="1.8"/>
    <path fill="#6bb888" d="M0-5Q-11-4-11-14Q-1-15 0-5Z"/>
    <path fill="#b6dd67" d="M0-5Q0-15 10-16Q11-6 0-5Z"/>
  </g>;
}

export function SeedTrayStage({ row }: { row: ReturnType<typeof readTrays> }) {
  return <svg viewBox="0 0 360 254" role="img" aria-label={row.caption} fontSize="16" fontWeight="700" fill={ink}>
    <rect width="360" height="254" fill="#f4f1e5" rx="10"/>
    {Array.from({ length: 6 }, (_, i) => {
      const sent = i < row.sent;
      return <g key={i} transform={"translate(" + (14 + i % 3 * 114) + " " + (12 + Math.floor(i/3) * 118) + ")"}
        data-tray={sent ? "sent" : "left"}>
        <path d="M4 86H102V97Q102 108 94 108H12Q4 108 4 97Z" fill="#25241c" opacity=".14"/>
        <path d="M8 0H96L104 78L96 90H8L0 78Z" fill={sent ? "#d6863c" : "#599588"} stroke={ink} strokeWidth="1.6"/>
        <path d="M10 4H94L99 75H5Z" fill={sent ? "#ffdfb4" : "#d5ece8"} stroke={ink} strokeWidth="1.5"/>
        {Array.from({ length: row.per }, (_, n) => {
          const line = Math.floor(n / 3);
          const lineSize = Math.min(3, row.per - 3 * line);
          return <Seedling key={n} x={52 + 28 * (n % 3 - (lineSize - 1)/2)} y={row.per <= 3 ? 42 : 24 + line * 34}/>;
        })}
        <rect x="5" y="77" width="94" height="27" rx="5" fill={sent ? "#ffc07d" : "#b0e2d1"} stroke={ink} strokeWidth="1.7"/>
        {sent ? <path d="M13 90H30M24 84L30 90 24 96" fill="none" stroke={ink} strokeWidth="2.5"/>
          : <rect x="15" y="85" width="11" height="11" rx="1" fill="none" stroke={ink} strokeWidth="2"/>}
        <text x="62" y="96" textAnchor="middle">{sent ? "Gitti" : "Kaldı"}</text>
      </g>;
    })}
  </svg>;
}
