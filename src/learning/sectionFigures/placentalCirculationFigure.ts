import { placentalCirculationStages } from "../placentalCirculation";
import { A, B, L, R, S, T, mk } from "./biologyFigures060Kit";
import type { El, Tone } from "./figureKit";

export const placentalCirculationFigure = mk({
  caption: "Plasenta ve kordonun dolaşım şeması. Üst bölüm anne kanını, villus içi ve alt bölüm fetal kanı gösterir. Üçüncü adımda kesikli oklar madde alışverişini gösterir.",
  alt: "Üstte anne atardamar ve toplardamarı, ortada anne kanının çevrelediği fetal villus, altta iki göbek atardamarı ve bir göbek toplardamarı. Madde okları damar kanının akış oklarından ayrıdır.",
  h: 527,
  steps: placentalCirculationStages.map(stage => stage.name),
  draw: (_value, step) => {
    const mother: Tone = step === 0 ? "warn" : "muted";
    const fetal: Tone = step === 1 ? "b" : "muted";
    const venous: Tone = step === 1 ? "c" : "muted";
    const els: El[] = [
      ...B(266, 38, "Anne dolaşımı", { w: 273, tone: "warn" }),
      R(31, 128, 502, 320, { tone: mother, fill: mother }),
      A(98, 70, 98, 151, mother),
      A(435, 151, 435, 70, mother),
      S([[98, 155], [163, 186], [254, 181], [362, 182], [435, 151]], { tone: mother, open: true, bold: step === 0 }),
      T(115, 101, "Atardamar", "e", { tone: mother, bold: step === 0 }),
      T(422, 102, "Toplardamar", "w", { tone: mother, bold: step === 0 }),
      S([[181, 320], [189, 281], [190, 248], [210, 204], [268, 187], [318, 212], [339, 257], [341, 295], [350, 320]], { tone: "b", fill: "b", bold: true }),
      T(266, 221, "Fetal villus", "c", { tone: "b", bold: true }),
      ...B(266, 482, "Fetüs", { w: 240, tone: "b" }),
      A(169, 452, 169, 324, fetal, { bold: step === 1 }),
      A(212, 452, 212, 286, fetal, { bold: step === 1 }),
      L(169, 324, 212, 286, { tone: fetal, bold: step === 1 }),
      S([[212, 286], [231, 252], [265, 249], [300, 259], [337, 303]], { tone: fetal, open: true, bold: step === 1 }),
      A(338, 305, 338, 452, venous, { bold: step === 1 }),
      T(121, 385, "2 arter", "w", { tone: fetal, bold: step === 1 }),
      T(363, 385, "1 ven", "e", { tone: venous, bold: step === 1 }),
    ];
    if (step === 2) {
      els.push(
        T(93, 227, "O₂, besin", "c", { tone: "c", bold: true }),
        T(93, 250, "ve IgG", "c", { tone: "c" }),
        A(132, 257, 201, 275, "c", { dash: true, bold: true }),
        T(419, 227, "CO₂ ve", "c", { tone: "warn", bold: true }),
        T(419, 250, "atıklar", "c", { tone: "warn" }),
        A(321, 275, 383, 257, "warn", { dash: true, bold: true }),
      );
    }
    return { els, readout: [placentalCirculationStages[step].detail] };
  },
});
