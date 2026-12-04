import { opticalPlatePath, opticalPlateSolutionTitle, opticalPlateThickness, opticalPlateTitle } from "../mebiOpticalPlate";
import { A, C, L, R, T, mk } from "./biologyFigures060Kit";

function plate(incident: number, step: number) {
  const thickness = opticalPlateThickness[step] ?? opticalPlateThickness[0];
  const { i, refracted, exit, perpendicularShift, borderShift } = opticalPlatePath(incident, thickness);
  const dx = Math.sin(i);
  const dy = Math.cos(i);
  const along = exit.x * dx + exit.y * dy;
  const x = (value: number) => 213 + 34 * value;
  const y = (value: number) => 166 + 34 * value;
  const fmt = (value: number) => value.toLocaleString("tr-TR", { maximumFractionDigits: 2 });
  return {
    els: [
      T(266, 26, `Levha kalınlığı ${thickness} cm`, "c", { bold: true }),
      R(82, y(0), 450, y(thickness), { tone: "muted", fill: "b" }),
      L(x(0), y(-1.9), x(0), y(0.65), { tone: "muted", dash: true }),
      L(x(exit.x), y(thickness - 0.6), x(exit.x), y(thickness + 2), { tone: "muted", dash: true }),
      L(x(0), y(0), x(dx * 6.7), y(dy * 6.7), { tone: "muted", dash: true }),
      A(x(-1.8 * dx), y(-1.8 * dy), x(0), y(0), "a", { bold: true }),
      A(x(0), y(0), x(exit.x), y(exit.y), "b", { bold: true }),
      A(x(exit.x), y(exit.y), x(exit.x + 1.9 * dx), y(exit.y + 1.9 * dy), "a", { bold: true }),
      ...(perpendicularShift > 0 ? [
        L(x(exit.x), y(exit.y), x(dx * along), y(dy * along), { tone: "c", bold: true }),
        C(x(dx * along), y(dy * along), 3, { tone: "c", fill: "c" }),
      ] : []),
      T(90, 88, "Hava", "e", { bold: true }),
      T(90, y(thickness / 2), "Cam", "e", { bold: true }),
      T(90, y(thickness) + 31, "Hava", "e", { bold: true }),
      T(266, 423, `Dik kayma: ${fmt(perpendicularShift)} cm`, "c", { tone: "c", bold: true }),
    ],
    readout: [
      `Geliş ve çıkış açısı ${incident}°. Cam içindeki açı ${fmt(refracted)}°.`,
      `Çıkış çizgilerinin dik uzaklığı ${fmt(perpendicularShift)} cm. Yüzey boyunca fark ${fmt(borderShift)} cm.`,
    ],
  };
}

export const opticalPlateFigures = {
  [opticalPlateTitle]: mk({
    caption: "Kesikli eğik çizgi levha yokken izlenecek doğrultu. Yeşil çizgi gerçek çıkışın bu doğruya dik uzaklığını gösterir.",
    alt: "Üstte ve altta hava, ortada paralel yüzlü cam levha. Gelen ve çıkan ışınların doğrultuları paralel. Kesikli bir çizgi başlangıç doğrultusunu uzatıyor.",
    steps: opticalPlateThickness.map(thickness => `${thickness} cm levha`),
    param: { label: "Normalden geliş açısı", min: 0, max: 60, step: 5, init: 45, unit: "°" },
    h: 450,
    draw: plate,
  }),
  [opticalPlateSolutionTitle]: mk({
    caption: "İki yüzeye dik gelince ışın aynı çizgide kalır. Yana kayma sıfırdır.",
    alt: "Cam levhadan iki yüzeye de dik geçen ışın. Geliş ve çıkış tek doğru üzerindedir.",
    h: 450,
    draw: () => plate(0, 2),
  }),
};
