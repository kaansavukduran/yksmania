import { evidence, type readSupports } from "./supportClips";

type Reading = ReturnType<typeof readSupports>;

// Front elevation, with the depth of a metal edge receding up and to the right.
function Edge({ x, y, w, h, d = 4 }: { x: number; y: number; w: number; h: number; d?: number }) {
  return <g transform={`translate(${x} ${y})`} stroke="#303440" strokeWidth=".8" strokeLinejoin="round">
    <path d={`M0 0l${d} -${d}h${w}l-${d} ${d}Z`} fill="#dee4eb" />
    <path d={`M${w} 0l${d} -${d}v${h}l-${d} ${d}Z`} fill="#50596b" />
    <rect width={w} height={h} rx="1" fill="#909daf" />
    <path d={`M0 1.5h${w}`} stroke="#c6d1dc" />
  </g>;
}

function Screw({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}>
    <circle r="3.3" fill="#e7edf5" stroke="#3e465b" strokeWidth="1.2" />
    <path d="M-1.9 1.9L1.9 -1.9" stroke="#50596b" strokeWidth="1.8" />
  </g>;
}

function Frame() {
  return <>
    <ellipse cx="201" cy="196" rx="193" ry="9" fill="#131722" opacity=".3" />
    {[20, 338].map(x => <g key={x}>
      <rect x={x} y="186" width="42" height="13" rx="3" fill="#32394a" />
      <rect x={x} y="196" width="42" height="3" rx="1" fill="#161a23" />
    </g>)}
    <Edge x={8} y={179} w={380} h={13} d={9} />
    {[19, 363].map(x => <g key={x}>
      <Edge x={x} y={34} w={15} h={141} />
      <rect x={x+4} y="38" width="6" height="132" fill="#566073" />
      <Edge x={x-5} y={168} w={25} h={9} d={2} />
      <Screw x={x+7} y={185} />
    </g>)}
    {[39, 211].map(x => <g key={x}>
      {[x+3,x+135].map(rail => <g key={rail}>
        <Edge x={rail} y={37} w={9} h={132} d={2} />
        <rect x={rail+2} y="43" width="4" height="126" fill="#394256" />
        <Screw x={rail+4} y={51} />
      </g>)}
      <Edge x={x-3} y={173} w={154} h={5} d={5} />
      <rect x={x} y="169" width="148" height="4" rx="1" fill="#3d465b" />
    </g>)}
    <Edge x={13} y={20} w={371} h={19} d={7} />
    <rect x="30" y="26" width="339" height="7" rx="1" fill="#414858" />
    <Screw x={21} y={29} /><Screw x={376} y={29} />
  </>;
}

export function SupportRack({ reading }: { reading: Reading }) {
  return <svg className="support-rack" role="img" aria-label={reading.description} viewBox="0 0 404 207">
    <Frame />
    {reading.plates.map((plate, index) =>
      <g key={plate.key} transform={`translate(${39+172*index} 0)`}>
        <g className="support-plate" data-held={plate.clips.length}>
          <Edge x={0} y={76} w={148} h={48} d={3} />
          <rect x="9" y="81" width="130" height="37" rx="3" fill={plate.clips.length ? "#ffca99" : "#e2e7ed"} stroke="#454e60" />
          <Screw x={5} y={100} /><Screw x={143} y={100} />
          <text x="74" y="108" textAnchor="middle" fill="#212633" fontSize="24" fontWeight="700">{plate.short}</text>
        </g>
      </g>)}
    {evidence.map(({ id }, index) => {
      const holding = reading.kept.some(s => s.id === id);
      return <g key={id} transform={`translate(${[76, 148, 285][index]} 0)`} data-clip={id}>
        <rect x="-13" y="19" width="26" height="22" rx="2" fill="#343e51" />
        <rect className="support-tongue" data-up={!holding} x="-6" y="37" width="12" height="41" rx="1" fill="#c0c9d6" stroke="#303440" />
        <Edge x={-21} y={11} w={42} h={36} d={4} />
        <rect x="-18" y="14" width="36" height="30" rx="3" fill={holding ? "#ffca99" : "#e2e7ed"} stroke="#414858" />
        <text x="0" y="37" textAnchor="middle" fill="#212633" fontSize="23" fontWeight="700">{id}</text>
        <g className="support-catch" data-up={!holding}>
          <Edge x={-13} y={69} w={26} h={12} d={2} />
          <Screw x={0} y={75} />
          {[-10, -7, 7, 10].map(x => <path key={x} d={`M${x} 69v12`} stroke="#50596b" />)}
        </g>
      </g>;
    })}
  </svg>;
}
