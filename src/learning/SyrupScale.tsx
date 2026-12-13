import { sugarPerServing, type weighSyrup } from "./syrupMixer";

const ink = "#322a42";

function Jar({ x, name, mass, percent }: { x: number; name: string; mass: number; percent: number }) {
  return <g transform={"translate(" + x + " 0)"} data-jar={name}>
    <ellipse cx="0" cy="218" rx="74" ry="8" fill="#ddd4cb"/>
    <path d="M-45 38V47Q-67 52 -67 69V195Q-67 217 -46 217H46Q67 217 67 195V69Q67 52 45 47V38Z"
      fill="#fffdf9" stroke={ink} strokeWidth="2.5"/>
    <rect x="-50" y="30" width="100" height="12" rx="4" fill={name === "A" ? "#9ec9ce" : "#e9a05e"} stroke={ink} strokeWidth="2"/>
    {[-36,-24,-12,0,12,24,36].map(i => <path key={i} d={"M" + i + " 33v6"} stroke={ink} strokeWidth="1.5"/>)}
    <text y="22">{name} · %{percent}</text>
    {Array.from({ length: mass / 25 }, (_, tier) =>
      <g key={tier} transform={"translate(0 " + (200 - 19 * tier) + ")"}>
        <rect x="-59" y="-8.5" width="118" height="17" rx="8" fill="#e6f0f1"/>
        {[0,1,2,3,4].map(i => i * 20 < percent
          ? <path key={i} data-gram="sugar" transform={"translate(" + (i * 22 - 44) + " 0)"}
              d="M-8 0L0 -8L8 0L0 8Z" fill="#ffa445" stroke="#7e3618" strokeWidth="1.7"/>
          : <circle key={i} data-gram="water" cx={i * 22 - 44} cy="0" r="5.5" fill="#9bcddb" stroke="#205574" strokeWidth="1.7"/>)}
      </g>)}
    {!mass && <text y="143">Boş</text>}
    <text y="246">{mass} g</text>
  </g>;
}

export function SyrupScale({ row }: { row: ReturnType<typeof weighSyrup> }) {
  const { a, b, sugarA, sugarB, total, sugar, percent, result } = row;
  const label = "A şurubu " + a + " g, içinde " + sugarA + " g şeker. B şurubu " + b +
    " g, içinde " + sugarB + " g şeker. Toplam " + total + " g şurupta " + sugar + " g şeker. " + result;
  return <svg viewBox="0 0 340 334" role="img" aria-label={label} fill={ink}
    textAnchor="middle" fontWeight="700" fontSize="19">
    <rect width="340" height="334" rx="16" fill="#fcf6ee"/>
    <Jar x={85} name="A" mass={a} percent={100 * sugarPerServing.a / 25}/>
    <Jar x={255} name="B" mass={b} percent={100 * sugarPerServing.b / 25}/>
    <path d="M34 281H306" stroke={ink} strokeWidth="3"/>
    {Array.from({ length: 21 }, (_, i) => <g key={i} transform={"translate(" + (34 + i*13.6) + " 281)"}>
      <path d={i % 5 ? "M0 0v6" : "M0 0v13"} stroke={ink} strokeWidth="2"/>
      {i % 5 === 0 && <text y="36" fontSize="17">%{i + 20}</text>}
    </g>)}
    {percent !== null && <g transform={"translate(" + (34 + (percent - 20) * 13.6) + " 281)"} data-reading={percent}>
      <path d="M-10 -22H10L0 -3Z" fill="#e34e21" stroke={ink} strokeWidth="2"/>
    </g>}
  </svg>;
}
