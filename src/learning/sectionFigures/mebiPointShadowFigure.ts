import { pointShadowDiameter, pointShadowSolutionTitle } from "../mebiPointShadow";
import { C, L, PL, T, mk } from "./biologyFigures060Kit";

const format = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });
const fmt = (value: number) => format.format(value);

function shadowFrame(a: number, b: number, discRadiusM = 1, displayScale = 1, unit = "m") {
  const reading = (value: number) => `${fmt(value * displayScale)} ${unit}`;
  const diameterM = pointShadowDiameter(a, b, discRadiusM);
  const sourceX = 76;
  const discX = sourceX + 40 * a;
  const screenX = sourceX + 40 * b;
  const centerY = 170;
  const sideHalf = 12 * diameterM / 2;
  const discHalf = 12 * discRadiusM;
  const frontRadius = 12 * diameterM / 2;
  return {
    els: [
      T(266, 27, "Yandan görünüş", "c", { bold: true }),
      L(sourceX, centerY, screenX + 15, centerY, { tone: "muted", dash: true }),
      PL([
        [discX, centerY - discHalf], [screenX, centerY - sideHalf],
        [screenX, centerY + sideHalf], [discX, centerY + discHalf],
      ], { tone: "muted", fill: "muted" }),
      L(screenX, 53, screenX, 285, { tone: "muted", bold: true }),
      ...[-1, 1].map((sign) => L(sourceX, centerY, screenX, centerY + sign * sideHalf, { tone: "a", thin: true })),
      L(discX, centerY - discHalf, discX, centerY + discHalf, { tone: "ink", bold: true }),
      L(screenX, centerY - sideHalf, screenX, centerY + sideHalf, { tone: "warn", bold: true }),
      C(sourceX, centerY, 5, { tone: "a", fill: "a" }),
      T(sourceX, 254, "Kaynak", "c"),
      T(discX, 281, "Opak disk", "c"),
      T(screenX, 304, "Perde", "c"),
      T(266, 339, "Perdeye önden bakış", "c", { bold: true }),
      C(266, 458, frontRadius, { tone: "ink", fill: "ink", bold: true }),
      T(266, 592, `Tam gölge çapı ${reading(diameterM)}`, "c", { bold: true }),
    ],
    readout: [
      `Kaynak–disk ${reading(a)}. Kaynak–perde ${reading(b)}. Disk çapı ${reading(discRadiusM * 2)}.`,
      `Perdenin önden görünüşünde tam gölge çapı ${reading(diameterM)}.`,
    ],
  };
}

const alt = "Solda noktasal kaynak, ortada opak disk, sağda perde. Diske değen iki ışın perdedeki gölgenin sınırına gider. Altta gölge, perdeye önden bakışta koyu daire olarak görülür.";

export const mebiPointShadowFigures = {
  "Işık yolu ve opak engel": mk({
    caption: "Noktasal kaynaktan gelen iki sınır ışını diskin kenarında perdenin gölge çapını belirler. Önden bakınca gölge dairedir.",
    alt,
    h: 620,
    draw: () => shadowFrame(2, 6),
  }),
  "Tek noktasal kaynakta sınırlar": mk({
    caption: "Opak diski kaynağa yaklaştır ve perdedeki dairenin çapını izle. Perde aynı yerde kalır.",
    alt,
    h: 620,
    param: { label: "a = kaynak–cisim", min: 1, max: 6, step: 0.5, init: 2 },
    draw: (a) => shadowFrame(a, 8),
  }),
  "Kaynağa ve perdeye yaklaşmayı ayrı değiştir": mk({
    caption: "İlk adımda cisim kaynağa yaklaşır. İkinci adımda perde uzaklaşır. İkisi de gölgeyi büyütür.",
    alt,
    h: 620,
    steps: ["a = 3, b = 6", "Cisim yaklaştı: a = 2", "Perde uzaklaştı: b = 9"],
    draw: (_, step) => shadowFrame(step === 1 ? 2 : 3, step === 2 ? 9 : 6),
  }),
  [pointShadowSolutionTitle]: mk({
    caption: "Kaynak–perde uzaklığı 30 + 60 = 90 cm. Diskin 10 cm çapı perdede üç katına çıkar.",
    alt,
    h: 620,
    draw: () => shadowFrame(3, 9, 0.5, 10, "cm"),
  }),
};
