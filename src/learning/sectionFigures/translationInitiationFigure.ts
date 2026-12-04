import { translationInitiationSteps } from "../translationInitiationEvidence";
import { A, C, L, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const translationInitiationFigure = mk({
  h: 395,
  caption: "Ökaryot hücresinde AUG ile başlayan basitleştirilmiş model. İleri düğmesiyle başlatıcı tRNA’nın yerini izle.",
  alt: "Yatay mRNA soldan sağa 5′ ile 3′ arasında. AUG, P bölgesinde ve takip eden kodon A bölgesinde. İlk adımda küçük alt birim, ikinci adımda P’de metiyoninli tRNA, üçüncü adımda büyük alt birim görünür.",
  steps: translationInitiationSteps.map(({ title }) => title),
  draw: (_value, step) => {
    const els: El[] = [
      A(123, 42, 432, 42, "muted"),
      T(277, 26, "mRNA okunma yönü", "c"),
      L(54, 254, 506, 254, { tone: "b", bold: true }),
      T(39, 254, "5′", "c", { bold: true }),
      T(525, 254, "3′", "c", { bold: true }),
      S([[104, 261], [125, 315], [180, 338], [378, 338], [435, 315], [453, 261]], { tone: "b", open: true, bold: true }),
      T(278, 310, "Küçük alt birim", "c", { tone: "b", bold: true }),
      T(220, 275, "AUG", "c", { tone: "a", bold: true }),
      T(381, 275, "Sonraki kodon", "c"),
    ];
    if (step > 0) {
      els.push(
        L(220, 148, 220, 215, { tone: "c", bold: true }),
        L(197, 215, 243, 215, { tone: "c", bold: true }),
        C(220, 138, 12, { tone: "a", fill: "a" }),
        T(292, 136, "Metiyonin", "c", { tone: "a", bold: true }),
        T(220, 231, "3′ UAC 5′", "c", { tone: "c", bold: true }),
      );
    }
    if (step === 2) {
      els.push(
        S([[104, 241], [115, 160], [161, 112], [371, 112], [432, 154], [453, 241]], { tone: "muted", open: true, bold: true }),
        T(271, 76, "Büyük alt birim", "c", { bold: true }),
        T(220, 181, "P", "w", { bold: true, tone: "c" }),
        T(381, 197, "A boş", "c", { bold: true }),
      );
    }
    return { els, readout: [translationInitiationSteps[step].readout] };
  },
});
