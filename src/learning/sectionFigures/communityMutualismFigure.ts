import { pollinationEvidenceSteps } from "../communityMutualismEvidence";
import { A, B, T, mk } from "./biologyFigures060Kit";

export const communityMutualismFigure = mk({
  caption: "Örnek tozlaşma şeması. Nektarın arıya geçtiği adım, polenin sonraki hareketinden ayrı gösterilir.",
  alt: "Her adımda ok, üstteki kaynak kutusundan alttaki ulaştığı yere gider. Nektar arıya gider. Polen önce arıyla taşınır ve uygun çiçeğin tepeciğine ulaşabilir.",
  h: 323,
  steps: pollinationEvidenceSteps.map(step => step.name),
  draw: (_value, step) => {
    const state = pollinationEvidenceSteps[step];
    const tone = step === 0 ? "c" : "a";
    return {
      els: [
        T(266, 34, "Nereden?", "c", { bold: true }),
        ...B(266, 85, state.origin, { w: 423, h: 62, tone, fill: tone, bold: true }),
        A(266, 120, 266, 177, tone, { bold: true }),
        T(266, 204, "Nereye?", "c", { bold: true }),
        ...B(266, 265, state.destination, { w: 423, h: 74, tone, fill: tone, bold: true }),
      ],
      readout: [state.detail],
    };
  },
});
