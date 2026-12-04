import { uniformMotionAt, uniformMotionSolutionTitle, uniformMotionTitle, uniformTimes } from "../mebiUniformMotion";
import { ball, fmt, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

const signed = (value: number) => value < 0 ? `−${fmt(-value)}` : fmt(value);
const duration = uniformTimes.at(-1) ?? 4;

function equalTimeMarks(speed: number): El[] {
  const times = speed === 0 ? [0] : uniformTimes;
  const marks = times.flatMap((time, index) => {
    const { position } = uniformMotionAt(speed, time);
    const labelOffset = index % 2 === 0 ? .32 : 1.45;
    return [
      seg(v(position, .18), v(position, labelOffset - .06), { tone: "muted", thin: true }),
      seg(v(position, -.18), v(position, -labelOffset + .06), { tone: "muted", thin: true }),
      ball(v(position, 0), .14, "b"),
      txt(v(position, labelOffset), `${time} s`, "n", { tone: "ink", small: true }),
      txt(v(position, -labelOffset), `${signed(position)} m`, "s", { tone: "b", small: true }),
    ];
  });
  return [
    vec(v(-8.7, 0), v(8.7, 0), { tone: "ink", thin: true }),
    ...marks,
  ];
}

function graph(speed: number, quantity: "position" | "velocity"): El[] {
  const lineIsPosition = quantity === "position";
  const scale = lineIsPosition ? .36 : 1.44;
  const point = (time: number, value: number) => v(time, value * scale);
  const levels = lineIsPosition ? [-8, -4, 4, 8] : [-2, -1, 1, 2];
  const valueAt = (time: number) => uniformMotionAt(speed, time)[quantity];
  const elapsed = duration;
  const els: El[] = [
    vec(point(0, 0), point(4.9, 0), { tone: "ink", thin: true }),
    vec(v(0, -3.1), v(0, 3.1), { tone: "ink", thin: true }),
    txt(v(0, 3.16), lineIsPosition ? "x (m)" : "v (m/s)", "ne", { small: true }),
    txt(point(4.9, 0), "t (s)", "se", { small: true }),
  ];
  els.push(...levels.flatMap(value => [
    seg(point(-.08, value), point(.08, value), { tone: "ink", thin: true }),
    txt(point(-.1, value), signed(value), "w", { small: true }),
  ]));
  if (!lineIsPosition && speed !== 0) {
    els.push(poly([point(0, 0), point(elapsed, 0), point(elapsed, speed), point(0, speed)], { tone: "b", fill: "b", thin: true }));
  }
  els.push(seg(point(0, valueAt(0)), point(elapsed, valueAt(elapsed)), { tone: "a", bold: true }));
  els.push(...uniformTimes.slice(1).flatMap(time => [
    seg(point(time, 0), point(time, valueAt(time)), { tone: "muted", dash: true, thin: true }),
    txt(point(time, 0), String(time), speed < 0 ? "n" : "s", { small: true }),
    ball(point(time, valueAt(time)), .07, "a"),
  ]));
  return els;
}

function draw(speed: number, step: number) {
  const { position } = uniformMotionAt(speed, duration);
  return {
    els: step === 0 ? equalTimeMarks(speed) : graph(speed, step === 1 ? "position" : "velocity"),
    readout: [
      `Her saniye konum değişimi ${signed(speed)} m. Sabit hız ${signed(speed)} m/s.`,
      `Toplam ${duration} s. Yer değiştirme ${signed(position)} m, alınan yol ${fmt(Math.abs(position))} m.`,
    ],
  };
}

export const uniformMotionFigures = {
  [uniformMotionTitle]: {
    caption: "Hızı değiştir. Konum işaretlerini, doğrunun eğimini ve işaretli alanı aynı hareket için oku.",
    alt: "Eş zaman aralıklarındaki konumlar, doğrusal konum-zaman grafiği ve yatay hız-zaman grafiği üç görünümde.",
    steps: ["Konum işaretleri", "Konum–zaman", "Hız–zaman"],
    param: { label: "Sabit hız", min: -2, max: 2, step: 1, init: 2, unit: " m/s" },
    draw,
  },
  [uniformMotionSolutionTitle]: {
    caption: "Hız dört saniye boyunca −2 m/s. Eksenin altındaki dikdörtgen −8 m yer değiştirme verir.",
    alt: "Dört saniye boyunca hız eksenin altında, −2 m/s seviyesinde. Dört saniyelik negatif alan taralı.",
    draw: () => draw(-2, 2),
  },
} satisfies Record<string, FigureDef>;
