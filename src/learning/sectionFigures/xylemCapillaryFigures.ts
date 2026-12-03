import alchemilla from "../../assets/alchemilla-leaf-edge-drops-cc-by.webp";
import { capillaryHeightCm, leafEdgeDropsTitle, rootPressureSteps, tubeRadii } from "../xylemCapillaryEvidence";
import type { SourceQuestionFigureSpec } from "../SourceQuestionFigure";
import { A, B, L, PL, R, T, mk } from "./biologyFigures060Kit";
import { fmt, type El } from "./figureKit";

const reserveLevel = 244;
const heightScale = 27;

export const capillaryRiseFigure = mk({
  caption: "Kılcallık modeli 20 °C su ve üç açık cam boru kullanır. Seçilen temas açısında bütün yükseklikler ortak bir ölçekle çizilir. Boru genişlikleri görünürlük için büyütülmüştür.",
  alt: "Bir su kabına üç dik cam boru batırılmış. Soldan sağa yarıçaplar 0,25, 0,50 ve 1,00 milimetre. Çizgi kabın durgun su düzeyini gösteriyor. Denge yükseklikleri her borunun altında santimetre olarak veriliyor.",
  h: 443,
  param: { label: "Temas açısı", min: 0, max: 90, step: 15, init: 0, unit: "°" },
  draw: angle => {
    const rises = tubeRadii.map(radius => capillaryHeightCm(radius, angle));
    const els: El[] = [
      R(38, reserveLevel, 494, 307, { tone: "b", fill: "b" }),
      PL([[38, 176], [38, 307], [494, 307], [494, 176]], { tone: "ink", open: true, bold: true }),
      L(38, reserveLevel, 494, reserveLevel, { tone: "a", dash: true, bold: true }),
      L(119, 414, 151, 414, { tone: "a", dash: true, bold: true }),
      T(165, 414, "Kaptaki su düzeyi", "e", { tone: "ink", bold: true }),
    ];
    for (const [index, radius] of tubeRadii.entries()) {
      const x = 118 + index * 148;
      const halfWidth = 36 * radius;
      const level = reserveLevel - heightScale * rises[index];
      const bow = Math.cos(angle * Math.PI / 180) * Math.min(halfWidth * 0.33, 5);
      const meniscus = [-1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1].map(
        (offset): [number, number] => [x + offset * halfWidth, level - offset ** 2 * bow],
      );
      if (level < reserveLevel) {
        els.push(PL([...meniscus, [x + halfWidth, reserveLevel], [x - halfWidth, reserveLevel]], { tone: "b", fill: "b", thin: true }));
      }
      els.push(L(x - halfWidth, 46, x - halfWidth, 280, { tone: "ink", bold: true }));
      els.push(L(x + halfWidth, 46, x + halfWidth, 280, { tone: "ink", bold: true }));
      els.push(PL(meniscus, { tone: "b", bold: true, open: true }));
      els.push(T(x, 336, `r = ${fmt(radius, 2)} mm`, "c"));
      els.push(T(x, 372, `h ≈ ${fmt(rises[index])} cm`, "c", { tone: "b", bold: true }));
    }
    const readout = rises.map((height, index) => `${fmt(tubeRadii[index], 2)} mm yarıçaplı boru: ${fmt(height)} cm yükselme.`);
    return { els, readout };
  },
});

export const rootPressureStepsFigure = mk({
  caption: "Kök basıncına giden üç aşama şeması. İyon yükleme ve su girişini, iletim yolunda oluşan basınçtan ayır.",
  alt: "Üstten alta üç kutu: ksileme iyon yükleme, su girişi, pozitif basınç. Oklar sıralamayı, vurgulu kutu seçilen adımı gösteriyor.",
  h: 320,
  steps: rootPressureSteps.map(({ title }) => title),
  draw: (_value, step) => {
    const els: El[] = [];
    for (const [i, stage] of rootPressureSteps.entries()) {
      const y = 62 + i * 96;
      const active = i === step;
      els.push(...B(266, y, stage.title, { w: 240, h: 52, tone: active ? "a" : "ink", fill: active ? "a" : undefined, bold: active }));
      if (i < rootPressureSteps.length - 1) els.push(A(266, y + 30, 266, y + 66, "muted"));
    }
    return { els, readout: [rootPressureSteps[step].detail] };
  },
});

const photo: Extract<SourceQuestionFigureSpec, { kind: "image" }> = {
  kind: "image", title: leafEdgeDropsTitle, src: alchemilla, width: 900, height: 675,
  assetSHA256: "fec99a3d1122129a4202b9cff2b125aa35c04688e2c8f9f238c58783012c224d",
  alt: "Aslanpençesinin yeşil yaprağının üst kenarı boyunca, birbirine yakın dişlerin uçlarında küçük damlalar görülüyor.",
};

export const leafEdgeDropsPhoto = {
  figure: photo,
  url: "https://commons.wikimedia.org/wiki/File:Alchemilla234.jpg",
  credit: "Danny Steaven · Wikimedia Commons · 900 px WebP",
  licence: { label: "CC BY 1.0", url: "https://creativecommons.org/licenses/by/1.0/" },
};
