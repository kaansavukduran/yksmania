import { photosynthesisPlantPaths } from "../photosynthesisEvidenceRoles";
import { A, C, L, PL, R, S, T, mk } from "./biologyFigures060Kit";
import type { Tone } from "./figureKit";

export const photosynthesisMaterialPathsFigure = mk({
  h: 390,
  caption: "Yaprak ve kökün nitel şeması. Her adımda seçili ok bir madde yolu veya ışıkla enerji aktarımını gösterir.",
  alt: "Toprakta kök ve yukarıda üç yaprak. Sol üstten ışık yaprağa gelir. Su kökten gövdeye yükselir. Sağdan karbondioksit yaprağa girer, oksijen yapraktan sağ üste çıkar.",
  steps: photosynthesisPlantPaths.map(({ title }) => title),
  draw: (_value, step) => {
    const tone = (index: number): Tone => index === step ? "a" : "muted";
    return {
      els: [
        R(0, 298, 532, 390, { tone: "muted", fill: "muted", thin: true }),
        L(256, 297, 256, 128, { tone: "c", bold: true }),
        S([[256, 170], [209, 134], [160, 129], [190, 165], [225, 176]], { tone: "c", fill: "c" }),
        S([[256, 147], [302, 111], [351, 104], [330, 135], [294, 152]], { tone: "c", fill: "c" }),
        S([[256, 209], [301, 177], [349, 174], [328, 205], [293, 215]], { tone: "c", fill: "c" }),
        PL([[256, 296], [256, 319], [209, 348], [195, 376]], { tone: "c", open: true, bold: true }),
        PL([[256, 316], [282, 344], [335, 367]], { tone: "c", open: true, bold: true }),
        C(61, 63, 23, { tone: tone(0), fill: tone(0) }),
        A(94, 78, 166, 117, tone(0), { bold: step === 0 }),
        T(61, 105, "Işık", "c", { tone: tone(0), bold: step === 0 }),
        A(160, 363, 208, 337, tone(1), { bold: step === 1 }),
        A(238, 290, 238, 190, tone(1), { bold: step === 1 }),
        T(123, 358, "H₂O", "c", { tone: tone(1), bold: step === 1 }),
        A(474, 187, 359, 187, tone(2), { bold: step === 2 }),
        T(433, 164, "CO₂", "c", { tone: tone(2), bold: step === 2 }),
        A(355, 107, 439, 63, tone(3), { bold: step === 3 }),
        T(456, 49, "O₂", "c", { tone: tone(3), bold: step === 3 }),
      ],
      readout: [photosynthesisPlantPaths[step].readout],
    };
  },
});
