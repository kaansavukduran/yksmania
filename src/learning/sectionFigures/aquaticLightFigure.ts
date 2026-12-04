import { aquaticLightSteps } from "../aquaticLightEvidence";
import { L, R, T, mk } from "./biologyFigures060Kit";

const barStart = 26;
const barWidth = 468;

export const aquaticLightFigure = mk({
  caption: "Örnek modelde yüzey ışığının kalan yüzdesi. Önce derinliği değiştir, sonra 10 metredeki iki suyu karşılaştır.",
  alt: "Çubukların ortak ölçeği yüzde sıfır ile yüz arasındadır. Seçilen adımın derinlikleri ve ışık yüzdeleri çizimin altında da okunur.",
  h: 344,
  steps: aquaticLightSteps.map(step => step.name),
  draw: (_value, step) => {
    const { rows, explanation } = aquaticLightSteps[step];
    const bars = rows.flatMap((sample, index) => {
      const y = 22 + index * 77;
      const tone = sample.clarity === "clear" ? "b" : "c";
      return [
        T(barStart, y, sample.caption, "e", { bold: true }),
        T(barStart + barWidth, y, sample.label, "w", { bold: true }),
        R(barStart, y + 21, barStart + barWidth, y + 44, { tone: "muted" }),
        R(barStart, y + 21, barStart + barWidth * sample.percent / 100, y + 44, { tone, fill: tone, bold: true }),
      ];
    });
    const ticks = [0, 25, 50, 75, 100].flatMap(percent => {
      const x = barStart + barWidth * percent / 100;
      return [
        L(x, 255, x, 267, { tone: "ink" }),
        T(x, 291, `%${percent}`, "c", { tone: "ink" }),
      ];
    });
    return {
      els: [...bars, L(barStart, 255, barStart + barWidth, 255, { tone: "ink" }), ...ticks,
        T(260, 323, "Kalan yüzey ışığı", "c", { bold: true })],
      readout: [explanation],
    };
  },
});
