import { stemCellLineages, stemCellSource } from "../stemCellEvidence";
import { A, B, L, T, mk } from "./biologyFigures060Kit";

export const stemCellLineagesFigure = {
  ...mk({
    h: 379,
    caption: "Üç kök hücre kaynağının nitel soy şeması. Her adımda gösterilen oklar seçili kaynağın verebildiği örnek hücre tiplerine gider.",
    alt: "Üstte seçilen kök hücre kaynağı. Altta bu kaynaktan gelişebilen örnek hücre tipleri ayrı kutularda. Çizgiler soy ilişkisini gösterir.",
    steps: stemCellLineages.map(({ stage }) => stage),
    draw: (_value, step) => {
      const { source, branches, readout } = stemCellLineages[step];
      const centers = branches.length === 2 ? [142, 390] : [96, 266, 436];
      const branchWidth = branches.length === 2 ? 210 : 158;
      return {
        els: [
          ...B(266, 73, source, { w: 338, bold: true, tone: "a" }),
          L(266, 111, 266, 173, { tone: "c" }),
          L(centers[0], 173, centers[centers.length - 1], 173, { tone: "c" }),
          ...branches.flatMap((label, index) => [
            A(centers[index], 173, centers[index], 241, "c"),
            ...B(centers[index], 282, label, { w: branchWidth, tone: "c" }),
          ]),
          T(266, 346, "Farklılaşma örnekleri", "c", { bold: true }),
        ],
        readout: [readout],
      };
    },
  }),
  source: stemCellSource,
};
