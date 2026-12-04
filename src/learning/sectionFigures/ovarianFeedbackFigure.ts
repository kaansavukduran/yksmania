import { ovarianFeedbackStages } from "../ovarianFeedback";
import { A, B, L, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const ovarianFeedbackFigure = mk({
  caption: "Geri bildirim modelinde GnRH ve hipofiz hormonlarının yolunu yukarıdan aşağıya izle. Büyüyen folikül veya korpus luteumun ürettiği hormon, sağdaki artı veya eksi işaretiyle kendi hedefine döner.",
  alt: "Hipotalamustan ön hipofize, oradan yumurtalığa doğru bir hormon yolu. Sağdaki geri dönüş okları, seçilen hormonun hangi organa uyarı veya baskı gönderdiğini gösterir.",
  h: 380,
  steps: ovarianFeedbackStages.map(stage => stage.name),
  draw: (_value, step) => {
    const stage = ovarianFeedbackStages[step];
    const tone = stage.sign === "+" ? "c" : "warn";
    const x = 139;
    const feedbackX = 463;
    const elements: El[] = [
      ...B(x, 39, "Hipotalamus", { w: 233, tone: "a" }),
      ...B(x, 145, "Ön hipofiz", { w: 233, tone: "a" }),
      ...B(x, 251, stage.tissue, { w: 233, tone: "b" }),
      A(x, 62, x, 117, "a"),
      T(x + 15, 91, "GnRH", "e", { tone: "a" }),
      A(x, 168, x, 223, "a"),
      T(x + 15, 195, "FSH ve LH", "e", { tone: "a" }),
      ...B(385, 326, stage.signal, { w: 276, tone, text: tone, bold: true }),
      A(x, 274, x, 326, "b"),
      A(x, 326, 239, 326, "b"),
      L(feedbackX, 302, feedbackX, stage.targets.length === 2 ? 39 : 145, { tone, dash: stage.sign === "−" }),
    ];
    for (const target of stage.targets) {
      const y = target === "Hipotalamus" ? 39 : 145;
      elements.push(
        A(feedbackX, y, 269, y, tone, { dash: stage.sign === "−" }),
        ...B(375, y - 22, stage.sign, { w: 38, h: 33, tone, text: tone, bold: true }),
      );
    }
    return { els: elements, readout: [stage.outcome, stage.detail] };
  },
});
