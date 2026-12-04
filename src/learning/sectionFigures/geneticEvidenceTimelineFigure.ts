import { geneticEvidenceCases } from "../geneticEvidenceTimeline";
import { A, B, T, mk } from "./biologyFigures060Kit";

export const geneticEvidenceTimelineFigure = mk({
  caption: "Tarihsel kanıtların anlamını gösteren nitel model. Ok, gözlemden o gözlemin desteklediği sonuca gider.",
  alt: "Her adımda üstte tarih, altında bir gözlem kutusu, aşağı ok ve sonuç kutusu var. Araştırma sorusu ve kanıtın sınırı metinde okunur.",
  h: 329,
  steps: geneticEvidenceCases.map(item => item.year),
  draw: (_value, step) => {
    const item = geneticEvidenceCases[step];
    return {
      els: [
        T(266, 27, item.year, "c", { bold: true }),
        ...B(266, 103, item.evidence, { w: 441, h: 78, tone: "c", fill: "c" }),
        A(266, 143, 266, 207, "a", { bold: true }),
        ...B(266, 254, item.conclusion, { w: 441, h: 82, tone: "a", fill: "a", bold: true }),
      ],
      readout: [item.question, item.detail],
    };
  },
});
