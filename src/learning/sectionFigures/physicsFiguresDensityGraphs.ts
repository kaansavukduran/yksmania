import {
  comparisonMassGrams, densityGraphModes, densityGraphSolutionTitle, densityGraphsTitle,
  densityMaterials, densityMeasurements, equalMassDensityTitle,
} from "../mebiDensityGraphs";
import { ball, circle, fmt, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

const referenceDensity = 2;

function equalMassFrame() {
  return {
    els: densityMaterials.flatMap(({ name, density, tone }, i) => {
      const volume = comparisonMassGrams / density;
      const a = Math.cbrt(volume) * .68;
      const x = i === 0 ? -2.25 : 2.05;
      const h = a * .25;
      const left = x - a / 2;
      const right = x + a / 2;
      return [
        poly([v(left, .25), v(right, .25), v(right, a + .25), v(left, a + .25)], { tone, fill: tone }),
        poly([v(left, a + .25), v(right, a + .25), v(right + h, a + h + .25), v(left + h, a + h + .25)], { tone, fill: tone }),
        poly([v(right, .25), v(right + h, h + .25), v(right + h, a + h + .25), v(right, a + .25)], { tone, fill: tone }),
        seg(v(x - 1.85, .25), v(x + 1.85, .25), { tone: "ink", bold: true }),
        circle(v(x, -.55), .65, { tone: "ink", fill: "muted" }),
        seg(v(x, -.55), v(x + .29, -.23), { tone: "c", bold: true }),
        txt(v(x, -.85), `${fmt(comparisonMassGrams)} g`, "c", { small: true }),
        txt(v(x, -1.46), `${name} · ${fmt(volume)} cm³`, "c", { bold: true }),
      ];
    }),
    readout: densityMaterials.map(({ name, density }) => `${name}: ${fmt(comparisonMassGrams)} g / ${fmt(density, 2)} g/cm³ = ${fmt(comparisonMassGrams / density)} cm³.`),
  };
}

function plotDensity(density: number, mode: number, slopeTriangle = false) {
  const axis = densityGraphModes[mode];
  const samples = densityMeasurements(density);
  const xValue = (sample: (typeof samples)[number]) => mode === 2 ? sample.mass : sample.volume;
  const yValue = (sample: (typeof samples)[number]) => mode === 0 ? sample.mass : sample.density;
  const x = (value: number) => value * 6 / (mode === 2 ? 90 : 30);
  const y = (value: number) => value * 3.4 / (mode === 0 ? 90 : 3);
  const first = samples[0];
  const last = samples[2];
  const end = v(x(xValue(last)), y(yValue(last)));
  const start = v(x(xValue(first)), y(yValue(first)));
  const els: El[] = [
    vec(v(0, 0), v(6.65, 0), { tone: "ink" }),
    vec(v(0, 0), v(0, 3.95), { tone: "ink" }),
    txt(v(0, 4.04), axis.y, "n", { bold: true, small: true }),
    txt(v(6, -.64), axis.x, "s", { bold: true, small: true }),
    txt(v(-.12, -.1), "0", "sw", { small: true }),
    seg(mode === 0 ? v(0, 0) : v(.12, end[1]), end, { tone: "b", bold: true }),
    ...samples.map((sample) => ball(v(x(xValue(sample)), y(yValue(sample))), .082, "c")),
    ...(mode === 2 ? [30, 60, 90] : [10, 20, 30]).flatMap((value) => [
      seg(v(x(value), -.08), v(x(value), .08), { tone: "ink" }),
      txt(v(x(value), -.15), fmt(value), "s", { small: true }),
    ]),
  ];
  if (mode === 0) {
    for (const value of [30, 60, 90]) {
      els.push(seg(v(-.08, y(value)), v(.08, y(value)), { tone: "ink" }), txt(v(-.15, y(value)), fmt(value), "w", { small: true }));
    }
  } else {
    els.push(txt(v(-.15, y(density)), fmt(density), "w", { small: true, bold: true }));
  }
  if (slopeTriangle) {
    const corner = v(end[0], start[1]);
    els.push(seg(start, corner, { tone: "c", dash: true }), seg(corner, end, { tone: "c", dash: true }));
  }
  return { els, readout: [
    mode === 0
      ? `Kütle-hacim grafiği. Özkütle (eğim) ${fmt(density)} g/cm³.`
      : `Özkütle ${fmt(density)} g/cm³ düzeyinde sabit. Grafiğin eğimi sıfırdır.`,
    samples.map((sample) => `${fmt(sample.volume)} cm³ için ${fmt(sample.mass)} g`).join(" · "),
  ] };
}

export const densityGraphFigures = {
  [equalMassDensityTitle]: {
    caption: "Terazi tabanlarında aynı kütle okunur. Modelde her küpün kenarı kendi hacminin küp köküyle çizilir.",
    alt: "Küçük bakır ve büyük tahta küpün kütleleri eşit. Tahtanın hacim etiketi daha büyük.",
    draw: equalMassFrame,
  },
  [densityGraphsTitle]: {
    caption: "Üç eksen eşleşmesi arasında ilerle. Özkütleyi değiştir ve aynı örneklerin üç grafikteki karşılığını gör.",
    alt: "Kütle-hacim grafiği eğik, özkütle-hacim ve özkütle-kütle grafikleri yatay doğrular gösterir.",
    steps: densityGraphModes.map(({ name }) => name),
    param: { label: "Özkütle", min: 1, max: 3, step: .5, init: referenceDensity, unit: " g/cm³" },
    draw: (value, step) => plotDensity(value, step),
  },
  [densityGraphSolutionTitle]: {
    caption: "Eğim üçgeninin yatay kenarı 20 cm³, düşey kenarı 40 g.",
    alt: "10 cm³ ve 20 g ile 30 cm³ ve 60 g noktaları bir eğim üçgeniyle bağlanır.",
    draw: () => plotDensity(referenceDensity, 0, true),
  },
} satisfies Record<string, FigureDef>;
