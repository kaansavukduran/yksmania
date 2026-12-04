import { communityRolesStages } from "../communityRolesEvidence";
import { A, B, L, mk } from "./biologyFigures060Kit";

export const communityRolesFigure = mk({
  caption: "Örnek komünite şemasında seçilen gözlemin iki kolunu oku. Her kol ayrı bir ölçüt, kullanım veya ekolojik etkiyi gösterir.",
  alt: "Üstte seçilen durum, iki alt kutuda ilişkili gözlemler bulunur. Okların açıkladığı bilgi şeklin altında metinle verilir.",
  h: 255,
  steps: communityRolesStages.map(stage => stage.title),
  draw: (_value, step) => {
    const stage = communityRolesStages[step];
    const centers = [132, 400];
    return {
      els: [
        ...B(266, 52, stage.evidence, { w: 420, h: 65, tone: "b", fill: "b", bold: true }),
        L(266, 88, 266, 123, { bold: true }),
        L(centers[0], 123, centers[1], 123, { bold: true }),
        ...stage.branches.flatMap((branch, index) => {
          const x = centers[index];
          return [
            A(x, 123, x, 169, "ink", { bold: true }),
            ...B(x, 203, branch, { w: 237, h: 58, tone: "c", fill: "c", bold: true }),
          ];
        }),
      ],
      readout: [stage.readout],
    };
  },
});
