import type { El } from "./figureKit";
import { A, L, S, T, mk } from "./biologyFigures060Kit";

const valveStates = [
  {
    label: "Kalbe doğru akış",
    explanation:
      "Kan yukarı ve kalbe doğru hareket ederken kapak yaprakçıkları akışa yol verir.",
  },
  {
    label: "Kapak çalışıyor",
    explanation:
      "Bacağın toplardamar kapağındaki yaprakçıklar kapanabilir. Kapanan yaprakçıklar, kanın aşağıya doğru geri kaçmasını sınırlar.",
  },
  {
    label: "Kapakta geri kaçış",
    explanation:
      "Yaprakçıklar arasında boşluk kalırsa kanın bir bölümü geri kaçabilir. Uzun süreli basınç ve duvar değişiklikleri damarın genişlemesine katkıda bulunabilir.",
  },
];

export const venousValveFigure = mk({
  caption:
    "Toplardamar kapağının yandan şeması. Baş yönü yukarıdadır. Kapak yaprakçıkları temas ettiğinde geri kaçış yolu kapanır.",
  alt: "Düşey toplardamar ve iki kapak yaprakçığı. İlk görünümde yukarı doğru akış var. İkinci görünümde yaprakçık uçları birleşir. Üçüncü görünümde arada boşluk kalır ve ters yön oku geçer.",
  h: 367,
  steps: valveStates.map(({ label }) => label),
  draw: (_value, step) => {
    const towardHeart = step === 0;
    const leak = step === 2;
    const leftTip = towardHeart ? 222 : leak ? 240 : 264;
    const rightTip = 528 - leftTip;
    const els: El[] = [
      T(264, 36, "Kalbe doğru", "c", { bold: true }),
      L(168, 62, 168, 302, { tone: "b", bold: true }),
      L(360, 62, 360, 302, { tone: "b", bold: true }),
      S(
        [
          [170, 198],
          [203, 206],
          [leftTip, 174],
        ],
        { tone: "b", open: true, bold: true },
      ),
      S(
        [
          [358, 198],
          [326, 206],
          [rightTip, 174],
        ],
        { tone: "b", open: true, bold: true },
      ),
      T(
        266,
        333,
        towardHeart ? "Kapak açık" : leak ? "Geri kaçış" : "Kapak kapalı",
        "c",
        { tone: leak ? "warn" : "b", bold: true },
      ),
      A(
        264,
        towardHeart ? 269 : 92,
        264,
        towardHeart ? 92 : leak ? 269 : 159,
        leak ? "warn" : "b",
        { bold: true },
      ),
    ];
    return { els, readout: [valveStates[step].explanation] };
  },
});
