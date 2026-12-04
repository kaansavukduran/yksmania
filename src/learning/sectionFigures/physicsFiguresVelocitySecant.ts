import { intervalVelocity, plottedPosition, velocitySecantSolutionTitle, velocitySecantTitle, velocityStartTimes } from "../mebiAverageVelocity";
import { ball, fmt, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

const point = (time: number, position: number) => v(time, position * .62);
const trajectory = Array.from({ length: 97 }, (_, i) => {
  const time = 1 + i / 16;
  return point(time, plottedPosition(time));
});
const signed = (value: number) => value < 0 ? `−${fmt(-value, 2)}` : fmt(value, 2);

function draw(endTime: number, step: number) {
  const startTime = velocityStartTimes[step];
  const { startPosition, endPosition, elapsed, change, velocity } = intervalVelocity(startTime, endTime);
  const start = point(startTime, startPosition);
  const finish = point(endTime, endPosition);
  const corner = point(endTime, startPosition);
  const els: El[] = [
    vec(point(0, 0), point(7.75, 0), { tone: "ink", thin: true }),
    vec(point(0, 0), point(0, 8.8), { tone: "ink", thin: true }),
    txt(point(0, 8.8), "Konum (m)", "ne", { small: true }),
    txt(point(7.75, 0), "t (s)", "se", { small: true }),
    ...[2, 4, 6, 8].flatMap(position => [
      seg(point(-.09, position), point(.09, position), { tone: "ink", thin: true }),
      txt(point(-.12, position), fmt(position), "w", { small: true }),
    ]),
    poly(trajectory, { tone: "ink", open: true }),
    seg(start, corner, { tone: "b", dash: true }),
    seg(corner, finish, { tone: "c", dash: true }),
    seg(start, finish, { tone: "a", bold: true }),
    seg(point(startTime, 0), start, { tone: "muted", dash: true, thin: true }),
    seg(point(endTime, 0), finish, { tone: "muted", dash: true, thin: true }),
    ball(start, .13, "a"),
    ball(finish, .13, "a"),
    txt(start, "A", "nw", { bold: true }),
    txt(finish, "B", "ne", { bold: true }),
    txt(point(startTime, 0), fmt(startTime), "s", { small: true }),
    txt(point(endTime, 0), fmt(endTime), "s", { small: true }),
  ];
  return {
    els,
    readout: [
      `A: ${fmt(startTime)} s, ${fmt(startPosition)} m. B: ${fmt(endTime)} s, ${fmt(endPosition)} m.`,
      `Yatay fark Δt = ${fmt(elapsed)} s. Düşey fark Δx = ${signed(change)} m.`,
      `Kiriş eğimi ve ortalama hız ${signed(velocity)} m/s.`,
    ],
  };
}

export const velocitySecantFigures = {
  [velocitySecantTitle]: {
    caption: "A’nın zamanını seç. B’nin zamanını değiştirerek iki nokta arasındaki kirişin eğimini karşılaştır.",
    alt: "Konum-zaman eğrisi ve üzerindeki A ile B’yi bağlayan kiriş. Yatay ve düşey farklar kesik çizgilerle gösterilir.",
    steps: ["A = 1 s", "A = 3 s"],
    param: { label: "B zamanı", min: 4, max: 7, step: 1, init: 5, unit: " s" },
    draw,
  },
  [velocitySecantSolutionTitle]: {
    caption: "3 s’den 5 s’ye konum 6 m’den 4 m’ye iner. Kiriş eğimi −1 m/s.",
    alt: "İki konumu birleştiren kiriş sağa doğru alçalıyor. Yatay fark 2 s, düşey fark −2 m.",
    draw: () => draw(5, 1),
  },
} satisfies Record<string, FigureDef>;
