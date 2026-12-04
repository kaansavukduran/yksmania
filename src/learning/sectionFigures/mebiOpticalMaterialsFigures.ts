import { opticalMaterialCases, opticalMaterialExampleTitle, opticalMaterialTitle } from "../mebiOpticalMaterials";
import { A, L, R, T, mk } from "./biologyFigures060Kit";

function materialScene(step: number) {
  const sample = opticalMaterialCases[step] ?? opticalMaterialCases[0];
  const levels = [113, 151, 189];
  const incoming = levels.map(y => A(61, y, 227, y, "a"));
  const through = step === 2 ? [] : levels.map((y, i) => A(274, y, 469, step === 1 ? [69, 236, 110][i] : y, "b", { bold: true }));
  const reflected = step === 2 ? [A(230, 151, 152, 151, "warn", { bold: true })] : [];
  return {
    els: [
      T(248, 35, sample.label, "c", { bold: true }),
      R(234, 69, 268, 232, { tone: "ink", fill: step === 2 ? "ink" : "muted", bold: true }),
      ...(step === 1 ? [L(239, 109, 263, 98, { tone: "muted" }), L(239, 158, 263, 144, { tone: "muted" }), L(239, 202, 263, 190, { tone: "muted" })] : []),
      ...incoming,
      ...through,
      ...reflected,
      T(130, 270, "Gelen ışık", "c"),
      T(381, 270, sample.output, "c", { bold: true, tone: "b" }),
      ...(step === 2 ? [T(160, 130, "Yansıma", "c")] : []),
    ],
    readout: [sample.detail],
  };
}

export const mebiOpticalMaterialsFigures = {
  [opticalMaterialTitle]: mk({
    caption: "Aynı gelen ışığı üç levhada karşılaştır. Okların yönü geçme, dağılma ve geri yansımayı ayırır.",
    alt: "Solda levhaya giden üç ışın var. Çıkıştaki oklar saydam camda doğrultusunu koruyor, buzlu camda dağılıyor, metal levhadan arkaya geçen ışın görünmüyor.",
    steps: opticalMaterialCases.map(({ label }) => label),
    h: 312,
    draw: (_, step) => materialScene(step),
  }),
  [opticalMaterialExampleTitle]: mk({
    caption: "Buzlu camın arkasına ışık geçer. Farklı yönlerde ilerleyen ışınlar ayrıntıları görmeyi zorlaştırır.",
    alt: "Buzlu camdan geçen ışınların sağa doğru farklı yönlere dağıldığı bir şema.",
    h: 312,
    draw: () => materialScene(1),
  }),
};
