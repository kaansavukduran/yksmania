import { actualOpticalDistance, apparentDistanceAt, apparentDistanceModes, apparentDistanceSolutionTitle, apparentDistanceTitle } from "../mebiApparentDistance";
import { A, C, L, R, T, mk } from "./biologyFigures060Kit";

function drawDepth(incident: number, mode: number) {
  const { side, interfaceX, apparent, nearNormal, outgoingAngle } = apparentDistanceAt(incident, mode);
  const heading = apparentDistanceModes[mode] ?? apparentDistanceModes[0];
  const x = (value: number) => 244 + 33 * value;
  const y = (value: number) => 232 - 33 * value;
  const b = outgoingAngle * Math.PI / 180;
  const outX = interfaceX + 2.1 * Math.tan(b);
  const fmt = (value: number) => value.toLocaleString("tr-TR", { maximumFractionDigits: 2 });
  return {
    els: [
      T(265, 24, heading, "c", { bold: true }),
      R(85, y(0), 453, y(-4.5), { fill: "b", tone: "muted" }),
      L(85, y(0), 453, y(0), { tone: "ink", bold: true }),
      T(94, 63, "Hava", "e", { bold: true }),
      T(94, 400, "Su", "e", { bold: true }),
      A(x(0), y(side * actualOpticalDistance), x(0), y(-side * 2.1), "a"),
      A(x(0), y(side * actualOpticalDistance), x(interfaceX), y(0), "a", { bold: true }),
      A(x(interfaceX), y(0), x(outX), y(-side * 2.1), "a", { bold: true }),
      L(x(interfaceX), y(0), x(0), y(side * apparent), { tone: "b", dash: true, bold: true }),
      C(x(0), y(side * actualOpticalDistance), 5, { tone: "ink", fill: "ink" }),
      C(x(0), y(side * apparent), 5, { tone: "b", fill: "b" }),
      T(x(0) - 18, y(side * actualOpticalDistance), "Gerçek", "w", { bold: true }),
      T(x(0) + 17, y(side * apparent), "Görünen", "e", { tone: "b", bold: true }),
      T(265, 456, `Görünen uzaklık: ${fmt(apparent)} m`, "c", { tone: "b", bold: true }),
    ],
    readout: [
      `Gerçek uzaklık 3 m. Bu açıdaki görünen uzaklık ${fmt(apparent)} m.`,
      `Dike yakın bakışın yaklaşık sonucu ${fmt(nearNormal)} m.`,
    ],
  };
}

export const apparentDistanceFigures = {
  [apparentDistanceTitle]: mk({
    caption: "Bir ışın yüzeye dik, diğeri eğik çıkar. Kesikli uzantının dik ışınla kesiştiği noktadan görünen uzaklığı oku.",
    alt: "Hava ve su sınırının iki yanında gerçek ve görünen bir cisim noktası. Kesikli geri uzantı, görünür noktanın yerini belirliyor.",
    steps: apparentDistanceModes,
    param: { label: "Cisim tarafındaki geliş açısı", min: 5, max: 25, step: 5, init: 5, unit: "°" },
    h: 480,
    draw: drawDepth,
  }),
  [apparentDistanceSolutionTitle]: mk({
    caption: "Dike çok yakın iki ışında görünür derinlik yaklaşık 2,25 m olur.",
    alt: "Gerçekte üç metre derindeki noktanın geri uzantılarla yüzeye daha yakın görünen yeri.",
    h: 480,
    draw: () => drawDepth(1, 0),
  }),
};
