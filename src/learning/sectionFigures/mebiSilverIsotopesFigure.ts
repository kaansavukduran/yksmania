import { silverMassText, silverSamples } from "../mebiMolQuantities";
import { ball, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { pad, xtick } from "./physicsFigures058Kit";

export const mebiSilverIsotopesFigure: FigureDef = {
  caption: "İzotop kütlelerini ve doğal ortalamayı aynı u ekseninde seç. İşaretin yeri kütle değerinden hesaplanır.",
  alt: "106,5 ile 109,5 u arasındaki sayı doğrusu. Solda ¹⁰⁷Ag, ortada doğal ortalama, sağda ¹⁰⁹Ag işaretleri yer alır.",
  steps: silverSamples.map(({ label }) => label),
  draw: (_value, step) => {
    const sample = silverSamples[step];
    const x = (mass: number) => (mass - 106.5) * 2.5;
    const els: El[] = [
      vec(v(0, 0), v(x(109.5), 0), { tone: "ink" }),
      ...[107, 108, 109].flatMap((mark) => xtick(x(mark), 0, `${mark} u`)),
      ...silverSamples.map(({ mass }, index) => ball(v(x(mass), 0), 0.15, index === step ? "a" : "muted")),
      seg(v(x(sample.mass), 0.17), v(x(sample.mass), 0.77), { tone: "a", dash: true }),
      txt(v(x(sample.mass), 0.93), sample.label, "n", { small: true, bold: true }),
      txt(v(x(sample.mass), 1.5), silverMassText(sample), "n", { small: true }),
      ...pad(-1.05, 2.03, 8.6, -0.7),
    ];
    return { els, readout: [`${sample.label}: yaklaşık ${silverMassText(sample)}.`, sample.note] };
  },
};
