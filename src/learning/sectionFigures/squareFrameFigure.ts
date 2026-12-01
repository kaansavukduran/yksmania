import { squareFrameAreas, squareFrameExampleDrop, squareFrameSide } from "../parallelogramAreas";
import { L, PL, R, T, mk } from "./biologyFigures060Kit";

const number = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });

export const squareFrameFigure = mk({
  h: 297,
  caption: "Sağ kenarı aşağı indir. Çubukların boyu sabit kalır. Kesikli yatay çizgi, düşey kenarların arasındaki dik açıklığı gösterir.",
  alt: "Soldaki kare ilk çerçeveyi gösterir. Sağdaki eşkenar dörtgen, sağ düşey kenar indirilince oluşur. İki düşey kenarın arasına yatay bir kesikli çizgi çizilir. Alanlar, dik açıklık ve kayıp aşağıdaki metinde yazılıdır.",
  param: { label: "Düşey kayma", min: 0, max: 12, step: 1, init: squareFrameExampleDrop, unit: " birim", plain: true },
  draw: (drop) => {
    const { separation, original, current, lost } = squareFrameAreas(drop);
    const scale = 7;
    const side = squareFrameSide * scale;
    const x = 326, y = 78;
    const xRight = x + scale * separation;
    const lower = scale * drop;
    const heightY = y + (lower + side) / 2;
    return {
      els: [
        T(127, 44, "İlk çerçeve", "c", { bold: true }),
        T(374, 44, "Kayan çerçeve", "c", { bold: true }),
        R(82, y, 82 + side, y + side, { tone: "b", fill: "b", bold: true }),
        PL([[x, y], [xRight, y + lower], [xRight, y + lower + side], [x, y + side]], { tone: "a", fill: "a", bold: true }),
        L(x, heightY, xRight, heightY, { tone: "ink", dash: true, bold: true }),
        T(128, 202, "Düşey kenar 13 birim", "c"),
        T(374, 280, "Dik açıklık", "c"),
      ],
      readout: [
        `Düşey kayma ${drop} birim. Dik açıklık ${number.format(separation)} birim.`,
        `İlk alan ${original} birim². Yeni alan ${number.format(current)} birim².`,
        `Alan kaybı ${number.format(lost)} birim².`,
      ],
    };
  },
});
