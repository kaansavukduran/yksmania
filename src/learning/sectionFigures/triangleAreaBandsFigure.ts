import { triangleAreaBands } from "../triangleAreaBands";
import { fmt, poly, seg, txt, v, type El, type FigureDef, type Tone } from "./figureKit";

const tones = ["b", "c", "a", "muted", "warn"] as const satisfies readonly Tone[];

export const triangleAreaBandsFigure: FigureDef = {
  caption: "Şerit sayısını değiştir. Önce tabana paralel çizgilerle eşit yükseklik oluştur, sonra aynı şeritleri eşit alanlara ayır.",
  alt: "Eşkenar bir üçgenin tabanına paralel bölmeler. Yükseklikler eşitken aşağıya doğru şerit alanları büyür. Alanlar eşitken tepeye yakın ilk şerit daha yüksek olur. Her şeridin toplam alandaki payı yanında yazılıdır.",
  param: { label: "Şerit sayısı", min: 2, max: 5, step: 1, init: 4, plain: true },
  steps: ["Eşit yükseklik", "Eşit alan"],
  draw: (count, step) => {
    const bands = triangleAreaBands(count, step === 1);
    const left = (h: number) => v(-3.6 * h, 6.25 * (1 - h));
    const right = (h: number) => v(3.6 * h, 6.25 * (1 - h));
    const els: El[] = [];
    bands.forEach(({ top, bottom, fraction }, index) => {
      const color = tones[index];
      const y = right((top + bottom) / 2)[1];
      const points = top === 0 ? [left(top), right(bottom), left(bottom)] : [left(top), right(top), right(bottom), left(bottom)];
      els.push(poly(points, { tone: color, fill: color, bold: true }));
      els.push(seg(v(right((top + bottom) / 2)[0] + 0.16, y), v(4.04, y), { tone: color, thin: true }));
      els.push(txt(v(4.25, y), `${index + 1}. şerit: ${fraction}`, "e", { small: true, bold: true }));
    });
    els.push(txt(v(-4.2, 6.65), " ", "c"), txt(v(7.45, -0.36), " ", "c"));
    return {
      els,
      readout: [
        `Yukarıdan aşağıya alan payları: ${bands.map(band => band.fraction).join(", ")}.`,
        `İlk kesim toplam yüksekliğin %${fmt(100 * bands[0].bottom, 1)}’inde.`,
      ],
    };
  },
};
