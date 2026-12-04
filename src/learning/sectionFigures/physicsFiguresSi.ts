import { siForceSolutionTitle, siQuantities, siReadingTitle } from "../mebiSiMeasurement";
import { poly, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

const box = (x: number, y: number, w: number, h: number, tone: Tone): El =>
  poly([v(x - w, y - h), v(x + w, y - h), v(x + w, y + h), v(x - w, y + h)], { tone, fill: tone });

const reading: FigureDef = {
  caption: "Seçili büyüklük, SI birimi ve ölçüm yolu üç ayrı katmanda. Metrenin m sembolü ile kütlenin m simgesini farklı yerlerde oku.",
  alt: "Nicelik ve sembolü, SI biriminin adı ve sembolü, en altta ölçüm aracı veya hesap yöntemi üç ayrı kutuda.",
  steps: siQuantities.map(({ quantity }) => quantity),
  draw: (_value, step) => {
    const { quantity, symbol, unit, unitSymbol, instrument, observation } = siQuantities[step];
    const method = instrument === "Bilinen molar kütleyle hesaplanabilir" ? "Molar kütleyle hesap" : instrument;
    const rows = [
      { y: 3.0, label: "Büyüklük", text: `${quantity} (${symbol})`, tone: "b" },
      { y: 0.75, label: "SI birimi", text: `${unit} (${unitSymbol})`, tone: "c" },
      { y: -1.5, label: "Araç veya yöntem", text: method, tone: "a" },
    ] as const;
    const els: El[] = [
      vec(v(0, 2.15), v(0, 1.55), { tone: "muted" }),
      vec(v(0, -.11), v(0, -.72), { tone: "muted" }),
    ];
    rows.forEach(({ y, label, text, tone }) => els.push(
      box(0, y, 4.3, .73, tone),
      txt(v(-3.92, y + .35), label, "e", { tone: "ink", small: true }),
      txt(v(0, y - .24), text, "c", { tone: "ink", bold: true }),
    ));
    return { els, readout: [`${quantity} için SI birimi ${unit} (${unitSymbol}).`, observation] };
  },
};

const force: FigureDef = {
  caption: "2 kg ile 3 m/s²’yi çarp. Son satırda temel birimlerin oluşturduğu newtonu oku.",
  alt: "Kütle birimi kg ile ivme birimi m/s² iki üst kutuda. İki ok N = kg·m/s² yazan kutuda birleşir.",
  draw: () => ({
    els: [
      box(-2.65, 2.0, 2.15, .72, "b"), box(2.65, 2.0, 2.15, .72, "c"),
      txt(v(-2.65, 2.05), "Kütle · kg", "c", { bold: true }), txt(v(2.65, 2.05), "İvme · m/s²", "c", { bold: true }),
      vec(v(-2.65, 1.2), v(-1.5, .05), { tone: "b" }), vec(v(2.65, 1.2), v(1.5, .05), { tone: "c" }),
      box(0, -.85, 2.5, .73, "a"), txt(v(0, -.85), "N = kg·m/s²", "c", { bold: true }),
    ],
    readout: ["2 kg × 3 m/s² = 6 N.", "Kuvvetin birimi kilogram, metre ve saniyeden türetilir."],
  }),
};

export const siMeasurementFigures = {
  [siReadingTitle]: reading,
  [siForceSolutionTitle]: force,
} satisfies Record<string, FigureDef>;
