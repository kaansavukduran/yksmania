import { criticalFourPaths, criticalFourSolutionTitle, criticalFourTitle, criticalPath } from "../mebiCriticalFour";
import { A, C, L, R, T, mk } from "./biologyFigures060Kit";

function drawCritical(_: number, step: number) {
  const { angle, title, reading, state } = criticalPath(step);
  const reflected = state.kind === "total";
  const inAngle = angle * Math.PI / 180;
  const outDegrees = state.angle ?? angle;
  const outAngle = outDegrees * Math.PI / 180;
  const x = 266;
  const y = 208;
  const length = 133;
  const format = (value: number) => value.toLocaleString("tr-TR", { maximumFractionDigits: 1 });
  return {
    els: [
      T(x, 24, title, "c", { bold: true }),
      R(85, y, 447, 362, { fill: "b", tone: "muted" }),
      L(85, y, 447, y, { tone: "ink", bold: true }),
      L(x, 51, x, 365, { tone: "muted", dash: true }),
      T(96, 62, "Hava", "e", { bold: true }),
      T(96, 377, "Cam", "e", { bold: true }),
      A(x - length * Math.sin(inAngle), y + length * Math.cos(inAngle), x, y, "a", { bold: true }),
      A(x, y, x + length * Math.sin(outAngle), y + (reflected ? 1 : -1) * length * Math.cos(outAngle), "b", { bold: true }),
      C(x, y, 3, { tone: "ink", fill: "ink" }),
      T(x, 410, `Geliş ${format(angle)}°`, "c", { tone: "a", bold: true }),
      T(x, 445, `${reflected ? "Yansıma" : "Kırılma"} ${format(outDegrees)}°`, "c", { tone: "b", bold: true }),
    ],
    readout: [reading, `Geliş ${format(angle)}°. ${reflected ? "Yansıma" : "Kırılma"} ${format(outDegrees)}°.`],
  };
}

export const criticalFourFigures = {
  [criticalFourTitle]: mk({
    caption: "Normal düşey kesikli çizgi. Dört adımda camdaki geliş ile kırılma veya tam yansımayı aynı sınırda karşılaştır.",
    alt: "Cam altta, hava üstte. Sınırın altında ışık havaya geçer. Sınırda yola yatay devam eder. Sınır üstünde camın içinde yansır.",
    steps: criticalFourPaths.map(path => path.title),
    h: 468,
    draw: drawCritical,
  }),
  [criticalFourSolutionTitle]: mk({
    caption: "41,8° gelişte 90° sınır yolu, yüzeyle çakışır.",
    alt: "Camda 41,8 dereceyle gelen ışının sınır boyunca yatay giden geometrik yolu.",
    h: 468,
    draw: () => drawCritical(0, 2),
  }),
};
