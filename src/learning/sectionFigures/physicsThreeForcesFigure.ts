import "./physicsThreeForcesFigure.css";
import { forceModelTime, forceMultipliers, forceSlopeSolutionTitle, forceSlopeTitle, threeForcesAt, threeForcesTitle } from "../mebiThreeForces";
import { ball, fmt, poly, seg, txt, v, vec, type FigureDef, type Tone } from "./figureKit";

const tones = ["a", "b", "c"] satisfies Tone[];

function motion(time: number) {
  return {
    els: forceMultipliers.flatMap((_, index) => {
      const row = 2.35 - index * 1.42;
      const { force, displacement } = threeForcesAt(index, time);
      const x = displacement * .82;
      const tone = tones[index];
      return [
        seg(v(-1.95, row), v(5.3, row), { tone: "muted" }),
        ball(v(x, row + .25), .15, tone),
        vec(v(x, row + .68), v(x + force * .21, row + .68), { tone, bold: true }),
        txt(v(-.94, row + .43), `${force} N`, "c", { small: true }),
      ];
    }),
    readout: forceMultipliers.map((_, index) => {
      const { force, acceleration, displacement } = threeForcesAt(index, time);
      return `${force} N. İvme ${acceleration} m/s². ${fmt(time, 2)} s sonunda yer değiştirme ${fmt(displacement, 2)} m.`;
    }),
  };
}

function graph(step: number, solution = false) {
  const point = (a: number, f: number) => v(a * 1.25, f * .48);
  const high = threeForcesAt(step, 0);
  const low = solution ? threeForcesAt(0, 0) : { acceleration: 0, force: 0 };
  return {
    els: [
      vec(point(0, 0), point(3.8, 0), { tone: "ink" }),
      vec(point(0, 0), point(0, 7.4), { tone: "ink" }),
      txt(point(.15, 7.2), "Net kuvvet (N)", "e", { small: true }),
      txt(point(2.65, -1.25), "İvme (m/s²)", "c", { small: true }),
      poly([point(low.acceleration, low.force), point(high.acceleration, low.force), point(high.acceleration, high.force)], { tone: "c", fill: "c", thin: true }),
      seg(point(0, 0), point(3, 6), { tone: "b", bold: true }),
      ...forceMultipliers.flatMap((a) => [
        txt(point(a, -.54), String(a), "c", { small: true }),
        txt(point(.22, 2 * a), String(2 * a), "e", { small: true }),
        ball(point(a, 2 * a), .09, "a"),
      ]),
    ],
    readout: [`Kuvvet farkı ${high.force - low.force} N. İvme farkı ${high.acceleration - low.acceleration} m/s². Eğim 2 kg.`],
  };
}

export const threeForcesFigures = {
  [threeForcesTitle]: {
    caption: "Süreyi seç. Üç aynı kutu, aldıkları farklı net kuvvetler altında aynı başlangıçtan ayrılır.",
    alt: "Üç yatay yol, 2 N, 4 N ve 6 N etiketli üç kutu ve sağa doğru orantılı kuvvet okları.",
    param: forceModelTime,
    draw: motion,
  },
  [forceSlopeTitle]: {
    caption: "Noktayı değiştir. Düşey kuvvet farkı ile yatay ivme farkının oranına bak.",
    alt: "Kuvvet-ivme doğrusunda 1, 2 ve 3 metre bölü saniye kare için 2, 4 ve 6 newton noktaları.",
    steps: ["2 N noktasını ölç", "4 N noktasını ölç", "6 N noktasını ölç"],
    draw: (_time, step) => graph(step),
  },
  [forceSlopeSolutionTitle]: {
    caption: "1’den 3 m/s²’ye geçerken kuvvet 2’den 6 N’a çıkar. Eğim 2 kg.",
    alt: "Kuvvet-ivme doğrusu üzerinde düşey fark 4 N, yatay fark 2 metre bölü saniye kare.",
    draw: () => graph(2, true),
  },
} satisfies Record<string, FigureDef>;
