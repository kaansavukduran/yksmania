import { translationInitiationSteps } from "../translationInitiationEvidence";
import { A, C, L, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const translationInitiationFigure = mk({
  h: 365,
  caption: "Ökaryot hücresinde AUG ile başlayan basitleştirilmiş model. İleri düğmesiyle başlatıcı tRNA’nın yerini izle.",
  alt: "Yatay mRNA soldan sağa 5′ ile 3′ arasında. AUG, P bölgesinde ve takip eden kodon A bölgesinde. İlk adımda küçük alt birim, ikinci adımda P’de metiyoninli tRNA, üçüncü adımda büyük alt birim görünür.",
  steps: translationInitiationSteps.map(({ title }) => title),
  draw: (_value, step) => {
    const els: El[] = [
      A(123, 42, 432, 42, "muted"),
      T(277, 26, "mRNA okunma yönü", "c"),
      L(54, 224, 506, 224, { tone: "b", bold: true }),
      T(39, 224, "5′", "c", { bold: true }),
      T(525, 224, "3′", "c", { bold: true }),
      S([[104, 231], [125, 285], [180, 308], [378, 308], [435, 285], [453, 231]], { tone: "b", open: true, bold: true }),
      T(278, 280, "Küçük alt birim", "c", { tone: "b", bold: true }),
      T(220, 245, "AUG", "c", { tone: "a", bold: true }),
      T(381, 245, "Sonraki kodon", "c"),
    ];
    if (step > 0) {
      els.push(
        L(220, 118, 220, 185, { tone: "c", bold: true }),
        L(197, 185, 243, 185, { tone: "c", bold: true }),
        C(220, 108, 12, { tone: "a", fill: "a" }),
        T(292, 106, "Metiyonin", "c", { tone: "a", bold: true }),
        T(220, 201, "3′ UAC 5′", "c", { tone: "c", bold: true }),
      );
    }
    if (step === 2) {
      els.push(
        S([[104, 211], [115, 130], [161, 82], [371, 82], [432, 124], [453, 211]], { tone: "muted", open: true, bold: true }),
        T(271, 68, "Büyük alt birim", "c", { bold: true }),
        T(220, 151, "P", "w", { bold: true, tone: "c" }),
        T(381, 167, "A boş", "c", { bold: true }),
      );
    }
    return { els, readout: [translationInitiationSteps[step].readout] };
  },
});
