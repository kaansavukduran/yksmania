import { accumulatedSamples, accumulatedValues, derivativeAreas, integralZeros, intervalWidth } from "../integralZeroCount";
import { A, C, L, mk, PL, T } from "./biologyFigures060Kit";
import { fmt, type El } from "./figureKit";

const horizontal = (x: number) => 73 + x * 40;
const baseline = 160;
const axis = (v: number) => baseline - v * 14;
const signed = (value: number) => value > 0 ? `+${value}` : String(value).replace("-", "−");

export const integralZeroCountFigure = mk({
  caption: "Başlangıç değerini değiştir. Önce f′ grafiğindeki işaretli alanları oku, sonra f’nin ekseni nerede kestiğini karşılaştır.",
  alt: "İlk görünümde f′ grafiğinin beş üçgensel bölgesi sırasıyla yukarı ve aşağı uzanır. İkinci görünümde f eğrisi, başlangıca bu bölgelerin işaretli alanları eklenerek çizilir. Kökler f grafiğinin yatay ekseninde işaretlenir.",
  h: 322,
  param: { label: "Başlangıç değeri f(0)", min: -6, max: 4, step: 1, init: -1, plain: true },
  steps: ["İşaretli alanlar", "f grafiği ve kökler"],
  draw: (start, step) => {
    const ends = accumulatedValues(start);
    const zeros = integralZeros(start);
    const els: El[] = [
      A(56, baseline, 499, baseline),
      A(73, 277, 73, 41),
      T(70, 22, step === 0 ? "f′(x)" : "f(x)", "c", { bold: true }),
      T(504, 176, "x", "c", { bold: true }),
    ];
    for (const [index, area] of derivativeAreas.entries()) {
      const left = horizontal(index * intervalWidth);
      const middle = left + 40;
      const right = middle + 40;
      if (step === 0) {
        const tone = area > 0 ? "a" : "c";
        els.push(
          PL([[left, baseline], [middle, axis(area)], [right, baseline]], { tone, fill: tone }),
          T(middle, axis(area) + (area > 0 ? -24 : 24), signed(area), "c", { tone, bold: true }),
        );
      } else {
        els.push(L(left, baseline, left, axis(ends[index]), { tone: "muted", dash: true, thin: true }));
      }
    }
    if (step === 1) {
      els.push(PL(accumulatedSamples(start).map(([x, value]) => [horizontal(x), axis(value)]), { tone: "a", open: true, bold: true }));
      for (const zero of zeros) els.push(C(horizontal(zero), baseline, 7, { tone: "ink", fill: "ink", bold: true }));
    }
    for (const x of [0, 2, 4, 6, 8, 10]) els.push(T(horizontal(x), 305, String(x), "c", { tone: "muted" }));
    return { els, readout: [
      step === 0 ? `Alanlar sırayla ${derivativeAreas.map(signed).join(", ")}.` : `Uçlardaki f değerleri sırayla ${ends.map(signed).join(", ")}.`,
      step === 0 ? `Başlangıç değeri f(0) = ${fmt(start)}.` : `[0, 10] aralığında f’nin ${zeros.length} farklı kökü var.`,
    ] };
  },
});
