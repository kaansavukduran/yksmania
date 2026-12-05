import {
  diskToScreenM, opaqueDiskRadiusM, sourceToDiskM, tangentHalfDistanceM,
  verticalShadowTangentTitle, verticalSourceShadow,
} from "../mebiVerticalSourceShadow";
import { C, L, PL, T, mk } from "./biologyFigures060Kit";
import type { El, Tone } from "./figureKit";

const meters = 36;
const sourceX = 150;
const diskX = sourceX + sourceToDiskM * meters;
const screenX = diskX + diskToScreenM * meters;
const sideY = 183;
const frontX = 266;
const frontY = 529;
const fmt = (value: number) => value.toLocaleString("tr-TR", { maximumFractionDigits: 2 });

function sharedRegion(radius: number, betweenCenters: number, tangent: boolean): El[] {
  if (tangent) return [C(frontX, frontY, 3, { tone: "ink", fill: "ink" })];

  if (betweenCenters >= 2 * radius) return [];
  const centerOffset = betweenCenters / 2;
  const start = Math.asin(centerOffset / radius);
  const lowerArc = Array.from({ length: 33 }, (_, i): [number, number] => {
    const angle = start + (Math.PI - 2 * start) * i / 32;
    return [
      frontX + radius * Math.cos(angle),
      frontY - centerOffset + radius * Math.sin(angle),
    ];
  });
  const upperArc = lowerArc.toReversed().map(([x, y]): [number, number] => [x, 2 * frontY - y]);
  return [PL([...lowerArc, ...upperArc], { tone: "ink", fill: "ink", bold: true })];
}

function sourceAndRays(
  label: string,
  heightM: number,
  shadowCenterM: number,
  radiusM: number,
  tone: Tone,
  dash: boolean,
): El[] {
  const sourceY = sideY - heightM * meters;
  const labelY = sourceY - Math.sign(heightM) * 22;
  const a = (sign: number) => [
    L(sourceX, sourceY, diskX, sideY - sign * opaqueDiskRadiusM * meters, { tone, dash }),
    L(diskX, sideY - sign * opaqueDiskRadiusM * meters, screenX, sideY - (shadowCenterM + sign * radiusM) * meters, { tone, dash }),
  ];
  return [
    ...a(-1),
    ...a(1),
    C(sourceX, sourceY, 3, { tone, fill: tone }),
    L(sourceX - 6, sourceY, sourceX - 18, labelY, { tone, thin: true }),
    T(sourceX - 23, labelY, label, "w", { tone, bold: true }),
  ];
}

const caption = "K ile L’nin düşey aralığını değiştir. K’nın sınırı düz, L’ninki kesik çizgi. Alt çizimde ortak bölge tam gölgeyi gösterir.";
const alt = "Üst çizimde birbiri üstünde iki kaynak ve arada opak disk bulunuyor. Dört kenar doğrusu perdeye ulaşıyor. Alt çizimde perdenin önden görünen iki dairesi ve kesişimleri var.";

function drawShadow(halfDistanceM: number) {
  const { radiusM, centerDistanceM, intersectionHeightM, tangent } = verticalSourceShadow(halfDistanceM);
  const radius = radiusM * meters;
  const offset = centerDistanceM * meters / 2;
  const status = intersectionHeightM > 0 ? `Ortak bölgenin yüksekliği ${fmt(intersectionHeightM)} m.`
    : tangent ? "Daireler bir noktada dıştan teğet."
      : "Dairelerin karşılıklı kenarları ayrıldı.";
  return {
    els: [
      T(266, 23, "Yandan görünüş", "c", { bold: true }),
      L(screenX, 31, screenX, 334, { tone: "ink", thin: true }),
      ...sourceAndRays("K", halfDistanceM, -centerDistanceM / 2, radiusM, "a", false),
      ...sourceAndRays("L", -halfDistanceM, centerDistanceM / 2, radiusM, "b", true),
      L(diskX, sideY - opaqueDiskRadiusM * meters, diskX, sideY + opaqueDiskRadiusM * meters, { tone: "ink", bold: true }),
      T(sourceX, 355, "Kaynaklar", "c"),
      T(diskX, 355, "Opak disk", "c"),
      T(screenX, 355, "Perde", "c"),
      T(266, 381, "Perdeye önden bakış", "c", { bold: true }),
      C(frontX, frontY + offset, radius, { tone: "a", fill: "a", bold: true }),
      C(frontX, frontY - offset, radius, { tone: "b", fill: "b", dash: true, bold: true }),
      ...sharedRegion(radius, offset * 2, tangent),
      C(frontX, frontY + offset, 3, { tone: "a", fill: "a" }),
      C(frontX, frontY - offset, 3, { tone: "b", fill: "b" }),
      T(frontX + radius + 19, frontY + offset, "K gölgesi", "e", { tone: "a" }),
      T(frontX - radius - 19, frontY - offset, "L gölgesi", "w", { tone: "b" }),
      T(266, 709, status, "c", { bold: true }),
    ],
    readout: [
      `Her dairenin yarıçapı ${fmt(radiusM)} m. Merkezler arası ${fmt(centerDistanceM)} m.`,
      status,
      intersectionHeightM > 0 ? "Ortak alanda hiçbir kaynak görünmez." : "Perdede tam gölge alanı kalmadı.",
    ],
  };
}

export const verticalShadowReadingFigure = mk({
  caption: "K’nın sınırı düz, L’ninki kesik çizgi. Önden bakınca iki dairenin ortak bölgesi tam gölgedir.",
  alt,
  h: 742,
  draw: () => drawShadow(0.3),
});

export const verticalShadowControlFigure = mk({
  caption,
  alt,
  h: 742,
  param: { label: "Kaynaklar arası yarı uzaklık", min: 0.1, max: 1.2, step: 0.05, init: 0.3, unit: " m" },
  draw: drawShadow,
});

export const verticalShadowTangentFigure = {
  [verticalShadowTangentTitle]: mk({
    caption: "Kaynak aralığı 1,92 m. Perdedeki iki dairenin merkezleri 3,2 m ayrılır ve daireler tek noktada değiyor.",
    alt,
    h: 742,
    draw: () => drawShadow(tangentHalfDistanceM),
  }),
};
