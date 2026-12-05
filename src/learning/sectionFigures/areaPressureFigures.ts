import { groundPairs, groundPressure, loadPressureTitle, pressureAreaToolTitle, snowshoePressureTitle, toolPairs } from "../areaPressure";
import { fmt, poly, seg, txt, v, vec, type FigureDef } from "./figureKit";

function tools(index: number) {
  const { label, force, small, large, unit, toMetresSquared, detail } = toolPairs[index];
  const narrowHalf = .45 * small / large;
  const nail = [
    poly([v(-1.19, .45), v(-1.19, -.45), v(1.19, -narrowHalf), v(1.19, narrowHalf)], { tone: "a", fill: "a" }),
    seg(v(-1.19, -.45), v(-1.19, .45), { tone: "b", bold: true }),
    seg(v(1.19, -narrowHalf), v(1.19, narrowHalf), { tone: "c", bold: true }),
    vec(v(-2.49, 0), v(-1.27, 0), { tone: "warn", bold: true }),
    vec(v(2.49, 0), v(1.27, 0), { tone: "warn", bold: true }),
    txt(v(-1.9, .38), `${force} N`, "c", { small: true }),
    txt(v(1.9, .38), `${force} N`, "c", { small: true }),
    txt(v(-1.19, -.8), `${large} ${unit}`, "c", { small: true }),
    txt(v(1.19, -.8), `${small} ${unit}`, "c", { small: true }),
  ];
  const blade = [
    seg(v(-2.57, -.67), v(2.57, -.67), { tone: "muted" }),
    poly([v(-1.42, .55), v(-.64, .55), v(-.99 + narrowHalf, -.67), v(-.99 - narrowHalf, -.67)], { tone: "a", fill: "a" }),
    poly([v(.64, .55), v(1.42, .55), v(1.44, -.67), v(.62, -.67)], { tone: "b", fill: "b" }),
    vec(v(-1, 1.54), v(-1, .65), { tone: "warn", bold: true }),
    vec(v(1, 1.54), v(1, .65), { tone: "warn", bold: true }),
    txt(v(-1.64, 1.04), `${force} N`, "c", { small: true }),
    txt(v(1.64, 1.04), `${force} N`, "c", { small: true }),
    txt(v(-1.0, -1.03), `${small} ${unit}`, "c", { small: true }),
    txt(v(1.0, -1.03), `${large} ${unit}`, "c", { small: true }),
  ];
  return {
    els: [txt(v(0, 1.88), label, "c", { bold: true }), ...(index === 0 ? nail : blade)],
    readout: [
      detail,
      `Dar temas: ${fmt(groundPressure(force, small * toMetresSquared) / 1000, 0)} kPa. Geniş temas: ${fmt(groundPressure(force, large * toMetresSquared) / 1000, 0)} kPa.`,
    ],
  };
}

function surface(kind: keyof typeof groundPairs, wide: boolean) {
  const { force, small, large, narrow, wide: broad } = groundPairs[kind];
  const area = wide ? large : small;
  const pressure = groundPressure(force, area);
  const half = 1.84 * area / large;
  const outline = poly([v(-half, 0), v(half, 0), v(half, .64), v(-half, .64)], { tone: "a", fill: "a" });
  return {
    els: [
      seg(v(-2.64, 0), v(2.64, 0), { tone: "muted" }),
      outline,
      vec(v(0, 1.51), v(0, .7), { tone: "warn", bold: true }),
      seg(v(-half, 0), v(half, 0), { tone: "c", bold: true }),
      txt(v(0, 1.77), `Dik kuvvet ${fmt(force, 0)} N`, "c", { bold: true }),
      txt(v(0, -.45), `${wide ? broad : narrow} · ${fmt(area, 3)} m²`, "c", { small: true }),
      txt(v(0, -.89), `${fmt(pressure, 0)} Pa`, "c", { bold: true, tone: "c" }),
    ],
    readout: [`Toplam temas alanı ${fmt(area, 3)} m². Dik kuvvet ${fmt(force, 0)} N. Ortalama basınç ${fmt(pressure, 0)} Pa.`],
  };
}

export const areaPressureFigures = {
  [pressureAreaToolTitle]: {
    caption: "Eş büyüklükteki iki kuvvetin farklı alanlara yayılmasını karşılaştır.",
    alt: "İki eş kuvvet oku, altında biri dar biri geniş iki temas şeması. Alan sayıları ve ortalama basınç karşılaştırılır.",
    steps: toolPairs.map(item => item.label),
    draw: (_unused, step) => tools(step),
  },
  [snowshoePressureTitle]: {
    caption: "Kuvvet sabit kalırken normal tabandan geniş kar ayakkabısına geç.",
    alt: "Normal ayakkabı ve kar ayakkabısı için aynı 500 newton yük. Gösterilen temas kenarı genişlerken ortalama basınç azalır.",
    steps: [groundPairs.snow.narrow, groundPairs.snow.wide],
    draw: (_unused, step) => surface("snow", step === 1),
  },
  [loadPressureTitle]: {
    caption: "Aynı araç yükünü farklı toplam temas alanlarına dağıt.",
    alt: "Aynı kuvvetle dar ve geniş toplam temas alanları. Hesap zemine değen alanı kullanır.",
    steps: [groundPairs.vehicle.narrow, groundPairs.vehicle.wide],
    draw: (_unused, step) => surface("vehicle", step === 1),
  },
} satisfies Record<string, FigureDef>;
