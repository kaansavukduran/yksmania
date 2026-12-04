import { plasmaSerumTitle } from "../bloodObservationEvidence";
import {
  SourceQuestionFigure,
  type SourceQuestionFigureSpec,
} from "../SourceQuestionFigure";
import { A, C, S, T, mk } from "./biologyFigures060Kit";

const plasmaSerum: SourceQuestionFigureSpec = {
  kind: "table",
  title: plasmaSerumTitle,
  alt: "Plazma ve serumun elde edilme biçimi ve fibrinojen içeriği karşılaştırılıyor.",
  caption: null,
  headers: ["Sıvı", "Elde edilme biçimi", "Fibrinojen"],
  rows: [
    ["Plazma", "Pıhtı oluşması önlenen kan ayrılır.", "Var"],
    ["Serum", "Kan pıhtılaştıktan sonra sıvı alınır.", "Yok"],
  ],
};

export function PlasmaSerumTable() {
  return <SourceQuestionFigure figure={plasmaSerum} />;
}

export const erythrocyteProfileFigure = mk({
  caption:
    "Aynı alyuvarın ölçekli olmayan iki görünümü. Üstten görülen açık merkez, yandan kesitte hücrenin ince bölgesine karşılık gelir.",
  alt: "Üstten bakışta yuvarlak yayma görünüşü ve açık merkez. Yandan kesitte iki yüz de ortaya doğru içe çöker.",
  h: 276,
  steps: ["Üstten görünüm", "Yandan kesit"],
  draw: (_value, step) => {
    const face = step === 0;
    const els = face
      ? [
          C(266, 130, 81, { tone: "warn", fill: "warn", bold: true }),
          C(266, 130, 38, { tone: "warn", fill: "c", thin: true }),
          A(400, 175, 298, 139, "ink"),
          T(266, 248, "Açık merkez", "c", { bold: true }),
        ]
      : [
          S(
            [
              [86, 133],
              [111, 100],
              [158, 98],
              [217, 118],
              [266, 123],
              [315, 118],
              [374, 98],
              [421, 100],
              [446, 133],
              [421, 166],
              [374, 168],
              [315, 148],
              [266, 143],
              [217, 148],
              [158, 168],
              [111, 166],
            ],
            { tone: "warn", fill: "warn", bold: true },
          ),
          A(266, 85, 266, 116, "ink"),
          A(266, 181, 266, 150, "ink"),
          T(266, 248, "İnce bölge", "c", { bold: true }),
        ];
    return {
      els,
      readout: [
        face
          ? "Yayma örneğinde alyuvarın merkez bölgesi çevresinden daha açık görünür."
          : "Merkezde hücre incelir. İki yüzün çöküklüğü yan kesitte görülür.",
      ],
    };
  },
});
