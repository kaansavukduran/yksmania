import { plantHostCases } from "../plantParasitismEvidence";
import { A, B, T, mk } from "./biologyFigures060Kit";

export const plantHostFigure = mk({
  caption: "Emeç yoluyla madde geçişinin nitel modeli. Ok bir yapının biçimini veya ölçeğini göstermez.",
  alt: "Konak bitki üstte, parazit bitki altta. Aşağı ok konaktan parazite madde geçişini gösterir. Ökse otu adımında su ve mineraller, cinsaçı adımında su, mineraller ve şekerler yazılıdır.",
  h: 385,
  steps: plantHostCases.map(example => example.name),
  draw: (_value, step) => {
    const example = plantHostCases[step];
    return {
      els: [
        ...B(266, 53, example.upper, { w: 430, h: 60, bold: true }),
        A(92, 84, 92, 298, "a", { bold: true }),
        T(300, 130, "Emeç bağlantısı", "c", { bold: true }),
        ...B(300, 213, example.material, { w: 295, h: 82, tone: "a", fill: "a" }),
        ...B(266, 332, example.lower, { w: 430, h: 60, bold: true }),
      ],
      readout: [example.detail],
    };
  },
});
