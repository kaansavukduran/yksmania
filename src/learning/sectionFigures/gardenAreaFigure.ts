import { gardenAt, maxGardenDepth, optimalGardenDepth } from "../gardenArea";
import { fmt, poly, pt, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

const peak = gardenAt(optimalGardenDepth);
const plotPoint = (depth: number, area: number) => v(depth, area / 12);
const areaCurve = Array.from({ length: 49 }, (_, i) => {
  const depth = maxGardenDepth * i / 48;
  return plotPoint(depth, gardenAt(depth).area);
});

function plot(depth: number, area: number): El[] {
  const selected = plotPoint(depth, area);
  const end = plotPoint(maxGardenDepth, 0);
  return [
    vec(v(-0.3, 0), v(end[0] + 0.7, 0), { tone: "ink" }),
    vec(v(0, -0.25), v(0, 7), { tone: "ink" }),
    txt(v(0, 7), "A (m²)", "n", { small: true }),
    txt(v(end[0] + 0.7, 0), "x (m)", "e", { small: true }),
    ...[0, optimalGardenDepth, maxGardenDepth].map((x) => txt(v(x, -0.15), fmt(x), "s", { small: true })),
    txt(plotPoint(0, peak.area), fmt(peak.area), "w", { small: true }),
    seg(plotPoint(0, peak.area), plotPoint(peak.depth, peak.area), { tone: "muted", dash: true }),
    poly(areaCurve, { tone: "a", open: true, bold: true, smooth: true }),
    pt(plotPoint(peak.depth, peak.area), undefined, "n", "a"),
    seg(plotPoint(depth, 0), selected, { tone: "b", dash: true }),
    pt(selected, undefined, "n", "b"),
  ];
}

function plan(depth: number, width: number): El[] {
  const left = -width / 2;
  const right = width / 2;
  const backLeft = v(left, 0);
  const backRight = v(right, 0);
  const frontLeft = v(left, depth);
  const frontRight = v(right, depth);
  return [
    ...(depth > 0 && width > 0 ? [
      poly([backLeft, backRight, frontRight, frontLeft], { tone: "a", fill: "a" }),
      seg(backLeft, frontLeft, { tone: "a", bold: true }),
      seg(frontLeft, frontRight, { tone: "a", bold: true }),
      seg(frontRight, backRight, { tone: "a", bold: true }),
    ] : []),
    seg(v(-12.6, 0), v(12.6, 0), { tone: "ink", bold: true }),
    txt(v(0, -0.55), "Duvar", "s"),
    ...(depth > 0 && width > 0 ? [
      txt(v(0, depth), `${fmt(width)} m`, "n"),
      txt(v(left, depth / 2), `${fmt(depth)} m`, "w", { small: true }),
      txt(v(right, depth / 2), `${fmt(depth)} m`, "e", { small: true }),
    ] : []),
  ];
}

export const gardenAreaFigure: FigureDef = {
  caption: "Derinliği değiştir. Bahçe planı ve alan grafiği aynı x değerini kullanır.",
  alt: "Üç kenarında çit, bir kenarında duvar olan dikdörtgen bahçenin planı veya derinliğe göre alan grafiği. Seçili ölçüler ve alan çizimin altında yazılır.",
  steps: ["Bahçe planı", "Alan grafiği"],
  param: { label: "Duvara dik kenar (m)", min: 0, max: maxGardenDepth, step: 0.5, init: 4 },
  draw: (depth, step) => {
    const { width, area, slope } = gardenAt(depth);
    const behavior = depth === 0 || depth === maxGardenDepth
      ? "Bu sınırda bir kenar sıfır. Bahçe oluşmaz."
      : slope === 0 ? "Alan en büyük değerinde." : slope > 0 ? "Derinlik bu bölgede artarsa alan artar." : "Derinlik bu bölgede artarsa alan azalır.";
    return {
      els: step === 0 ? plan(depth, width) : plot(depth, area),
      readout: [
        `x = ${fmt(depth)} m, y = ${fmt(width)} m. A = ${fmt(area, 2)} m² ve A′ = ${fmt(slope)}.`,
        behavior,
      ],
    };
  },
};
