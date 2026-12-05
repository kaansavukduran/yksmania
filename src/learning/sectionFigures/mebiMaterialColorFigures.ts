import { channelLabels, materialColorSolutionTitle, materialColorTitle, materialReflectionAt, sampleSurfaces } from "../mebiMaterialColor";
import { L, R, T, mk } from "./biologyFigures060Kit";
import { fmt, type Tone } from "./figureKit";

const tones = ["warn", "c", "b"] as const;
const xIn = 143;
const xOut = 328;
const barSpan = 134;
const barWidth = (power: number) => power * barSpan / 100;

function powerBar(x: number, y: number, power: number, tone: Tone) {
  return [
    R(x, y - 12, x + barSpan, y + 12, { tone: "muted", thin: true }),
    ...(power > 0 ? [R(x, y - 12, x + barWidth(power), y + 12, { tone, fill: tone })] : []),
    T(x + barSpan / 2, y + 39, fmt(power, 1), "c", { bold: true, tone }),
  ];
}

function materialDiagram(otherChannels: number, step: number) {
  const { surface, incoming, reflected } = materialReflectionAt(step, otherChannels);
  return {
    els: [
      T(207, 30, "Gelen güç", "c", { bold: true }),
      T(395, 30, "Dönen güç", "c", { bold: true }),
      ...channelLabels.flatMap((label, i) => {
        const y = 79 + 88 * i;
        return [
          T(19, y, label, "e", { tone: tones[i], bold: true }),
          ...powerBar(xIn, y, incoming[i], tones[i]),
          ...powerBar(xOut, y, reflected[i], tones[i]),
        ];
      }),
      T(265, 330, surface.title, "c", { bold: true }),
      T(265, 368, "Her sütunda ölçek 0–100", "c", { tone: "muted" }),
    ],
    readout: channelLabels.map((label, i) =>
      `${label}: ${fmt(incoming[i], 1)} birim gelir. Yüzey yüzde ${surface.reflectance[i]} geri verir. ${fmt(reflected[i], 1)} birim döner.`),
  };
}

function materialSolution() {
  const leaf = materialReflectionAt(2, 0).reflected[0];
  const apple = materialReflectionAt(3, 0).reflected[0];
  const ox = 215;
  return {
    els: [
      T(265, 31, "Eşit kırmızı aydınlatma", "c", { tone: "warn", bold: true }),
      T(29, 87, "Yaprak", "e", { bold: true }),
      T(29, 151, "Elma", "e", { bold: true }),
      L(ox, 57, ox, 185, { tone: "muted", thin: true }),
      R(ox, 73, ox + 2.8 * leaf, 100, { tone: "warn", fill: "warn" }),
      R(ox, 137, ox + 2.8 * apple, 164, { tone: "warn", fill: "warn" }),
      T(479, 89, `${leaf} birim`, "c", { bold: true, tone: "warn" }),
      T(479, 153, `${apple} birim`, "c", { bold: true, tone: "warn" }),
    ],
    readout: [`Yaprak ${leaf} birim, elma ${apple} birim kırmızı ışık geri verir.`],
  };
}

export const materialColorFigures = {
  [materialColorTitle]: mk({
    caption: "Yüzeyi değiştir ve gelen yeşil ile mavi gücü birlikte ayarla. Gelen ve dönen çubuklar aynı ölçeği kullanır.",
    alt: "Kırmızı, yeşil ve mavi için üç satır. Her satırda gelen güç ve seçilen yüzeyden dönen güç ayrı çubuklarla karşılaştırılıyor.",
    steps: sampleSurfaces.map(surface => surface.title),
    param: { label: "Gelen yeşil ve mavi güç", min: 0, max: 100, step: 10, init: 100, unit: " birim" },
    h: 393,
    draw: materialDiagram,
  }),
  [materialColorSolutionTitle]: mk({
    caption: "Aynı kırmızı lambada kırmızı elma modelinden daha fazla ışık geri döner.",
    alt: "Yaprak modelinde kırmızı güç 9 birim, elma modelinde 55 birim.",
    h: 220,
    draw: materialSolution,
  }),
};
