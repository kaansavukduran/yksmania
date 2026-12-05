import { cornerCriticalAngle, cornerIncidence, cornerReflectorSolutionTitle, cornerReflectorTitle, traceCornerReflector } from "../mebiCornerReflector";
import { circle, fmt, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

function project([x, y, z]: readonly number[]) {
  return v(2.9 * x - 2.6 * y - 2.7 * z, -0.5 * x - 1.8 * y + 4.7 * z);
}

const corner = project([0, 0, 0]);
const frontage = [project([1, 0, 0]), project([0, 1, 0]), project([0, 0, 1])] as const;
const marks = ["−", "+"];
const callouts = [v(-3.2, 0.15), v(1.6, 2.6), v(1.35, -1.55)];

function cornerDiagram(entryX: number, step: number) {
  const { entry, hits, exit, direction } = traceCornerReflector(entryX);
  const reflections = hits.slice(0, step + 1);
  const points = [
    project(entry.map(value => value + 0.44)),
    project(entry),
    ...reflections.map(({ point }) => project(point)),
    ...(step === 2 ? [project(exit), project(exit.map((value, axis) => value + 0.5 * direction[axis]))] : []),
  ];
  const els: El[] = [
    poly([...frontage], { tone: "b", fill: "b" }),
    ...frontage.map(point => seg(corner, point, { tone: "muted", dash: true, thin: true })),
    ...points.slice(1).map((point, index) => vec(points[index], point, { tone: "warn", bold: true })),
    ...reflections.flatMap(({ point, surface }, i) => {
      const position = project(point);
      const label = callouts[i];
      const end = v(label[0], label[1] + (i === 1 ? -0.3 : 0.3));
      return [
        seg(position, end, { tone: "muted", dash: true, thin: true }),
        circle(position, 0.09, { tone: "warn", fill: "warn" }),
        txt(label, `${i + 1}. ${surface} yüzü`, "c", { small: true, bold: true }),
      ];
    }),
    txt(v(-3.2, 3.25), "Gelen ışın", "c", { small: true, bold: true }),
    txt(v(0.6, 4.45), "Üç dik yüzey", "c", { tone: "b", small: true }),
    ...(step === 2 ? [
      seg(points[points.length - 1], v(-3.25, -0.95), { tone: "muted", thin: true }),
      txt(v(-3.25, -1.2), "Dönen ışın", "c", { small: true, bold: true }),
    ] : []),
    txt(v(-4.4, 5.2), " ", "c"),
    txt(v(3.65, -2.3), " ", "c"),
  ];
  return {
    els,
    readout: [
      `Geliş açısı ≈ ${fmt(cornerIncidence, 1)}°, sınır açısı ≈ ${fmt(cornerCriticalAngle, 1)}°.`,
      ...reflections.map(({ surface, direction: next }, i) => `${i + 1}. ${surface} yüzü: (${next.map(value => marks[Number(value > 0)]).join(", ")}).`),
      ...(step === 2 ? ["Çıkış ışını girişe paralel ve ters yönlüdür."] : []),
    ],
  };
}

const cornerReflectorFigure: FigureDef = {
  caption: "Sürgüyle giriş noktasını değiştir. Üç temasın yerini ve ışığın yönünü adım adım izle.",
  alt: "Köşe prizmasının üç boyutlu çizimi. Numaralar sırasıyla X, Y ve Z yüzlerindeki yansımaları gösterir. Altındaki liste ışının her adımda aldığı yönü verir.",
  steps: ["X yüzü", "Y yüzü", "Z yüzü ve çıkış"],
  param: { label: "Giriş noktasının X koordinatı", min: 0.12, max: 0.22, step: 0.02, init: 0.16, unit: " birim" },
  draw: cornerDiagram,
};

const cornerReflectorSolution: FigureDef = {
  caption: "Üç yüz, üç yön bileşenini ters çevirir.",
  alt: "Köşe prizmasında üç numaralı temas. Çıkış ve giriş ışınları ayrı hatlarda, paralel ve ters yönlü.",
  draw: () => cornerDiagram(0.16, 2),
};

export const cornerReflectorFigures = {
  [cornerReflectorTitle]: cornerReflectorFigure,
  [cornerReflectorSolutionTitle]: cornerReflectorSolution,
};
