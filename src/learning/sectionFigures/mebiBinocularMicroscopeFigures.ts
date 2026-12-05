import { microscopeHeadTitle, microscopePowers, microscopeSolutionTitle } from "../mebiBinocularMicroscope";
import { A, L, PL, R, T, mk } from "./biologyFigures060Kit";

function microscopeDiagram(reflectedPercent: number, step: number) {
  const { left, right } = microscopePowers(reflectedPercent);
  return {
    els: [
      T(165, 35, "Sol göz merceği", "c", { bold: true }),
      T(385, 35, "Sağ göz merceği", "c", { bold: true }),
      R(142, 64, 188, 82, { tone: "b", fill: "b" }),
      R(362, 64, 408, 82, { tone: "b", fill: "b" }),
      R(142, 166, 188, 212, { tone: "a", fill: "a" }),
      L(142, 212, 188, 166, { tone: "a", bold: true }),
      T(98, 197, "Ayırıcı", "w", { tone: "a", bold: true }),
      PL([[356, 218], [414, 160], [356, 160]], { tone: "b", fill: "b" }),
      T(408, 253, "Dik prizma", "c", { tone: "b", bold: true }),
      R(135, 278, 195, 294, { tone: "b", fill: "b" }),
      T(213, 292, "Objektif", "e", { tone: "b", bold: true }),
      L(111, 337, 218, 337, { tone: "muted", bold: true }),
      R(153, 328, 177, 335, { tone: "c", fill: "c" }),
      T(165, 365, "Örnek", "c", { tone: "c", bold: true }),
      A(165, 325, 165, 189, "warn", { bold: true }),
      ...(step === 0 ? [] : [
        A(165, 189, 165, 85, "warn", { bold: left >= 50 }),
        A(165, 189, 385, 189, "warn", { bold: right >= 50 }),
        A(385, 189, 385, 85, "warn", { bold: right >= 50 }),
        T(165, 115, `${left} birim`, "w", { tone: "warn", bold: true }),
        T(385, 115, `${right} birim`, "e", { tone: "warn", bold: true }),
      ]),
    ],
    readout: [
      "Örnekten gelen 100 birimlik demet objektiften başlığa ulaşır.",
      ...(step === 0 ? [] : [
        `Sol göz merceğine ${left} birim, sağ göz merceğine ${right} birim gider.`,
        "Sağdaki prizma ışığı yana gittiği yoldan yukarı çevirir.",
      ]),
    ],
  };
}

export const microscopeHeadFigures = {
  [microscopeHeadTitle]: mk({
    caption: "Önce objektiften başlığa gelen yolu izle. İleri ile iki kolu aç ve sağa yansıyan payı değiştir.",
    alt: "Örnek altta, objektif üstünde. Başlıktaki ayırıcıya gelen ışık iki yola ayrılır. Sağdaki dik prizma ikinci yolu yukarı çevirir. Değerler çizimin altında okunur.",
    steps: ["Örnekten gelen ışık", "İki göz merceğine giden ışık"],
    param: { label: "Sağ kola yansıyan pay", min: 20, max: 80, step: 10, init: 50, unit: " %" },
    h: 383,
    draw: microscopeDiagram,
  }),
  [microscopeSolutionTitle]: mk({
    caption: "Sağa 40 birim yansıyınca solda 60 birim kalır.",
    alt: "Sol göz merceği 60 birim alır. Sağdaki prizma 40 birimi sağ göz merceğine yönlendirir.",
    h: 383,
    draw: () => microscopeDiagram(40, 1),
  }),
};
