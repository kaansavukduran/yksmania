import { hostEffectCases } from "../communityHostEvidence";
import { B, R, T, mk } from "./biologyFigures060Kit";

export const communityHostFigure = mk({
  caption: "Nitel model. Konak sınırı, canlının konumu ve iki tarafın etkisi ayrı işaretlerle gösterilir.",
  alt: "Bir çerçeve konağın vücut sınırıdır. İnce balık ve kene sınırın üzerinde, bağırsakta yaşayan tenya çerçevenin içindedir. Üst ve alt etiketler yararlanan canlının ve konağın etkisini belirtir.",
  h: 394,
  steps: hostEffectCases.map(example => example.name),
  draw: (_value, step) => {
    const example = hostEffectCases[step];
    const top = step === 2 ? 205 : 104;
    return {
      els: [
        T(266, 38, example.host, "c", { bold: true }),
        R(80, 104, 452, 291, { tone: "muted", dash: true }),
        ...B(266, top, example.organism, { w: 244, h: 54, tone: "a", fill: "a", bold: true }),
        T(266, top + 53, example.location, "c"),
        T(138, 332, example.recipient, "c", { bold: true, tone: "a" }),
        T(381, 332, example.effect, "c", { bold: true, tone: step === 0 ? "muted" : "c" }),
      ],
      readout: [example.detail],
    };
  },
});
