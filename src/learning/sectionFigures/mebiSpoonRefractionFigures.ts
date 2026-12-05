import { spoonObservationAt, spoonRealCm, spoonRefractionSolutionTitle, spoonRefractionTitle } from "../mebiSpoonRefraction";
import { A, C, L, R, S, T, mk } from "./biologyFigures060Kit";

const waterline = 161;
const submerged = 14.5;
const spoonX = 236;
const degreesToRadians = (degrees: number) => degrees * Math.PI / 180;
const fmt = (number: number) => number.toLocaleString("tr-TR", { maximumFractionDigits: 2 });

function spoonDiagram(incident: number) {
  const { interfaceCm, apparentCm, outgoingAngle } = spoonObservationAt(incident);
  const realY = waterline + spoonRealCm * submerged;
  const apparentY = waterline + apparentCm * submerged;
  const surfaceX = spoonX + interfaceCm * submerged;
  const eyeY = 92;
  const eyeX = surfaceX + (waterline - eyeY) * Math.tan(degreesToRadians(outgoingAngle));
  return {
    els: [
      R(28, waterline, 500, 335, { tone: "b", fill: "b" }),
      T(58, 89, "Hava", "c", { bold: true }),
      T(61, 324, "Su", "c", { tone: "b", bold: true }),
      T(131, 132, "Su yüzeyi", "c", { tone: "b" }),
      L(105, 65, 155, waterline, { tone: "ink", bold: true }),
      L(155, waterline, spoonX - 13, realY - 12, { tone: "ink", bold: true }),
      S([[spoonX - 16, realY - 15], [spoonX - 3, realY - 22], [spoonX + 11, realY - 15], [spoonX + 13, realY - 7], [spoonX, realY]], { tone: "ink", open: true }),
      L(155, waterline, spoonX, apparentY, { tone: "a", dash: true, bold: true }),
      L(spoonX, waterline, spoonX, realY, { tone: "muted", dash: true, thin: true }),
      ...(incident > 0 ? [
        A(spoonX, realY, surfaceX, waterline, "warn"),
        A(surfaceX, waterline, eyeX, eyeY, "warn"),
        L(surfaceX, waterline, spoonX, apparentY, { tone: "warn", dash: true }),
      ] : []),
      C(spoonX, realY, 3.5, { tone: "ink", fill: "ink" }),
      C(spoonX, apparentY, 3.5, { tone: "a", fill: "a" }),
      T(306, 314, "Gerçek uç", "c", { bold: true }),
      L(spoonX + 6, realY + 4, 272, 307, { tone: "muted", thin: true }),
      T(434, 282, "Görünen uç", "c", { tone: "a", bold: true }),
      L(spoonX + 5, apparentY, 382, 276, { tone: "a", dash: true, thin: true }),
      ...(incident > 0 ? [
        C(eyeX, eyeY, 3.5, { tone: "warn", fill: "warn" }),
        T(Math.min(eyeX, 468), 61, "Göz yönü", "c", { tone: "warn", bold: true }),
      ] : [T(320, 82, "Dike yakın bakış", "c", { tone: "a", bold: true })]),
    ],
    readout: [
      `Gerçek derinlik: ${spoonRealCm} cm.`,
      `Görünür derinlik: ${fmt(apparentCm)} cm.`,
      incident === 0 ? "Dike yakın iki ışının sınır değeri kullanılır." : `Su içindeki geliş ${incident}°, havadaki kırılma ${fmt(outgoingAngle)}°.`,
    ],
  };
}

export const spoonRefractionFigures = {
  [spoonRefractionTitle]: mk({
    caption: "Su içindeki geliş açısını değiştir. Noktalar gerçek ve görünen ucu, oklar su ile hava arasındaki ışık yolunu gösterir.",
    alt: "Solda suya giren kaşık, ortada sabit derinlikte gerçek ucu ve yüzeye daha yakın görünen ucu. Kesik çizgi, havadan geriye uzatılan ışın doğrultusu.",
    param: { label: "Su içindeki geliş açısı", min: 0, max: 31, step: 1, init: 20, unit: "°" },
    h: 352,
    draw: spoonDiagram,
  }),
  [spoonRefractionSolutionTitle]: mk({
    caption: "Dike yakın bakışta gerçek 8 cm ve görünen 6 cm noktaları ayrı işaretlenir.",
    alt: "Kaşığın ucu gerçekte 8 santimetre, yüzeye dike yakın bakışta yaklaşık 6 santimetre derinde.",
    h: 352,
    draw: () => spoonDiagram(0),
  }),
};
