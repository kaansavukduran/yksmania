import { conjugate, persons, slot } from "./verbDial";

function wedge(inner: number, outer: number) {
  const y = (r: number) => -Math.sqrt(3) * r / 2;
  return `M${-outer / 2} ${y(outer)} A${outer} ${outer} 0 0 1 ${outer / 2} ${y(outer)}
    L${inner / 2} ${y(inner)} A${inner} ${inner} 0 0 0 ${-inner / 2} ${y(inner)} Z`;
}

const rotate = (steps: number) => ({ transform: `rotate(${steps * 60}deg)` });

type Props = {
  mood: number;
  person: number;
  choose?: (wheel: "mood" | "person", index: number) => void;
};

export function VerbWheels({ mood, person, choose }: Props) {
  const active = conjugate(mood, person);
  return <svg viewBox="0 0 340 340" role="img" className="verb-wheels"
    aria-label={`Yukarıdaki dilimler kökten dışa doğru okunur. ${active.analysis}, ${active.mood.label}, ${active.person.label} kişi.`}>
    <g transform="translate(170 170)">
      <circle r="164" fill="#423427" stroke="#d0a36b" strokeWidth="3" />
      <circle r="159" fill="#f3c77d" />
      {(["mood", "person"] as const).map(wheel => {
        const inner = wheel === "mood";
        const turn = inner ? mood : person;
        const shape = inner ? wedge(38, 94) : wedge(97, 156);
        return <g key={wheel} className="verb-spin" data-wheel={wheel} style={rotate(-turn)}>
          {persons.map((p, index) => {
            // Suffixes sit below their pronouns. On the two upper diagonals
            // that puts the longer endings closer to the inner rim.
            const diagonal = slot(index - turn);
            const radius = inner ? 66 : diagonal === 1 || diagonal === 5 ? 128 : 124;
            const selected = slot(turn) === index;
            const form = inner ? conjugate(index, person) : conjugate(mood, index);
            const ending = form.ending ? (form.link ? "-y-" : "-") + form.ending : "∅";
            return <g key={index} transform={`rotate(${index * 60})`} data-selected={selected}
              onClick={choose && (() => choose(wheel, index))}>
              <path d={shape} stroke="#322f2a" strokeWidth="1.8"
                fill={selected ? "#ffdc89" : inner ? "#13545b" : "#25354b"} />
              <g transform={`translate(0 ${-radius})`}>
                <g className="verb-spin" style={rotate(turn - index)} textAnchor="middle"
                  fill={selected ? "#251a0e" : "#ffffff"}>
                  {!inner && <text y="-6" fontSize="17">{p.pronoun}</text>}
                  <text y={inner ? 6 : 15} fontWeight="700" fontSize={inner ? 17 : ending.length > 4 ? 16 : 19}>
                    {inner ? "-" + form.suffix : ending}
                  </text>
                </g>
              </g>
            </g>;
          })}
        </g>;
      })}
      <circle r="36" fill="#fff1d3" stroke="#533f2b" strokeWidth="2" />
      <text textAnchor="middle" fill="#362715" y="7" fontSize="24" fontWeight="700">yaz</text>
      <path d="M-12 -167H12L0 -149Z" fill="#f38041" stroke="#402c1a" strokeWidth="2" />
      <g fill="none" stroke="#402c1a" strokeWidth="3">
        <path d="M-7 -97L0 -103L7 -97" />
        <path d="M-7 -38L0 -44L7 -38" />
      </g>
    </g>
  </svg>;
}
