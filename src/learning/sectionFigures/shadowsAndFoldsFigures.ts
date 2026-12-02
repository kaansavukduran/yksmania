import {
  doubleShadows, equalShadowsTitle, foldRegions, layeredFoldTitle, leftLightHeight, lightSpacing, lowerFold,
  rightLightHeight, sheetHeight, sheetWidth, stickHeight,
} from "../shadowsAndFolds";
import { pt, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { cell, nf, rect } from "./mathFigures060TytKit";

const shadows: FigureDef = {
  caption: "Çubuğu kaydır. Sol ve sağ ışığı ayrı düşün. Her ışının çubuğun tepesinden geçip zemini kestiği noktayı izle.",
  alt: "Yükseklikleri farklı iki direk arasındaki çubuğun tepesi. İki kesik ışın çubuğun tepesinden geçip zemine düşer. Alt iki şerit çubuğun iki gölge uzunluğunu gösterir.",
  param: { label: "Çubuğun sol lambaya uzaklığı (m)", min: 2, max: 8, step: 1, init: 4 },
  draw: (x) => {
    const { leftward, rightward, leftEnd, rightEnd } = doubleShadows(x);
    const els: El[] = [
      seg(v(Math.min(-0.4, leftEnd - 0.4), 0), v(Math.max(lightSpacing + 0.4, rightEnd + 0.4), 0), { tone: "muted" }),
      seg(v(0, 0), v(0, leftLightHeight), { tone: "a", bold: true }),
      seg(v(lightSpacing, 0), v(lightSpacing, rightLightHeight), { tone: "b", bold: true }),
      seg(v(x, 0), v(x, stickHeight), { tone: "ink", bold: true }),
      pt(v(0, leftLightHeight), `${leftLightHeight} m`, "n", "a"),
      pt(v(lightSpacing, rightLightHeight), `${rightLightHeight} m`, "n", "b"),
      pt(v(x, stickHeight), `${stickHeight} m`, "n", "ink"),
      seg(v(0, leftLightHeight), v(rightEnd, 0), { tone: "a", dash: true }),
      seg(v(lightSpacing, rightLightHeight), v(leftEnd, 0), { tone: "b", dash: true }),
      seg(v(x, -0.72), v(rightEnd, -0.72), { tone: "a", bold: true }),
      seg(v(leftEnd, -1.2), v(x, -1.2), { tone: "b", bold: true }),
      seg(v(x, 0), v(x, -1.34), { tone: "muted", thin: true }),
      pt(v(rightEnd, -0.72), undefined, "n", "a"),
      pt(v(leftEnd, -1.2), undefined, "n", "b"),
    ];
    return { els, readout: [
      `Sol ışık: sağa ${nf(rightward, 2)} m. Sağ ışık: sola ${nf(leftward, 2)} m.`,
      rightward === leftward ? "Gölge boyları eşit." : "Gölge boyları farklı.",
    ] };
  },
};

const foldedSheet: FigureDef = {
  caption: "Sol kenarı içeri çevir, sonra alt kenarı yukarı katla. Her bölgedeki kat adedini alanıyla çarp.",
  alt: "Dikdörtgen kâğıtta önce dikey ve yatay katlama çizgileri var. Son aşamada dört dikdörtgen, üzerindeki kat sayısıyla etiketli.",
  param: { label: "Sol katın genişliği (birim)", min: 2, max: 4, step: 1, init: 3 },
  steps: ["Kat çizgileri", "Sol kenar katlandı", "Alt kenar da katlandı"],
  draw: (fold, step) => {
    const area = sheetWidth * sheetHeight;
    if (step === 0) {
      return { els: [
        rect(0, 0, sheetWidth, sheetHeight, "muted"),
        seg(v(fold, 0), v(fold, sheetHeight), { tone: "a", dash: true, bold: true }),
        seg(v(0, lowerFold), v(sheetWidth, lowerFold), { tone: "b", dash: true, bold: true }),
        vec(v(fold / 2, sheetHeight / 2), v(1.5 * fold, sheetHeight / 2), { tone: "a" }),
      ], readout: [`Kâğıt ${sheetWidth} × ${sheetHeight}. Önce soldan ${fold} birim, sonra alttan ${lowerFold} birim katlanacak.`] };
    }
    if (step === 1) {
      const foldedWidth = sheetWidth - fold;
      return { els: [
        rect(0, 0, foldedWidth, sheetHeight, "muted"),
        rect(0, 0, fold, sheetHeight, "a"),
        seg(v(0, lowerFold), v(foldedWidth, lowerFold), { tone: "b", dash: true, bold: true }),
        vec(v(foldedWidth / 2, lowerFold / 2), v(foldedWidth / 2, 1.5 * lowerFold), { tone: "b" }),
        txt(v(fold / 2, sheetHeight * 0.69), "2 kat", "c", { bold: true }),
        txt(v((fold + foldedWidth) / 2, sheetHeight * 0.69), "1 kat", "c", { bold: true }),
      ], readout: [`Sol ${fold} birimlik şerit iki kat. Sağındaki bölüm bir kat.`] };
    }
    const regions = foldRegions(fold);
    return { els: regions.flatMap(({ label, x, y, width, height, layers }) =>
      cell(x, y, width, height, `${label} · ${layers} kat`, layers === 4 ? "warn" : layers === 2 ? "a" : "muted", { small: false })),
      readout: [
        regions.map(({ label, width, height, layers }) => `${label}: ${width * height} × ${layers}`).join(" · "),
        `Görünen alan ${regions.reduce((sum, row) => sum + row.width * row.height, 0)} birim². Toplam kâğıt alanı ${area} birim².`,
      ] };
  },
};

export const shadowsAndFoldsFigures = {
  "tyt-geo-eslik-benzerlik-031": { [equalShadowsTitle]: shadows },
  "tyt-geo-paralelkenar-ozel-dortgenler-032": { [layeredFoldTitle]: foldedSheet },
};
