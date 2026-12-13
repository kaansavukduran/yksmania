import { beacon, coordinate, type BeaconView } from "./beaconRay";

const grid = [0, 1, 2, 3, 4];
const x = (n: number) => 82 + 52 * n;
const y = (n: number) => 276 - 52 * n;
const frame = (p: BeaconView["A"]) => `translate(${x(p.x)} ${y(p.y)})`;

export function BeaconMap({ view }: { view: BeaconView }) {
  const { A, B, start, end, path, ab, angle } = view;
  const heading = Math.atan2(A.y - B.y, B.x - A.x);
  const degrees = heading * 180 / Math.PI;
  const side = (B.x - A.x) * (A.y - beacon.y) - (A.y - B.y) * (beacon.x - A.x);
  const arc = (direction: number) => `${18 * Math.cos(direction)} ${18 * Math.sin(direction)}`;
  const arrow = (p: typeof A, d: number) => <path data-tip="" d="M0 0L-16-8L-13 0L-16 8Z"
    transform={frame(p) + " rotate(" + d + ")"} fill="#112e4e" />;
  return <svg className="beacon-map" viewBox="0 0 350 357" role="img"
    aria-label={`A ${coordinate(A)}, B ${coordinate(B)}, F ${coordinate(beacon)}. ${view.outcome} ${view.explanation}`}>
    <rect x="29" y="15" width="314" height="314" rx="14" fill="#d8f0eb" stroke="#28516b" strokeWidth="2" />
    <path d="M30 109Q54 108 55 76Q55 50 95 42Q141 39 148 16H44Q30 16 30 30Z" fill="#ebd3a3" />
    <path d="M342 249Q300 233 306 271Q307 300 260 300Q238 301 224 328H328Q342 328 342 314Z" fill="#ebd3a3" />
    {grid.map(v => <g key={v} fontSize="17" fill="currentColor" textAnchor="middle" fontWeight="700">
      <line x1={x(v)} x2={x(v)} y1="16" y2="328" stroke="#84abae" />
      <line x1="30" x2="342" y1={y(v)} y2={y(v)} stroke="#84abae" />
      <text x={x(v)} y="349">{v}</text><text x="13" y={y(v)+6}>{v}</text>
      {grid.map(w => <circle key={w} cx={x(v)} cy={y(w)} r="2.4" fill="#456a79" />)}
    </g>)}
    <g transform={frame(beacon)} stroke="#875324" strokeWidth="2">
      {grid.concat([5,6,7]).map(i => <line key={i} x1="0" x2="0" y1="-19" y2="-25" transform={`rotate(${45*i})`} />)}
      <circle r="16" fill="#ffcf64" />
      <path d="M-7 11L-4-5H4L7 11Z" fill="#fff3d8" />
      <path d="M-8-5L0-12L8-5Z" fill="#c24329" />
      <line x1="-5" x2="5" y1="4" y2="4" stroke="#c24329" strokeWidth="4" />
    </g>
    {angle !== null && angle > 0 && angle < 180 && <>
      <line x1={x(A.x)} y1={y(A.y)} x2={x(beacon.x)} y2={y(beacon.y)} stroke="#6b467f" strokeDasharray="5 5" strokeWidth="2" />
      <path transform={frame(A)} d={`M${arc(heading)}A18 18 0 0 ${side > 0 ? 1 : 0} ${arc(Math.atan2(A.y-beacon.y, beacon.x-A.x))}`}
        fill="none" stroke="#773985" strokeWidth="3" />
    </>}
    {ab > 0 && <>
      <line data-extent="" x1={x(start.x)} y1={y(start.y)} x2={x(end.x)} y2={y(end.y)} stroke="#112e4e" strokeWidth="4" />
      {path === "line" && arrow(start, degrees + 180)}
      {path !== "segment" && arrow(end, degrees)}
    </>}
    <circle cx={x(beacon.x)} cy={y(beacon.y)} r="4" fill="#3c2208" />
    <rect data-point="B" transform={frame(B)} x="-10" y="-10" width="20" height="20" fill="#cf502c" stroke="#632614" strokeWidth="2" />
    <circle data-point="A" cx={x(A.x)} cy={y(A.y)} r="8" stroke="#103257" strokeWidth="2" fill="#237fcb" />
  </svg>;
}
