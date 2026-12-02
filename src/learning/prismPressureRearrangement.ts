import type { WorkedExample } from "./guides/types";
import { poly, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const prismRearrangementTitle = "İki yarım prizma yan yana ve üst üste";

const blockHeight = 1.65;

const states = [
  { label: "Bütün prizma", pieces: [{ x: -2, y: 0, width: 4 }] },
  { label: "Tek yarım", pieces: [{ x: -1, y: 0, width: 2 }] },
  { label: "Yan yana", pieces: [{ x: -2.2, y: 0, width: 2 }, { x: 0.2, y: 0, width: 2 }] },
  { label: "Üst üste", pieces: [{ x: -1, y: 0, width: 2 }, { x: -1, y: blockHeight, width: 2 }] },
] as const;

export function prismRearrangement(index: number) {
  const { pieces } = states[index];
  const weight = pieces.reduce((sum, piece) => sum + piece.width / 4, 0);
  const area = pieces.reduce((sum, piece) => piece.y === 0 ? sum + piece.width / 4 : sum, 0);
  return {
    weight,
    area,
    weightLabel: weight === 1 ? "G" : "G/2",
    areaLabel: area === 1 ? "A" : "A/2",
    relativePressure: weight / area === 2 ? "2P" : "P",
  };
}

export const prismRearrangementFigure: FigureDef = {
  caption: "Düzen değişince ağırlığı ve zemine değen yüzeyi ayrı takip et.",
  alt: "Homojen prizma düşeyden ikiye kesiliyor. Dört adımda bütün prizma, tek yarım, iki parça yan yana ve iki parça üst üste durumu açılır. Yere değen kenarlar kalın çizilir.",
  steps: states.map(({ label }) => label),
  draw: (_, step) => {
    const { pieces } = states[step];
    const { relativePressure, weightLabel, areaLabel } = prismRearrangement(step);
    return {
      els: [
        seg(v(-3, 0), v(3, 0), { tone: "muted", bold: true }),
        ...pieces.flatMap(({ x, y, width }) => {
          const top = y + blockHeight;
          return [
            poly([v(x, y), v(x + width, y), v(x + width, top), v(x, top)], { tone: y === 0 ? "a" : "b", fill: y === 0 ? "a" : "b" }),
            txt(v(x + width / 2, y + blockHeight / 2), width === 4 ? "G" : "G/2", "c", { bold: true }),
            ...(y === 0 ? [seg(v(x, 0), v(x + width, 0), { tone: "c", bold: true })] : []),
          ];
        }),
      ],
      readout: [
        `Zemine ulaşan toplam kuvvet ${weightLabel}. Temas alanı ${areaLabel}.`,
        `İlk basınca göre basınç ${relativePressure}.`,
      ],
    };
  },
};

const prismRearrangementExample: WorkedExample = {
  title: "Kesilmiş prizmanın basıncını karşılaştır",
  scopeNote: "Ek pratik",
  prompt: "Homojen dik prizma G ağırlığında ve A taban alanıyla yatay zeminde duruyor. Düşeyden iki eş parçaya bölünüyor. İlk basınca P dersek, tek parça, yan yana iki parça ve üst üste iki parça kaç P yapar?",
  strategy: "Her düzen için zemine ulaşan yükü ve temas alanını ayrı yaz.",
  steps: [
    { label: "Tek yarım", expression: "(G/2) / (A/2) = P", explanation: "Ağırlık ve alan aynı oranda yarıya iner.", figureTitle: prismRearrangementTitle },
    { label: "İki yarım yan yana", expression: "G / A = P", explanation: "İkisi de zemine değdiğinden toplam alan tekrar A. Yükün tamamı zemine iletilir." },
    { label: "İki yarım üst üste", expression: "G / (A/2) = 2P", explanation: "Zemine yalnız alt parça değer. Üst parçanın ağırlığı alt parçadan zemine iletilir." },
  ],
  answer: "Tek yarım P, yan yana P, üst üste 2P.",
  check: "Yan yana düzeni ile üst üste düzeni aynı ağırlıkta. Üst üste yarı alan kaldığı için basınç ikiye katlanır.",
  pitfall: "Üst bloğun yüzeyini de zeminle temas ediyormuş gibi alana ekleme.",
};

export const prismRearrangementSupplement = {
  title: prismRearrangementTitle,
  figureTitle: prismRearrangementTitle,
  appendSection: true as const,
  paragraphs: [
    "Düşeyden kesilen eş parçaların yüksekliği aynı kalır. Her parçanın ağırlığı ve yere değen alanı birlikte yarıya iner. Yalnız bir yarım zemindeyse ikisi de yarıya indiğinden basınç aynı kalır.",
    "İki yarım yan yanaysa ikisinin tabanı da zemine değer. Üst üste dizilince iki parça birden ağırlık yapar, yere yalnız alttaki taban değer. Basınç hesabından önce bu yüzeyi şekil üzerinde bul.",
  ],
  summary: "Tek yarımda (G/2)/(A/2) = P. Yan yana G/A = P. Üst üste G/(A/2) = 2P.",
  table: {
    layout: "table" as const,
    headers: ["Düzen", "Zeminin taşıdığı yük", "Zemine değen alan", "İlk basınca göre"],
    rows: states.map(({ label }, i) => {
      const { relativePressure, weightLabel, areaLabel } = prismRearrangement(i);
      return [label, weightLabel, areaLabel, relativePressure];
    }),
  },
  examples: [prismRearrangementExample],
};
