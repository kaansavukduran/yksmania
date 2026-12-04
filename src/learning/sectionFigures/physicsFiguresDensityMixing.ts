import {
  heavyVolume, mixByVolume, mixingDensities, mixtureDensityTitle, mixtureSolutionTitle, oilAndWaterTitle,
} from "../mebiDensityMixing";
import { ball, fmt, poly, seg, txt, v, vec, type FigureDef } from "./figureKit";

function drawOilAndWater() {
  return {
    els: [
      poly([v(-2.25, .8), v(.3, .8), v(.3, 1.93), v(-2.25, 1.93)], { tone: "b", fill: "b" }),
      poly([v(-2.25, 1.93), v(.3, 1.93), v(.3, 2.87), v(-2.25, 2.87)], { tone: "warn", fill: "warn" }),
      poly([v(-2.25, 3.25), v(-2.25, .8), v(.3, .8), v(.3, 3.25)], { tone: "ink", open: true, bold: true }),
      vec(v(.31, 2.37), v(1.02, 2.37), { tone: "warn" }),
      vec(v(.31, 1.35), v(1.02, 1.35), { tone: "b" }),
      txt(v(1.15, 2.37), "Zeytinyağı", "e", { tone: "warn", bold: true }),
      txt(v(1.15, 1.35), "Su", "e", { tone: "b", bold: true }),
    ],
    readout: ["Üstte zeytinyağı, altta su. Kabın içinde iki ayrı sıvı katmanı görülür."],
  };
}

function drawMixture(lightVolume: number) {
  const result = mixByVolume(lightVolume);
  const { light, heavy } = mixingDensities;
  const midpoint = (light + heavy) / 2;
  const x = (value: number) => (value - midpoint) * 19;
  const mixX = x(result.density);
  return {
    els: [
      vec(v(-4.6, 0), v(4.6, 0), { tone: "ink" }),
      ...[light, midpoint, heavy].flatMap((value) => [
        seg(v(x(value), -.12), v(x(value), .12), { tone: "ink" }),
        txt(v(x(value), -.35), fmt(value), "s", { bold: true }),
      ]),
      txt(v(x(light), .53), "Hafif sıvı", "c", { tone: "b", small: true }),
      txt(v(x(heavy), .53), "Yoğun sıvı", "c", { tone: "warn", small: true }),
      seg(v(mixX, .18), v(mixX, 1.4), { tone: "c", dash: true }),
      ball(v(mixX, 0), .11, "c"),
      txt(v(mixX, 1.67), `Karışım ${fmt(result.density, 3)}`, "c", { tone: "c", bold: true }),
      txt(v(0, -1.43), "g/cm³", "s", { small: true }),
    ],
    readout: [
      `Hafif sıvı ${lightVolume} cm³ ve ${fmt(result.lightMass)} g. Yoğun sıvı ${heavyVolume} cm³ ve ${fmt(result.heavyMass)} g.`,
      `${fmt(result.mass)} g / ${result.volume} cm³ ${Number(result.density.toFixed(3)) === result.density ? "=" : "≈"} ${fmt(result.density, 3)} g/cm³.`,
      lightVolume === heavyVolume ? "Hacimler eşit. Karışım işareti ortada."
        : lightVolume > heavyVolume ? "Karışım işareti 0,8 g/cm³’e daha yakın."
          : "Karışım işareti 1,2 g/cm³’e daha yakın.",
    ],
  };
}

export const densityMixingFigures = {
  [oilAndWaterTitle]: {
    caption: "Durgun kaptaki ayrı su ve zeytinyağı katmanlarını incele.",
    alt: "Şeffaf kapta zeytinyağı üstte, su altta; her katmanın kendi etiketi var.",
    draw: drawOilAndWater,
  },
  [mixtureDensityTitle]: {
    caption: "Daha az yoğun sıvının hacmini değiştir. Karışım işaretinin iki uç arasındaki yerini izle.",
    alt: "0,8 ile 1,2 g/cm³ arasında sayı doğrusu. Karışımın konumu hacimlerin oranıyla değişir.",
    param: { label: "Hafif sıvı hacmi", min: 10, max: 40, step: 5, init: 20, unit: " cm³" },
    draw: drawMixture,
  },
  [mixtureSolutionTitle]: {
    caption: "30 ve 20 cm³ hacimli eşit kütleli sıvıların karışımı 0,96 g/cm³.",
    alt: "Karışım noktası 0,8 ile 1 arasındadır. İki bileşen arasında 0,8’e daha yakındır.",
    draw: () => drawMixture(30),
  },
} satisfies Record<string, FigureDef>;
