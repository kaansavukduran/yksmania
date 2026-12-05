import { liquidPatchDepths, liquidPatchState } from "../liquidPatchPressure";
import { fmt, poly, pt, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

const depthScale = 3.75;
const left = -1.48;
const right = 1.48;

function draw(density: number, step: number) {
  const stages = step === 0
    ? [
      { ...liquidPatchDepths[0], x: left, dx: -1, dy: 0 },
      { ...liquidPatchDepths[1], x: right, dx: 1, dy: 0 },
      { ...liquidPatchDepths[2], x: 0, dx: 0, dy: -1 },
    ]
    : [
      { name: "L’nin karşısı", depth: .5, x: left, dx: -1, dy: 0 },
      { ...liquidPatchDepths[1], x: right, dx: 1, dy: 0 },
    ];
  const ys = 3.1;
  const elements: El[] = [
    poly([v(left, .1), v(right, .1), v(right, ys), v(left, ys)], { tone: "b", fill: "b" }),
    poly([v(left, ys + .39), v(left, .1), v(right, .1), v(right, ys + .39)], { tone: "ink", open: true }),
    seg(v(left, ys), v(right, ys), { tone: "a", bold: true }),
    txt(v(0, ys + .44), "Sıvı yüzeyi", "c", { small: true, bold: true }),
    txt(v(left - 1.03, ys - 1.02), " ", "c"),
    txt(v(right + 1.03, ys - 1.02), " ", "c"),
  ];
  for (const { name, depth, x, dx, dy } of stages) {
    const y = ys - depth * depthScale;
    const { force, pressureKPa } = liquidPatchState(depth, density);
    const length = force / 88;
    const location = v(x, y);
    const tip = v(x + dx * length, y + dy * length);
    elements.push(
      pt(location, undefined, "c", "a"),
      vec(location, tip, { tone: "warn", bold: true }),
      txt(v(x - dx * .17, y + (dy ? .44 : .16)), name, dx < 0 ? "e" : dx > 0 ? "w" : "c", { small: true, bold: true }),
      txt(v(tip[0], tip[1] + (dy ? -.21 : -.26)), `${fmt(pressureKPa)} kPa`, "c", { small: true }),
    );
    if (step === 0) {
      const ruler = dx === 0 ? .18 : x - dx * .48;
      elements.push(seg(v(ruler, ys), v(ruler, y), { tone: "muted", dash: true }));
    }
  }
  return {
    els: elements,
    readout: stages.map(({ name, depth, dx }) => {
      const { pressureKPa, force } = liquidPatchState(depth, density);
      return `${name}: ${fmt(depth, 2)} m derinde, ${fmt(pressureKPa)} kPa. Eş alana ${fmt(force)} N ${dx < 0 ? "sola" : dx > 0 ? "sağa" : "aşağı"}.`;
    }),
  };
}

export const liquidPatchFigure = {
  caption: "Yoğunluğu değiştir. Sıvının yerel basıncını ve 0,01 m²’lik küçük yüzeylere dik kuvveti karşılaştır.",
  alt: "Bir kapta K ve L yan duvarlarda, M tabanda. Oklar kuvvetin yönünü, metinler basınç değerlerini gösterir. İkinci adımda karşılıklı iki eş alan aynı derinliktedir.",
  steps: ["Üç derinlik", "Karşılıklı eş derinlik"],
  param: { label: "Sıvının özkütlesi", unit: " kg/m³", min: 600, max: 1200, step: 200, init: 1000 },
  draw,
} satisfies FigureDef;
