import { multipleMembership, primeRegionSets, primeRegionValues } from "../primeRegions";
import { circle, pt, txt, v, type El, type FigureDef, type Tone, type V } from "./figureKit";

const centers = [v(-1.3, 0.8), v(1.3, 0.8), v(0, -1.5)] as const;
const tones: readonly Tone[] = ["b", "a", "c"];
const regions: Readonly<Record<string, V>> = {
  A: v(-2.65, 1.1), B: v(2.65, 1.1), C: v(0, -2.85),
  AB: v(0, 1.72), AC: v(-1.45, -0.5), BC: v(1.45, -0.5),
  ABC: v(0, 0.1), "": v(3.8, -2.35),
};

export const primeRegionsFigure: FigureDef = {
  caption: "Sayıları sırayla seç. Noktanın hangi çemberlerin içinde kaldığını ve kalanları kontrol et.",
  alt: "Üç örtüşen çember sırasıyla 3’ün, 2’nin ve 5’in pozitif katı olan A, B ve C kümelerini gösterir. Seçilen sayı üyeliğine göre çemberlerin ortak veya ayrı bölgesine yerleşir. Üyelik bilgisi altta yazılıdır.",
  steps: primeRegionValues.map(value => `${value} sayısını yerleştir`),
  draw: (_value, step) => {
    const value = primeRegionValues[step];
    const members = multipleMembership(value);
    const els: El[] = centers.map((center, index) => circle(center, 2.2, { tone: tones[index], bold: true }));
    els.push(txt(v(-2.1, 3.45), "A · 3’ün katı", "c", { tone: "b", bold: true }));
    els.push(txt(v(2.1, 3.45), "B · 2’nin katı", "c", { tone: "a", bold: true }));
    els.push(txt(v(0, -4.1), "C · 5’in katı", "c", { tone: "c", bold: true }));
    els.push(pt(regions[members], String(value), "n", "ink"));
    return { els, readout: [
      `${value} için kalanlar: ${primeRegionSets.map(({ letter, prime }) => `${letter}: ${value % prime}`).join(", ")}.`,
      members ? `${value}, ${[...members].join(", ")} kümelerinde.` : `${value}, üç kümenin de dışında.`,
    ] };
  },
};
