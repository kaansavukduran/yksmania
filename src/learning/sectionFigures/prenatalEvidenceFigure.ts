import { prenatalEvidenceStages } from "../prenatalEvidence";
import { A, B, T, mk } from "./biologyFigures060Kit";

export const prenatalEvidenceFigure = mk({
  caption: "Gebelik izlemi için örnek veri ve sonuç şeması. Her adımda bakılan bilgiyi ve o bilgiden yapılabilen çıkarımı eşleştir.",
  alt: "Basamak seçildiğinde üst kutu ölçüm veya örneği, alt kutu elde edilen bilgiyi gösterir. Anne sağlığı, ultrason, tarama ve tanı ayrı adımlardır.",
  h: 325,
  steps: prenatalEvidenceStages.map(stage => stage.name),
  draw: (_value, step) => {
    const stage = prenatalEvidenceStages[step];
    const els = [
      T(266, 32, "Veri kaynağı", "c", { tone: "b", bold: true }),
      ...B(266, 91, stage.source, { w: 383, h: 81, tone: "b", fill: "b", text: "ink", bold: true }),
      A(266, 138, 266, 184, "ink"),
      T(266, 208, "Verdiği bilgi", "c", { tone: "c", bold: true }),
      ...B(266, 265, stage.finding, { w: 383, h: 81, tone: "c", fill: "c", text: "ink", bold: true }),
    ];
    return { els, readout: [stage.detail] };
  },
});
