import { greenhouseLight, lightingCases } from "../greenhouseLight";
import { poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

export const greenhouseLightFigure: FigureDef = {
  caption: "Gün ışığını değiştir. Yapı gölgesi ile lambanın etkisini ayrı aç, yaprağa ulaşan toplamı alttan oku.",
  alt: "Bir sera kesitinde dışarıdan gelen gün ışığı oku örtüye, örtüden geçen ok yaprağa yönelir. İç lambanın oku ayrıdır. İki kaynağın göreli miktarları metinde yazılıdır.",
  param: { label: "Dışarıdaki gün ışığı", min: 0, max: 10, step: 2, init: 8, plain: true },
  steps: lightingCases.map(({ name }) => name),
  draw: (daylight, step) => {
    const { transmission, lamp } = lightingCases[step];
    const { transmitted, received } = greenhouseLight(daylight, transmission, lamp);
    const els: El[] = [
      poly([v(-4.8, -2), v(-4.8, 0.6), v(-2, 2.5), v(3.8, 2.5), v(5, 0.6), v(5, -2)], { tone: "muted", fill: "muted" }),
      seg(v(-4.8, 0.6), v(-2, 2.5), { tone: "b", bold: true }),
      txt(v(-2.4, 3.2), "Örtü", "c", { tone: "b", bold: true }),
      poly([v(0, -1.8), v(0.15, -1), v(1.05, -0.65), v(1.2, -1.38), v(0.55, -1.84)], { tone: "a", fill: "a", bold: true }),
      txt(v(0.6, -2.7), "Yaprak", "c", { tone: "a", bold: true }),
      txt(v(3.25, 1.65), "Lamba", "c", { tone: "c", bold: true }),
    ];
    if (daylight > 0) els.push(vec(v(-5.7, 3.75), v(-3.4, 1.62), { tone: "b", bold: true }));
    if (transmitted > 0) els.push(vec(v(-3.2, 1.46), v(0.15, -0.85), { tone: "b", bold: transmitted >= 6 }));
    if (lamp > 0) els.push(vec(v(3.25, 1.28), v(1.12, -0.5), { tone: "c", bold: true }));
    return { els, readout: [`Geçen gün ışığı ${transmitted}, ek ışık ${lamp}. Yaprağa ulaşan ${received} göreli birim.`, "Bu model ışığı karşılaştırır. Fotosentez hızını ölçmez."] };
  },
};
