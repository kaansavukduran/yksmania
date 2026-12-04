import { sphericalApertureRadius, sphericalApertureSolutionTitle, sphericalApertureTitle, sphericalRay } from "../mebiSphericalAperture";
import { A, C, L, PL, T, mk } from "./biologyFigures060Kit";

const format = (value: number) => Math.abs(value).toLocaleString("tr-TR", { maximumFractionDigits: 2 });
const modes = ["Çukur ayna", "Tümsek ayna"];

function rays(height: number, step: number) {
  const kind = step === 1 ? "convex" : "concave";
  const reading = sphericalRay(height, kind);
  const center = reading.side * sphericalApertureRadius;
  const profile = Array.from({ length: 41 }, (_, i) => {
    const y = -6.5 + i * 13 / 40;
    return sphericalRay(y, kind).surface;
  });
  const originX = 267;
  const originY = 256;
  const xp = (x: number) => originX + 18 * x;
  const yp = (y: number) => originY - 18 * y;
  const r = kind === "concave" ? 7.4 : 5.2;
  const face = kind === "concave" ? "Aynanın önü" : "Aynanın arkası";
  const series = [-height, height].flatMap(departure => {
    const { surface, reflectedX, reflectedY, axisAt } = sphericalRay(departure, kind);
    return [
      A(xp(-11), yp(departure), xp(surface), yp(departure), "a"),
      A(xp(surface), yp(departure), xp(surface + r * reflectedX), yp(departure + r * reflectedY), "b", { bold: true }),
      ...(kind === "convex" ? [L(xp(surface), yp(departure), xp(axisAt), originY, { tone: "b", dash: true })] : []),
    ];
  });
  return {
    els: [
      T(266, 26, modes[step] ?? modes[0], "c", { bold: true }),
      L(xp(-12), originY, xp(12), originY, { tone: "muted", dash: true }),
      PL(profile.map((x, i) => [xp(x), yp(-6.5 + i * 13 / 40)]), { tone: "ink", bold: true, open: true }),
      L(xp(reading.surface), yp(height), xp(center), originY, { tone: "muted", dash: true }),
      ...series,
      C(xp(reading.axisAt), originY, 5, { tone: "b", fill: "b" }),
      C(xp(center), originY, 4, { tone: "ink", fill: "ink" }),
      C(xp(reading.referenceFocus), originY, 2.5, { tone: "ink", fill: "ink" }),
      T(originX, originY + 31, "T", "c", { bold: true }),
      T(xp(reading.referenceFocus), originY + 31, "F", "c", { bold: true }),
      T(xp(center), originY + 31, "M", "c", { bold: true }),
      T(266, 432, face, "c", { bold: true }),
      T(266, 463, `Eksen kesişimi: ${format(reading.axisAt)} cm`, "c", { tone: "b", bold: true }),
    ],
    readout: [
      `Işın eksenden ${format(height)} cm uzakta. Yaklaşık odak tepeden ${format(reading.referenceFocus)} cm uzakta.`,
      `${face}. ${kind === "concave" ? "Yansıyan ışınlar" : "Kesikli geri uzantılar"} ekseni tepeden ${format(reading.axisAt)} cm uzakta kesiyor.`,
    ],
  };
}

export const mebiSphericalApertureFigures = {
  [sphericalApertureTitle]: mk({
    caption: "Çukur ve tümsek aynayı aynı ışın yüksekliğinde incele. F yakın eksen odağını, mavi nokta seçili ışınların gerçek veya uzatılmış eksen kesişimini gösterir.",
    alt: "Küresel aynaya paralel gelen iki ışın ve yansıyan ışınlar. Eksen üzerinde T tepe, F yaklaşık odak, M merkez ve mavi kesişim noktası yer alıyor.",
    steps: modes,
    param: { label: "Işının eksenden uzaklığı", min: 1, max: 6, step: 1, init: 1, unit: " cm" },
    h: 488,
    draw: rays,
  }),
  [sphericalApertureSolutionTitle]: mk({
    caption: "Eksen yakınındaki çukur ayna ışını aynanın önünde yaklaşık 5 cm’de ekseni keser.",
    alt: "Çukur yüzeye paralel gelen iki yakın eksen ışını yaklaşık F’den geçer. Tepe ile M arası 10 santimetredir.",
    h: 488,
    draw: () => rays(1, 0),
  }),
};
