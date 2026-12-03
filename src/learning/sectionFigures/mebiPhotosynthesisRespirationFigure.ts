import { A, B, mk, T } from "./biologyFigures060Kit";
import type { Tone } from "./figureKit";

const transferSteps = [
  { label: "Işık enerjisi", explanation: "Işık, kloroplastta organik madde üretimine enerji sağlar. Işık oku enerji girişini gösterir." },
  { label: "Besin ve oksijen", explanation: "Organik besin ve O₂ oksijenli solunumda kullanılabilir. Besin ve oksijen başka bir dokudan veya çevreden de gelebilir." },
  { label: "Karbondioksit ve su", explanation: "CO₂ ve su fotosentezin maddeleridir. Bitki bu maddeleri çevreden de alabilir." },
  { label: "Hücrede ATP", explanation: "Organik besinin kimyasal enerjisinin bir bölümü ATP sentezine aktarılır. Hücre ATP’yi kendi işlerinde kullanabilir." },
];

export const matterExchangeFigure = mk({
  caption: "Madde oklarını enerji aktarımından ayrı izle. Şema bir bitkinin iki dönüşümü arasındaki bağlantıyı gösterir.",
  alt: "Üstte kloroplast, altta mitokondri. Işık kloroplasta gelir. Organik besin ve oksijen aşağı gider. Karbondioksit ve su yukarı döner. ATP, mitokondri tarafından hücre işlerine aktarılır.",
  steps: transferSteps.map(({ label }) => label),
  h: 329,
  draw: (_value, step) => {
    const tone = (index: number, active: Tone): Tone => step === index ? active : "ink";
    return {
      els: [
        T(266, 19, "Işık", "c", { tone: tone(0, "warn"), bold: step === 0 }),
        A(266, 37, 266, 57, tone(0, "warn"), { bold: step === 0 }),
        ...B(266, 89, "Kloroplast", { w: 282, tone: "b", fill: "b", bold: true }),
        A(165, 116, 165, 210, tone(1, "a"), { bold: step === 1 }),
        T(93, 149, "Besin", "c", { tone: tone(1, "a"), bold: step === 1 }),
        T(93, 180, "ve O₂", "c", { tone: tone(1, "a"), bold: step === 1 }),
        A(367, 210, 367, 116, tone(2, "c"), { bold: step === 2 }),
        T(442, 149, "CO₂", "c", { tone: tone(2, "c"), bold: step === 2 }),
        T(442, 180, "ve su", "c", { tone: tone(2, "c"), bold: step === 2 }),
        ...B(266, 238, "Mitokondri", { w: 282, tone: "c", fill: "c", bold: true }),
        A(266, 264, 266, 286, tone(3, "b"), { bold: step === 3 }),
        T(266, 305, "Hücre işlerine ATP", "c", { tone: tone(3, "b"), bold: step === 3 }),
      ],
      readout: [transferSteps[step].explanation],
    };
  },
});
