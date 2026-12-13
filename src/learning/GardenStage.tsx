import type { inspectGarden } from "./gardenScope";

function Flower({ rose = false }: { rose?: boolean }) {
  return <g strokeWidth="1.5" stroke="#35563d" strokeLinecap="round" strokeLinejoin="round">
    <path fill="#6da967" d="M0 9V32Q-12 30-14 19Q-5 19 0 30Q2 21 13 19Q10 29 0 32Z"/>
    {rose ? <g stroke="#77303c">
      <path fill="#e76367" d="M-12-1Q-9-5-4-4Q3-10 9-3Q18-3 13 9Q14 17 4 17Q-6 23-10 13Q-19 12-12-1Z"/>
      <path fill="#fb9389" d="M-10 1Q8-2 7 13Q14 9 11-2Q5-3 3 1Q-1 11-10 1Z"/>
      <path d="M-8 8Q0 15 5 6" stroke="#7c3141" fill="none"/>
    </g> : <path fill="#ffbf59" stroke="#805138" d="M-13-4Q-7-2-6 1L0-6 6 1 13-4Q18 18 0 18T-13-4Z"/>}
  </g>;
}

function Water({ active }: { active: boolean }) {
  if (!active) return <path d="M-11 0H11" stroke="#51616c" strokeWidth="4" strokeLinecap="round"/>;
  return <g strokeLinejoin="round">
    <g transform="translate(-8 -5) rotate(18)" stroke="#1d465d" strokeWidth="1.7">
      <path d="M-12-7q-19-4-14 7t14 8M-10-7q7-15 17 0" strokeWidth="3" fill="none"/>
      <path d="M8 4l14-11 4 4-15 15Z" fill="#589bb0"/>
      <path d="M-14-8h26l2 20h-29Z" fill="#67b2c6"/>
      <path d="M-7-6v16M-1-6v16M5-6v16" stroke="#b2e4e5" strokeWidth="2"/>
      <path d="M20-7l5-5 6 9-6 2Z" fill="#ffcb76"/>
    </g>
    {[22,29,36].map((x, i) => <path key={x} transform={"translate(" + x + " " + (i === 1 ? 10 : 6) + ")"}
      d="M0 0Q-6 9 0 9Q5 9 0 0Z" fill="#2177a0"/>)}
  </g>;
}

export function GardenStage({ record }: { record: ReturnType<typeof inspectGarden> }) {
  const { focus, cells } = record;
  return <svg className="garden-stage" viewBox="0 0 320 255" role="img" aria-label={record.description}
    textAnchor="middle" fontSize="16" fontWeight="700" fill="#1c313b">
    <rect width="320" height="255" rx="10" fill="#f5f0e2"/>
    <g transform="translate(134 15)"><Flower rose/></g>
    <g transform="translate(254 15)"><Flower/></g>
    <text x="134" y="67">Güller</text>
    <text x="254" y="67">Laleler</text>
    <text x="35" y="123">Ece</text>
    <text x="35" y="209">Can</text>
    {cells.map((cell, i) => <g key={i} transform={"translate(" + (134 + i%2 * 120) + " " + (116 + Math.floor(i/2) * 86) + ")"}
      data-checked={cell.relevant} data-water={cell.watered}>
      <rect x="-55" y="-36" width="110" height="76" rx="6" fill={cell.relevant ? "#ffdfb2" : "#fffdf6"}/>
      <g transform="translate(0 -9)"><Water active={cell.watered}/></g>
      <text y="31">{cell.watered ? "Suladı" : "Sulamadı"}</text>
    </g>)}
    <rect className="garden-focus" x={focus === "flowers" ? 7 : 74} y={focus === "people" ? 5 : 75}
      width={focus === "flowers" ? 307 : 120} height={focus === "people" ? 242 : 86}
      rx="8" stroke="#91401d" strokeWidth="3" fill="none"/>
  </svg>;
}
