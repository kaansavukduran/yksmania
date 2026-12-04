import { symbiosisExchangeCases } from "../communitySymbiosisEvidence";
import { A, B, mk } from "./biologyFigures060Kit";

export const communitySymbiosisFigure = mk({
  caption: "Bu nitel modelde iki ok iki ayrı katkıyı gösterir. Okun ucu yararlanan canlıyı gösteren kutuya yönelir.",
  alt: "Her eşleşmede iki canlı üst ve alt kutularda. Sol ok yukarıdan aşağıya, sağ ok aşağıdan yukarıya gider. Okların yanındaki kutular taşınan kaynağı ya da sağlanan yararı gösterir.",
  h: 387,
  steps: symbiosisExchangeCases.map(example => example.name),
  draw: (_value, step) => {
    const example = symbiosisExchangeCases[step];
    return {
      els: [
        ...B(266, 53, example.upper, { w: 452, h: 60, bold: true }),
        A(50, 88, 50, 299, "a", { bold: true }),
        ...B(151, 196, example.down, { w: 165, h: 77, tone: "a", fill: "a" }),
        ...B(381, 196, example.up, { w: 165, h: 77, tone: "c", fill: "c" }),
        A(482, 299, 482, 88, "c", { bold: true }),
        ...B(266, 334, example.lower, { w: 452, h: 60, bold: true }),
      ],
      readout: [example.detail],
    };
  },
});
