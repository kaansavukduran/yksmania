import { spectralBands, spectralFilterCases, spectralFilterSolutionTitle, spectralFilterTitle, spectralTransmission, type SpectralBand } from "../mebiSpectralFilter";
import { poly, txt, v, type El, type FigureDef } from "./figureKit";

const shades = ["#d42235", "#d77611", "#b08b00", "#188748", "#216abd", "#8543ad"] as const;

function bandArrow(start: number, end: number, y: number, swatch: `#${string}`, width: number): El {
  const tip = 0.24;
  return poly([
    v(start, y + width), v(end - tip, y + width), v(end - tip, y + width * 2.3), v(end, y),
    v(end - tip, y - width * 2.3), v(end - tip, y - width), v(start, y - width),
  ], { bare: true, swatch });
}

const drawBands = (caseIndex: number, activeBands: readonly SpectralBand[]) => {
  const { filter, swatch } = spectralFilterCases[caseIndex];
  const els: El[] = [
    txt(v(-2.1, 3.35), "Gelen ışık", "c", { bold: true }),
    txt(v(2.6, 3.35), "Geçen ışık", "c", { bold: true }),
    poly([v(-0.2, 2.95), v(0.2, 2.95), v(0.2, -2.6), v(-0.2, -2.6)], { bare: true, swatch }),
    txt(v(0, -2.85), `${filter} filtre`, "s", { tone: "ink", bold: true }),
  ];
  spectralBands.forEach((band, index) => {
    if (!activeBands.includes(band)) return;
    const y = 2.48 - index * .94;
    const color = shades[index];
    const state = spectralTransmission(caseIndex, band);
    els.push(txt(v(-3.8, y), band, "w", { tone: "ink" }), bandArrow(-3.7, -0.24, y, color, .055));
    if (state !== "yok") {
      els.push(bandArrow(0.24, 4.25, y, color, state === "güçlü" ? .085 : .035));
      els.push(txt(v(4.3, y), state, "e", { tone: "ink" }));
    }
  });
  const list = (state: "güçlü" | "zayıf" | "yok") => activeBands.filter(band => spectralTransmission(caseIndex, band) === state).join(", ") || "yok";
  return { els, readout: [
    `Güçlü geçen: ${list("güçlü")}.`,
    `Zayıf geçen: ${list("zayıf")}.`,
    `Geçişi gösterilmeyen: ${list("yok")}.`,
  ] };
};

export const spectralFilterFigures = {
  [spectralFilterTitle]: {
    caption: "Dört filtre arasında ilerle. Kalın ok güçlü, ince ok zayıf geçişi gösterir. Filtrenin öbür yanında ok yoksa kaynak şeması o şeritte geçiş göstermiyor.",
    alt: "Soldan altı farklı tayf şeridi filtreye gelir. Kalın ve ince çıkış okları ile güçlü ve zayıf geçiş ayrılır.",
    steps: spectralFilterCases.map(({ filter }) => `${filter} filtre`),
    draw: (_value, step) => drawBands(step, spectralBands),
  },
  [spectralFilterSolutionTitle]: {
    caption: "Kırmızı şerit kalın, turuncu şerit ince okla sürer. İki ok farklı güçte geçişi gösterir.",
    alt: "Kırmızı filtrenin çıkışında kırmızı ve turuncu ışık. Kırmızı ok daha kalın.",
    draw: () => drawBands(0, ["kırmızı", "turuncu"]),
  },
} satisfies Record<string, FigureDef>;
