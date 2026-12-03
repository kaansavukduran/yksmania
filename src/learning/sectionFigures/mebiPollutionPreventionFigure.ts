import { preventionLoads, removalFraction } from "../mebiPollutionPrevention";
import { hbars } from "./chemistryFigures060Kit";
import { type FigureDef } from "./figureKit";
import { pad } from "./physicsFigures058Kit";

export const mebiPollutionPreventionFigure: FigureDef = {
  caption: "Arıtma iki durumda da gelen atığın yarısını ayırıyor. Süreç değişikliğini seç ve iki çubuğu ortak ölçekte karşılaştır.",
  alt: "Gelen ve çıkıştaki atığı gösteren iki çubuk. Süreç önlemiyle gelen atık 20 birimden 12 birime, çıkış 10 birimden 6 birime iner.",
  steps: ["İlk süreç", "Atığı azaltan süreç"],
  draw: (_value, step) => {
    const input = preventionLoads[step];
    const output = input * (1 - removalFraction);
    return {
      els: [
        ...hbars([
          { label: "Gelen", value: input, tone: "warn", text: `${input} birim` },
          { label: "Çıkış", value: output, tone: "a", text: `${output} birim` },
        ], { x0: 1.2, y0: 2, w: 4.8, max: preventionLoads[0] }),
        ...pad(-0.7, 2.75, 8.0, 0.25),
      ],
      readout: [`${input} × 0,5 = ${output} birim çıkış yükü.`, "Bu değerler iki yöntemi kıyaslamak için seçilmiş örnek miktarlardır."],
    };
  },
};
