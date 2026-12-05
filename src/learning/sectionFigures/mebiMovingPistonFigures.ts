import { movingPistonState, pistonChanges } from "../mebiMovingPiston";
import { fmt, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

type PistonChange = typeof pistonChanges[number]["variable"];

function piston(x: number, state: ReturnType<typeof movingPistonState>, label: string, previousChange?: PistonChange): El[] {
  const y = 1.94 * state.volume;
  const left = x - 1.32;
  const right = x + 1.32;
  const arrowLength = 0.24 * state.pressure;
  const valveY = .63;
  return [
    poly([v(left, 0), v(right, 0), v(right, y), v(left, y)], { fill: "b", tone: "b", thin: true }),
    poly([v(left, 4.28), v(left, 0), v(right, 0), v(right, 4.28)], { open: true }),
    seg(v(left, y), v(right, y), { tone: "ink", bold: true }),
    poly([v(x - 0.36, y), v(x - 0.36, y + state.load * 1.15), v(x + 0.36, y + state.load * 1.15), v(x + 0.36, y)],
      { fill: "muted", tone: "ink", thin: true }),
    vec(v(x - 0.78, y + 0.17 + arrowLength), v(x - 0.78, y + 0.17), { tone: "warn" }),
    vec(v(x + 0.7, y - 0.18 - arrowLength), v(x + 0.7, y - 0.18), { tone: "a" }),
    seg(v(right, valveY), v(right + .32, valveY), { tone: "ink" }),
    seg(v(right + .21, valveY - .12), v(right + .21, valveY + .12), { tone: "ink" }),
    txt(v(right + .24, valveY + .33), "M", "c", { small: true }),
    ...(previousChange === "amount" ? [
      vec(v(right + .98, valveY), v(right + .42, valveY), { tone: "a", bold: true }),
      txt(v(right + .6, valveY - .32), "Gaz yolu", "c", { small: true }),
    ] : []),
    ...(previousChange === "temperature" ? [
      vec(v(x, -.73), v(x, -.09), { tone: "warn", bold: true }),
      txt(v(x - .19, -.56), "Isı", "w", { small: true }),
    ] : []),
    txt(v(x, previousChange === "temperature" ? -.88 : -.35), label, "s", { small: true }),
    txt(v(x, 4.48), `${fmt(state.pressure)} atm`, "n", { small: true }),
  ];
}

export const mebiMovingPistonFigure: FigureDef = {
  caption: "Aşağı ok dış hava ile yükün toplam etkisini, yukarı ok gazın etkisini gösterir. İki çizim ayrı dengede.",
  alt: "Gazla dolu iki silindirde ilk ve son dengedeki serbest pistonlar var. Isıtma adımında alt ısı oku, gaz ekleme adımında yandaki M musluğu ve giriş yolu gösterilir. Basınç pistonda karşılaştırılır.",
  param: { label: "Değişim katsayısı", min: 1, max: 2, step: 0.5, init: 1.5 },
  steps: pistonChanges.map(({ label }) => label),
  draw: (factor, step) => {
    const change = pistonChanges[step];
    const before = movingPistonState(change, 1);
    const after = movingPistonState(change, factor);
    const previousChange = factor > 1 ? change.variable : undefined;
    return {
      els: [...piston(0, before, "İlk denge"), ...piston(4.05, after, "Son denge", previousChange)],
      readout: [
        `Son basınç: ${fmt(after.atmosphere, 2)} + ${fmt(after.load, 2)} = ${fmt(after.pressure, 2)} atm.`,
        `Son hacim: ${fmt(after.volume, 2)} V.`,
        ...(previousChange === "amount" ? ["Gaz M musluğundan eklendi. Son denge çiziminde musluk kapalı."] : []),
        ...(previousChange === "temperature" ? ["Isı alındı. Gaz miktarı ve piston yükü değişmedi."] : []),
      ],
    };
  },
};

export const heatedPistonExampleFigure: FigureDef = {
  ...mebiMovingPistonFigure,
  steps: undefined,
  param: undefined,
  draw: () => mebiMovingPistonFigure.draw(1.5, 0),
};
