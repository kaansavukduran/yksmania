import { surfaceAngles, surfaceForceSolutionTitle, surfaceForceTitle, verticalSurfaceForce } from "../mebiSurfaceObservation";
import { fmt, poly, rad, seg, txt, v, vec, type FigureDef } from "./figureKit";

function surfaceFrame(angle: number) {
  const slope = Math.tan(rad(angle));
  const end = 3.6;
  const edge = .7;
  const span = end - edge;
  const rise = (dx: number) => slope * dx * (1 - dx / (2 * span));
  const right = Array.from({ length: 13 }, (_, i) => {
    const dx = span * i / 12;
    return v(edge + dx, rise(dx));
  });
  const left = right.map(([x, y]) => v(-x, y)).reverse();
  const arrowX = Math.cos(rad(angle)) * 1.55;
  const arrowY = Math.sin(rad(angle)) * 1.55;
  return {
    els: [
      poly([...left, ...right, v(end, -1.3), v(-end, -1.3)], { tone: "b", fill: "b" }),
      poly([v(-edge, -.38), v(edge, -.38), v(edge, .38), v(-edge, .38)], { tone: "ink", fill: "muted" }),
      txt(v(0, -.83), "Su", "c", { bold: true }),
      txt(v(0, .77), "Ataş", "c", { bold: true }),
      seg(v(-2.88, 0), v(-edge, 0), { tone: "ink", dash: true }),
      seg(v(edge, 0), v(2.88, 0), { tone: "ink", dash: true }),
      vec(v(-edge, 0), v(-edge - arrowX, arrowY), { tone: "c", bold: true }),
      vec(v(edge, 0), v(edge + arrowX, arrowY), { tone: "c", bold: true }),
      txt(v(-2.3, -.43), `${angle}°`, "c", { bold: true }),
      txt(v(2.3, -.43), `${angle}°`, "c", { bold: true }),
    ],
    readout: [
      `Yüzeyin yatayla açısı ${angle}°. İki kenarın toplam düşey kuvveti yaklaşık ${fmt(verticalSurfaceForce(angle) * 1000, 3)} mN.`,
      "Oklar temas noktasında sıvı yüzeyine teğet. Yatay bileşenler zıt, düşey bileşenler yukarı yönlü.",
    ],
  };
}

export const surfaceForceFigures = {
  [surfaceForceTitle]: {
    caption: "Yüzeyin eğimini değiştir. İki temas noktasındaki okların yatay ve düşey yönlerini karşılaştır.",
    alt: "Ataş kesiti iki yandan su yüzeyiyle temas ediyor. İki yüzey gerilimi oku, temas noktalarından yukarı ve dışarı doğru gidiyor.",
    steps: surfaceAngles.map(angle => `${angle}°`),
    draw: (_value, step) => surfaceFrame(surfaceAngles[step]),
  },
  [surfaceForceSolutionTitle]: {
    caption: "İki simetrik kenarda 30°’lik teğetler toplam 1,8 mN yukarı kuvvet verir.",
    alt: "Ataşın iki yanında yatayla 30° yapan birer yüzey gerilimi oku var.",
    draw: () => surfaceFrame(30),
  },
} satisfies Record<string, FigureDef>;
