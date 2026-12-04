import { A, B, C, T, mk } from "./biologyFigures060Kit";
import type { Tone } from "./figureKit";

const evidence = [
  {
    source: "Suda ¹⁸O",
    water: "H₂¹⁸O",
    carbonDioxide: "CO₂",
    gas: "O₂’de ¹⁸O",
    sourceIsWater: true,
    text: "Ağır oksijen su moleküllerindedir. Açığa çıkan oksijen gazında ¹⁸O saptanır. Bu iz, O₂ oluşumunun suyla bağlantısını gösterir.",
  },
  {
    source: "CO₂’de ¹⁸O",
    water: "H₂O",
    carbonDioxide: "C¹⁸O₂",
    gas: "O₂’de suyun O’su",
    sourceIsWater: false,
    text: "Ağır oksijen CO₂ moleküllerindedir. Doğrudan O₂ oluşumunda oksijen atomlarının kaynağı yine sudur. Bu basit şemada su ile CO₂ arasındaki izotop alışverişi gösterilmez.",
  },
] as const;

export const photoOxygenTracerFigure = mk({
  h: 355,
  caption: "İki durumlu izotop okuma modeli. Dolu nokta işaretli oksijen kaynağını belirtir. Odak, oksijen gazının hangi maddeden geldiğidir.",
  alt: "Solda su ve karbondioksit. Sağa giden ok yalnız sudan çıkar ve üretilen oksijen gazına ulaşır. İşaretli oksijen önce suda, sonraki adımda karbondioksitte gösterilir.",
  steps: evidence.map(({ source }) => source),
  draw: (_value, step) => {
    const frame = evidence[step];
    const waterTone: Tone = frame.sourceIsWater ? "a" : "b";
    const carbonTone: Tone = frame.sourceIsWater ? "b" : "a";
    return {
      els: [
        T(120, 44, "Girdiler", "c", { bold: true }),
        T(403, 44, "Oksijen gazı", "c", { bold: true }),
        ...B(120, 123, frame.water, { w: 170, tone: waterTone, bold: true }),
        ...B(120, 240, frame.carbonDioxide, { w: 170, tone: carbonTone, bold: true }),
        C(120, frame.sourceIsWater ? 86 : 202, 7, { tone: "a", fill: "a" }),
        A(215, 123, 300, 123, waterTone, { bold: true }),
        ...B(407, 123, frame.gas, { w: 192, tone: waterTone, bold: true }),
        T(266, 313, "O₂’nin atomlarını izle", "c", { bold: true }),
      ],
      readout: [frame.text],
    };
  },
});
