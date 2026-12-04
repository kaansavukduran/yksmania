import "./physicsFiguresSignedAcceleration.css";
import { acceleratedMotionAt, accelerationModes, accelerationTimes, signedAccelerationGraphTitle, signedAccelerationSolutionTitle, signedAccelerationTitle } from "../mebiSignedAcceleration";
import { ball, fmt, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

const signed = (value: number) => value < 0 ? `−${fmt(-value, 2)}` : fmt(value, 2);
const modes = accelerationModes.map(item => item.name);
const param = { label: "Zaman", min: 0, max: 3, step: .25, init: 1, unit: " s" };

function readout(time: number, mode: number) {
  const { position, velocity, acceleration, velocityChange } = acceleratedMotionAt(mode, time);
  return [
    `${fmt(time, 2)} s. Konum ${signed(position)} m. Hız ${signed(velocity)} m/s.`,
    `İvme ${signed(acceleration)} m/s². Başlangıçtan hız değişimi ${signed(velocityChange)} m/s.`,
  ];
}

function pathFrame(time: number, mode: number) {
  const scale = .56;
  const points = accelerationTimes.map(t => acceleratedMotionAt(mode, t).position);
  const { position, velocity } = acceleratedMotionAt(mode, time);
  const begin = Math.min(...points) * scale - 1.4;
  const finish = Math.max(...points) * scale + 1.4;
  const marks = points.flatMap((x, i) => [
    ball(v(x*scale, 0), .1, "muted"),
    txt(v(x*scale, i%2 === 0 ? -.35 : -.78), `${i} s`, "c", { small: true }),
  ]);
  const els = [
    vec(v(begin, 0), v(finish, 0), { tone: "ink" }),
    ...marks,
    ball(v(position * scale, 0), .16, "a"),
    txt(v(0, 1.35), `v = ${signed(velocity)} m/s`, "c", { bold: true }),
  ];
  if (velocity) els.push(vec(v(position * scale, .52), v(position * scale + velocity * .2, .52), { tone: "a", bold: true }));
  return { els, readout: readout(time, mode) };
}

function graphFrame(time: number, mode: number) {
  const { acceleration } = accelerationModes[mode];
  const velocity = (t: number) => acceleratedMotionAt(mode, t).velocity;
  const graph = (name: string, unit: string, origin: number, extent: number, factor: number, tick: number, values: (t: number) => number, area: boolean): El[] => {
    const point = (t: number, value: number) => v(t * 1.55, origin + value * factor);
    const els: El[] = [
      vec(point(0, 0), point(3.5, 0), { tone: "ink", thin: true }),
      vec(point(0, -extent), point(0, extent), { tone: "ink", thin: true }),
      txt(point(.36, extent), `${name} (${unit})`, "e", { small: true }),
      txt(point(3.5, 0), "t (s)", "se", { small: true }),
      txt(point(3, 0), "3", values(3) < 0 ? "n" : "s", { small: true }),
      ...[-tick, 0, tick].flatMap(value => [
        seg(point(-.06, value), point(.06, value), { tone: "ink", thin: true }),
        txt(point(-.08, value), signed(value), "w", { small: true }),
      ]),
      seg(point(0, values(0)), point(3, values(3)), { tone: "b", bold: true }),
    ];
    if (area && time > 0 && acceleration) {
      els.push(poly([point(0, 0), point(time, 0), point(time, acceleration), point(0, acceleration)], { tone: "c", fill: "c", thin: true }));
    }
    els.push(ball(point(time, values(time)), .11, "a"));
    return els;
  };
  return {
    els: [
      ...graph("Hız", "m/s", 2, 7.2, .26, 6, velocity, false),
      ...graph("İvme", "m/s²", -2.5, 3.3, .57, 2, () => acceleration, true),
    ],
    readout: readout(time, mode),
  };
}

export const signedAccelerationFigures = {
  [signedAccelerationTitle]: {
    caption: "Hareketi seç. Eşit saniyelerdeki konumları ve hız okunu karşılaştır.",
    alt: "Cismin birer saniye arayla bulunduğu konumlar ve seçili andaki hız oku.",
    steps: modes, param, draw: pathFrame,
  },
  [signedAccelerationGraphTitle]: {
    caption: "Aynı anda üstteki hız noktasını ve alttaki ivme alanını oku. Birimleri ayrı tut.",
    alt: "Aynı hareketin üstte hız-zaman, altta ivme-zaman grafiği. İvme grafiğinin seçili alanı işaretli hız değişimini gösterir.",
    steps: modes, param, draw: graphFrame,
  },
  [signedAccelerationSolutionTitle]: {
    caption: "Üç saniye boyunca +2 m/s² ivme, hızda +6 m/s değişim sağlar. Hız 0’a yaklaşırken sürat azalır.",
    alt: "Hız çizgisi −6 m/s’den sıfıra yükselir. İvme grafiğinde sıfırın üstünde sabit +2 m/s² alanı var.",
    draw: () => graphFrame(3, 3),
  },
} satisfies Record<string, FigureDef>;
