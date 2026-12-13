import { signedText, type readBlocks } from "./signedBlocks";

type Row = ReturnType<typeof readBlocks>;

function Unit({ x, y, positive, alone }: { x: number; y: number; positive: boolean; alone: boolean }) {
  return <g transform={"translate(" + x + " " + y + ")"} stroke="#223042" strokeWidth="1.2" strokeLinejoin="round"
    data-unit={positive ? 1 : -1}>
    <path fill={positive ? "#287469" : "#a54d2f"} d="M-8 6h14l3-3V-7H-6l-2 2Z"/>
    <rect x="-8" y="-5" width="14" height="11" rx="1" fill={positive ? "#8ddeca" : "#ffb481"}/>
    <path d={positive ? "M-5 .5H3M-1-3V4" : "M-5 .5H3"} strokeWidth="1.8"/>
    {alone && <circle r="10" fill="none" strokeWidth="1.6"/>}
  </g>;
}

export function SignedBlockStage({ row }: { row: Row }) {
  const x = (i: number) => 170 + (i - (row.blocks.length - 1) / 2) * 47;
  const positive = Math.ceil(Math.max(0, row.blocks.at(-1)!.n) / 2);
  const negative = Math.ceil(Math.max(0, -row.blocks[0].n) / 2);
  const zero = 108 + (positive - negative) * 8;
  return <svg className="signed-block-stage" viewBox="0 0 340 246" role="img" aria-label={row.description}
    fontSize="15" textAnchor="middle" fontWeight="700" fill="#1e2c41">
    <rect width="340" height="246" fill="#f5f1e7" rx="10"/>
    <path d={"M9 " + zero + "H331"} stroke="#536377" strokeWidth="2"/>
    {row.blocks.map(({ n, pairs, odd }, i) => <g key={n} transform={"translate(" + x(i) + " 0)"}>
      <text y="25" fontSize="19">{signedText(n)}</text>
      <g className="signed-stack">
        {Array.from({ length: pairs }, (_, k) => <g key={k}>
          {[-9,9].map(dx => <Unit key={dx} x={dx} y={zero - Math.sign(n)*(12 + 16*k)} positive={n > 0} alone={false}/>)}
        </g>)}
        {odd && <Unit x={0} y={zero - Math.sign(n)*(12 + 16*pairs)} positive={n > 0} alone/>}
        {n === 0 && <circle cy={zero} r="6" stroke="#526076" fill="#f5f1e7" strokeWidth="2"/>}
      </g>
      <text y="198">{odd ? "Tek" : "Çift"}</text>
    </g>)}
    {row.oddIndexes.map((index, j, all) => {
      if (j % 2) return null;
      const other = all[j+1];
      if (other === undefined) return <g key={index}>
        <circle cx={x(index)} cy="218" r="12" fill="#f7cb66" stroke="#263849"/>
        <text x={x(index)} y="223">{row.blocks[index].n > 0 ? "+1" : "−1"}</text>
      </g>;
      const pair = Math.sign(row.blocks[index].n) + Math.sign(row.blocks[other].n);
      return <g key={index}>
        <path d={"M" + x(index) + " 205v9H" + x(other) + "v-9"} stroke="#334960" strokeWidth="2" fill="none"/>
        <text x={(x(index)+x(other))/2} y="234">{signedText(pair)}</text>
      </g>;
    })}
  </svg>;
}
