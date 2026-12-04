import { refractionPairAngles, refractionPairSolutionTitle, refractionPairTitle, refractionSpeedRatio } from "../mebiRefractionPair";
import { A, L, R, T, mk } from "./biologyFigures060Kit";

const cx = 266;
const cy = 230;
const width = 165;
const depth = 92;
const steps = ["Su dalgası", "Işık ışını"];

function waveFronts(angle: number, spacing: number, start: number, end: number, bottom: boolean) {
  const s = Math.sin(angle);
  const c = Math.cos(angle);
  const inside = (value: number, min: number, max: number) => value >= min - 1e-8 && value <= max + 1e-8;
  return Array.from({ length: 21 }, (_, i) => {
    const phase = (i - 10) * spacing;
    const along = [-width, width].flatMap(x => {
      const y = (phase - x * s) / c;
      return inside(y, start, end) ? [[x, y]] : [];
    });
    const across = s > 1e-8 ? [start, end].flatMap(y => {
      const x = (phase - y * c) / s;
      return inside(x, -width, width) ? [[x, y]] : [];
    }) : [];
    const points = [...along, ...across];
    const [x1, y1] = points[0] ?? [0, 0];
    const opposite = points.find(([x, y]) => Math.hypot(x - x1, y - y1) > 1e-7);
    return opposite ? L(cx + x1, cy + y1, cx + opposite[0], cy + opposite[1], { tone: bottom ? "b" : "a", thin: true }) : null;
  }).filter(line => line !== null);
}

function refraction(incident: number, step: number) {
  const wave = step === 0;
  const { rad, transmitted, exitDegrees } = refractionPairAngles(incident);
  const format = (n: number) => n.toLocaleString("tr-TR", { maximumFractionDigits: 1 });
  const firstMedium = wave ? "Derin su" : "Hava";
  const secondMedium = wave ? "Sığ su" : "Su";
  return {
    els: [
      T(cx, 26, steps[step] ?? steps[0], "c", { bold: true }),
      R(cx - width, cy, cx + width, cy + depth, { fill: "b", tone: "muted" }),
      ...(wave ? [
        ...waveFronts(rad, 29, -depth, 0, false),
        ...waveFronts(transmitted, 29 * refractionSpeedRatio, 0, depth, true),
      ] : []),
      L(cx - width, cy, cx + width, cy, { tone: "ink", bold: true }),
      L(cx, cy - depth - 10, cx, cy + depth + 10, { tone: "muted", dash: true, bold: true }),
      A(cx - 92 * Math.sin(rad), cy - 92 * Math.cos(rad), cx, cy, "a", { bold: true }),
      A(cx, cy, cx + 92 * Math.sin(transmitted), cy + 92 * Math.cos(transmitted), "b", { bold: true }),
      T(cx - width, 102, firstMedium, "e", { bold: true }),
      T(cx - width, 357, secondMedium, "e", { bold: true }),
      T(cx, 404, `Geliş ${format(incident)}°`, "c", { tone: "a", bold: true }),
      T(cx, 442, `Kırılma ${format(exitDegrees)}°`, "c", { tone: "b", bold: true }),
    ],
    readout: [
      `Normalden ölçülen geliş ${format(incident)}°, kırılma ${format(exitDegrees)}°.`,
      incident === 0 ? "Dik geçişte yön değişmez. Hız ve dalga boyu azalır." : "Yavaş ortama geçince ilerleme yönü normale yaklaşır.",
      wave ? "Cephe çizgileri ilerleme okuna dik. Sığ suda aralık daha kısa." : "Hava: n yaklaşık 1. Su: n yaklaşık 4/3. Işığın frekansı değişmez.",
    ],
  };
}

export const refractionPairFigures = {
  [refractionPairTitle]: mk({
    caption: "Yatay çizgi ortam sınırı, kesikli düşey çizgi normal. Açıyı değiştirip derin-sığ su ve hava-su geçişlerini sıra ile karşılaştır.",
    alt: "Yatay sınırdan geçen ortam değişimi. Geliş ve kırılma açıları düşey normale göre gösteriliyor. Su dalgasında cepheler ve ilerleme doğrultusu çiziliyor.",
    steps,
    param: { label: "Normalden geliş açısı", min: 0, max: 60, step: 5, init: 30, unit: "°" },
    h: 470,
    draw: refraction,
  }),
  [refractionPairSolutionTitle]: mk({
    caption: "Havadan suya 30° ile gelen ışının kırılma açısı yaklaşık 22°.",
    alt: "Hava-su sınırındaki normal. Gelen ışın yaklaşık 30°, su içindeki ışın yaklaşık 22° ile ilerliyor.",
    h: 470,
    draw: () => refraction(30, 1),
  }),
};
