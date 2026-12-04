import { sourceVectorArrows, vectorRelations, vectorRelationsTitle, vectorResultantSolutionTitle, vectorResultantTitle, vectorSumCases } from "../mebiVectorRelations";
import { poly, seg, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

const arrowNames = Object.keys(sourceVectorArrows) as (keyof typeof sourceVectorArrows)[];
const relationFigure: FigureDef = {
  caption: "Her birim kareyi aynı ölçekte oku. Seçili adımda iki ok koyulaşır. Başlangıç noktası, okun bileşenlerinden ayrı bilgidir.",
  alt: "Kareli zeminde sağa giden a ile b, aşağı giden c ve sola giden d ile e okları. Seçilen iki okun uzunluk ve yönü karşılaştırılır.",
  steps: vectorRelations.map(({ label }) => label),
  draw: (_value, step) => {
    const { other, equation, explanation } = vectorRelations[step];
    const els: El[] = [];
    for (let i = 0; i <= 4; i++) {
      els.push(seg(v(0, i), v(4, i), { tone: "muted", thin: true, dash: true }));
      els.push(seg(v(i, 0), v(i, 4), { tone: "muted", thin: true, dash: true }));
    }
    for (const name of arrowNames) {
      const { from, to, tone } = sourceVectorArrows[name];
      const active = name === "a" || name === other;
      const color = active ? tone : "muted";
      els.push(vec(from, to, { tone: color, bold: active, thin: !active }));
      els.push(txt(v((from[0] + to[0]) / 2, (from[1] + to[1]) / 2), name, name === "c" ? "w" : "n", { tone: color, bold: active }));
    }
    return { els, readout: [equation, explanation] };
  },
};

const drawSum = (step: number, unit: "br" | "N") => {
  const readoutUnit = unit === "br" ? "birim" : unit;
  const { a, b } = vectorSumCases[step];
  const total = a + b;
  const show = (number: number) => number < 0 ? `−${Math.abs(number)}` : `+${number}`;
  const xScale = .65;
  const box = (y: number) => poly([v(-.55, y - .64), v(.55, y - .64), v(.55, y + .64), v(-.55, y + .64)], { tone: "muted", fill: "muted" });
  const drawArrow = (y: number, number: number, label: string, tone: Tone): El[] => {
    const start = Math.sign(number) * .55;
    const end = start + xScale * number;
    return [vec(v(start, y), v(end, y), { tone, bold: true }), txt(v(end, y), label, number < 0 ? "w" : "e", { tone: "ink", bold: true })];
  };
  const els: El[] = [box(1.45), box(-1.45),
    ...drawArrow(1.72, a, `${Math.abs(a)} ${unit}`, "b"),
    ...drawArrow(1.17, b, `${Math.abs(b)} ${unit}`, "warn"),
    txt(v(0, 2.45), "Uygulanan", "n", { bold: true }),
    txt(v(0, -.48), "Bileşke", "n", { bold: true }),
  ];
  if (total) els.push(...drawArrow(-1.45, total, `${Math.abs(total)} ${unit}`, "c"));
  else els.push(txt(v(0, -1.45), "0", "c", { tone: "ink", bold: true }));
  return { els, readout: [
    `${show(a)} + (${show(b)}) = ${total === 0 ? "0" : show(total)} ${readoutUnit}.`,
    total ? `Bileşke ${Math.abs(total)} ${readoutUnit} ${total > 0 ? "sağa" : "sola"}.` : "Bileşke sıfır, yön oku yok.",
  ] };
};

export const vectorRelationFigures = {
  [vectorRelationsTitle]: relationFigure,
  [vectorResultantTitle]: {
    caption: "Yukarıdaki cisme etki eden iki oku karşılaştır. Aşağıdaki ok bileşkedir ve aynı ölçekle çizilir. Sağa artı yön seçilir.",
    alt: "Bir cismin üzerindeki iki vektör ve ayrı satırda hesaplanan bileşke. Aynı yön, zıt yön ve sıfır bileşke örnekleri.",
    steps: vectorSumCases.map(({ label }) => label),
    draw: (_value, step) => drawSum(step, "br"),
  },
  [vectorResultantSolutionTitle]: {
    caption: "Sola 5 N, sağa 3 N. Bileşke oku 2 N ve sola yönelir.",
    alt: "Sağdaki 3 N ve soldaki 5 N oklarının toplamı altta sola bakan 2 N okla gösterilir.",
    draw: () => drawSum(1, "N"),
  },
} satisfies Record<string, FigureDef>;
