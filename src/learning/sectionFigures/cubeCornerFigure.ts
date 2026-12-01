import { cubeArrangements, cubeCornerDistance } from "../cubeCornerDistances";
import { ball, seg, txt, type FigureDef, type Tone } from "./figureKit";
import { pad } from "./physicsFigures058Kit";
import { prism, proj } from "./solidKit";

const cubeTones = ["a", "b", "c"] as const satisfies readonly Tone[];

export const cubeCornerFigure: FigureDef = {
  caption: "Küpleri düz sıra veya L biçiminde birleştir. Kesikli çizgi, seçili P ve Q köşelerinin doğru uzaklığını gösterir. Küp ayrıtını değiştirip üç dik farkı karşılaştır.",
  alt: "Aynı boydaki üç küp, bir sıra veya L biçiminde. P ve Q farklı köşelerde işaretli. Kesikli hat ikisini birleştirir. Yatay, düşey ve derinlik farkları metin olarak okunabilir.",
  steps: cubeArrangements.map(({ label }) => label),
  param: { label: "Küp ayrıtı", min: 1, max: 3, step: 1, init: 2, unit: " birim", plain: true },
  draw: (side, step) => {
    const { model, p, q, dx, dy, dz, distanceSquared } = cubeCornerDistance(step, side);
    const start = proj(p), end = proj(q);
    const cubes = [...model.bases].sort(([x1, z1], [x2, z2]) => z2 - z1 || x1 - x2);
    const drawings = cubes.flatMap(([column, depth], index) => {
      const x = column * side, z = depth * side;
      const color = cubeTones[index];
      return prism([[x, z], [x + side, z], [x + side, z + side], [x, z + side]], side, {
        tone: color, fills: { 1: color, 2: color, 3: color },
      }).els;
    });
    const length = Math.sqrt(distanceSquared);
    return {
      els: [
        ...drawings,
        seg(start, end, { tone: "ink", bold: true, dash: true }),
        ball(start, 0.105, "ink"), ball(end, 0.105, "ink"),
        txt(start, "P", "sw", { small: true, bold: true }),
        txt(end, "Q", "ne", { small: true, bold: true }),
        ...pad(-1.25, 5.8, 11.7, -1.3),
      ],
      readout: [
        `Yatay ${dx}, düşey ${dy}, derinlik ${dz} birim.`,
        `Uzaklık karesi ${dx}² + ${dy}² + ${dz}² = ${distanceSquared}.`,
        Number.isInteger(length) ? `P ile Q arası ${length} birim.` : `P ile Q arası √${distanceSquared} birim.`,
      ],
    };
  },
};
