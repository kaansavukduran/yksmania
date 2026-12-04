import { drivingForkHz, forkDetunedExampleTitle, forkResonanceExampleTitle, forkResonanceTitle, tuningForkResponse } from "../mebiTuningForkResonance";
import { A, L, PL, R, T, mk } from "./biologyFigures060Kit";
import type { Tone } from "./figureKit";

const fork = (x: number, tone: Tone) => [
  PL([[x - 27, 96], [x - 27, 161], [x - 19, 177], [x, 185], [x + 19, 177], [x + 27, 161], [x + 27, 96]], {
    tone, open: true, bold: true,
  }),
  L(x, 185, x, 210, { tone, bold: true }),
  L(x - 28, 211, x + 28, 211, { tone, bold: true }),
];

function scene(naturalHz: number) {
  const percent = Math.round(tuningForkResponse(naturalHz) * 100);
  return {
    els: [
      T(131, 32, "Birinci diyapazon", "c", { bold: true }),
      T(401, 32, "İkinci diyapazon", "c", { bold: true }),
      T(131, 65, `${drivingForkHz} Hz`, "c", { tone: "a" }),
      T(401, 65, `${naturalHz} Hz doğal`, "c", { tone: "b" }),
      ...fork(131, "a"),
      ...fork(401, "b"),
      T(266, 127, "Ses", "c"),
      A(185, 153, 344, 153, "ink"),
      R(84, 257, 448, 280, { tone: "muted" }),
      R(84, 257, 84 + 364 * percent / 100, 280, { tone: "b", fill: "b" }),
      T(266, 308, `İkinci diyapazonun genliği %${percent}`, "c", { bold: true }),
    ],
    readout: [`Gelen ses ${drivingForkHz} Hz. İkinci diyapazonun doğal frekansı ${naturalHz} Hz ve model genliği eşleşmenin %${percent}’i.`],
  };
}

export const mebiTuningForkResonanceFigures = {
  [forkResonanceTitle]: mk({
    caption: "İkinci diyapazonun doğal frekansını değiştir. İlk diyapazon aynı kalırken ikinci diyapazonun yanıtını karşılaştır.",
    alt: "İki diyapazon ve birinciden ikinciye giden ses oku. Alttaki çubuk ikinci diyapazonun eşleşmedeki genliğe göre yanıtını gösterir.",
    param: { label: "İkinci diyapazonun doğal frekansı", min: 400, max: 480, step: 5, init: 420, unit: " Hz", plain: true },
    h: 345,
    draw: scene,
  }),
  [forkResonanceExampleTitle]: mk({
    caption: "İki diyapazonun frekansı 440 Hz. Seçilen modelde gelen ses ikinci diyapazonun yanıtını en büyük genliğe çıkarır.",
    alt: "Birinci diyapazon 440 Hz, ikinci diyapazonun doğal frekansı 440 Hz ve genlik göstergesi tam dolu.",
    h: 345,
    draw: () => scene(drivingForkHz),
  }),
  [forkDetunedExampleTitle]: mk({
    caption: "Gelen ses ile doğal frekans arasında 20 Hz fark var. Genlik, eşleşmedeki değerin altında kalıyor.",
    alt: "Birinci diyapazon 440 Hz, ikinci diyapazonun doğal frekansı 420 Hz ve genlik göstergesi kısmen dolu.",
    h: 345,
    draw: () => scene(420),
  }),
};
