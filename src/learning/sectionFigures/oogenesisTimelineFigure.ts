import { oogenesisStages } from "../oogenesisTimeline";
import { B, C, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const oogenesisTimelineFigure = mk({
  caption: "Sıra modeli, folikül gelişimini ve içindeki oositin iki bekleme evresini gösterir. Çizimler ölçekli değildir.",
  alt: "Sol sütunda folikül, yumurtlamadan sonra sarı cisim. Sağ sütunda birincil oosit, ikincil oosit, ovum ve zigot. Mayozdan ayrılan küçük kutup hücreleri büyük hücrenin yanında çizilir.",
  h: 306,
  steps: oogenesisStages.map(stage => stage.name),
  draw: (_value, stage) => {
    const data = oogenesisStages[stage];
    const els: El[] = [
      ...B(125, 41, "Yumurtalıktaki doku", { w: 224, tone: "a" }),
      ...B(404, 41, "Gelişen hücre", { w: 224, tone: "b" }),
    ];
    const follicleSize = [29, 52, 64][stage];
    if (follicleSize) {
      els.push(C(125, 140, follicleSize, { tone: "a", fill: "a", bold: true }));
      for (let i = 0; i < 8; i++) {
        const angle = i * Math.PI / 4;
        const radius = follicleSize - 8;
        els.push(C(125 + radius * Math.cos(angle), 140 + radius * Math.sin(angle), 4, { tone: "a" }));
      }
      els.push(C(126, 143, stage === 0 ? 10 : 16, { tone: "b", fill: "b", bold: true }));
    } else {
      els.push(S([[92, 138], [77, 108], [102, 93], [128, 109], [152, 91], [171, 126], [163, 151], [152, 180], [114, 184], [84, 166]], { tone: "a", fill: "a", bold: true }));
    }
    els.push(C(404, 142, 45, { tone: "b", fill: "b", bold: true }));
    els.push(C(391, 141, 13, { tone: "b", fill: "b" }));
    if (stage === 5) els.push(C(417, 145, 13, { tone: "c", fill: "c" }));
    if (stage >= 2) {
      els.push(C(459, 106, 8, { tone: "warn", fill: "warn" }));
      els.push(T(450, 78, stage >= 4 ? "Kutup hücreleri" : "Kutup hücresi", "c", { tone: "warn" }));
    }
    if (stage >= 4) els.push(C(477, 128, 8, { tone: "warn", fill: "warn" }));
    els.push(
      T(125, 217, data.follicle, "c", { tone: "a", bold: true }),
      T(404, 213, data.cell, "c", { tone: "b", bold: true }),
      T(404, 243, data.count, "c", { tone: "b" }),
      T(404, 272, data.arrest, "c", { tone: "muted" }),
    );
    return { els, readout: [data.detail] };
  },
});
