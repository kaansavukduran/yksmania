import { firstPopulationYear, lastPopulationYear, populationIndex, populationSeries, type PopulationPlace } from "../populationSeries";
import { fmt, poly, pt, seg, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

const yearPosition = (year: number) => (year - firstPopulationYear) / 4;
const formatCount = new Intl.NumberFormat("tr-TR");
const modes = [
  { label: "Türkiye", axis: "Milyon kişi", divisor: 1e6, scale: 0.063, marks: [0, 30, 60, 90] },
  { label: "Dünya", axis: "Milyar kişi", divisor: 1e9, scale: 0.63, marks: [0, 3, 6, 9] },
  { label: "Ortak endeks", axis: "1990 = 100", divisor: 1, scale: 0.092, marks: [100, 120, 140, 160] },
] as const;

export const populationSeriesFigure: FigureDef = {
  caption: "Yıl ortası nüfus tahminleriyle kurulan model. Yılı değiştir ve iki toplamı kendi ölçeğinde oku. Son adımda ortak başlangıç endeksinde karşılaştır.",
  alt: "1990–2024 arasında Türkiye ve dünya için yıl ortası nüfus tahminleri. İlk iki çizim ayrı eksenlerde toplam sayıyı, üçüncü çizim 1990 eşittir 100 endeksinde iki seriyi gösterir.",
  steps: modes.map(({ label }) => label),
  param: { label: "Yıl", min: firstPopulationYear, max: lastPopulationYear, step: 1, init: lastPopulationYear, plain: true },
  draw: (year, step) => {
    const row = populationSeries[year - firstPopulationYear];
    const config = modes[step];
    const useIndex = step === 2;
    const y = (value: number) => (value - config.marks[0]) * config.scale;
    const last = yearPosition(lastPopulationYear);
    const max = y(config.marks[3]);
    const x = yearPosition(year);
    const render = (place: PopulationPlace, tone: Tone) => {
      const height = (count: number) => y(useIndex ? populationIndex(count, place) : count / config.divisor);
      return [
        poly(populationSeries.map((item) => v(yearPosition(item.year), height(item[place]))), {
          tone, open: true, bold: true, dash: useIndex && place === "world",
        }),
        pt(v(x, height(row[place])), undefined, "n", tone, useIndex && place === "world"),
      ];
    };
    const els: El[] = [
      vec(v(-0.45, 0), v(last + 0.5, 0), { tone: "ink" }),
      vec(v(0, -0.25), v(0, max + 0.45), { tone: "ink" }),
      txt(v(0, max + 0.45), config.axis, "n", { small: true }),
      txt(v(last + 0.65, 0), "Yıl", "e", { small: true }),
      ...[1990, 2000, 2010, 2020].map((n) => txt(v(yearPosition(n), -0.15), String(n), "s", { small: true })),
      ...config.marks.map((n) => txt(v(-0.2, y(n)), String(n), "w", { small: true })),
      seg(v(x, 0), v(x, max), { tone: "muted", dash: true }),
      ...(step !== 1 ? render("turkey", "a") : []),
      ...(step !== 0 ? render("world", "b") : []),
    ];
    const counts = `${row.year} · Türkiye ${formatCount.format(row.turkey)} kişi. Dünya ${formatCount.format(row.world)} kişi.`;
    const indices = `Türkiye endeksi ${fmt(populationIndex(row.turkey, "turkey"), 2)}, dünya endeksi ${fmt(populationIndex(row.world, "world"), 2)}. Düz çizgi Türkiye’yi, kesikli çizgi dünyayı gösterir.`;
    return { els, readout: useIndex ? [counts, indices] : [counts, `Düşey eksen ${config.axis.toLocaleLowerCase("tr-TR")} olarak okunur.`] };
  },
};
