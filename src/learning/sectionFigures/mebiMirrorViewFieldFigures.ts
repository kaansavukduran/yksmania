import { mirrorHeight, mirrorViewFieldSolutionTitle, mirrorViewFieldTitle, wallFieldHeight, wallToMirror } from "../mebiMirrorViewField";
import { A, C, L, T, mk } from "./biologyFigures060Kit";

const methods = ["Yansıyan ışınlar", "Sanal gözden çiz", "Uçlara normal çiz"];
const format = (value: number) => value.toLocaleString("tr-TR", { maximumFractionDigits: 2 });

function fieldDraw(distance: number, step: number) {
  const mirrorX = 315;
  const xScale = 45;
  const wallX = mirrorX - wallToMirror * xScale;
  const eyeX = mirrorX - distance * xScale;
  const virtualEyeX = mirrorX + distance * xScale;
  const center = 175;
  const verticalScale = 18;
  const halfMirror = mirrorHeight / 2 * verticalScale;
  const height = wallFieldHeight(distance);
  const halfView = height / 2 * verticalScale;
  return {
    els: [
      T(266, 28, methods[step] ?? methods[0], "c", { bold: true }),
      L(wallX, 43, wallX, 312, { tone: "ink", bold: true }),
      L(wallX, center - halfView, wallX, center + halfView, { tone: "b", bold: true }),
      L(mirrorX, center - halfMirror, mirrorX, center + halfMirror, { tone: "ink", bold: true }),
      ...[-1, 1].flatMap(sign => {
        const mirrorY = center + sign * halfMirror;
        const wallY = center + sign * halfView;
        return [
          ...(step === 1 ? [L(virtualEyeX, center, mirrorX, mirrorY, { tone: "muted", dash: true })] : [A(eyeX, center, mirrorX, mirrorY, "a")]),
          ...(step === 2 ? [L(mirrorX - 38, mirrorY, mirrorX + 38, mirrorY, { tone: "muted", dash: true })] : []),
          A(mirrorX, mirrorY, wallX, wallY, "b"),
          C(wallX, wallY, 3, { tone: "b", fill: "b" }),
        ];
      }),
      C(eyeX, center, 5, { tone: "a", fill: "a" }),
      T(eyeX, 223, "Göz", "c", { tone: "a", bold: true }),
      ...(step === 1 ? [
        C(virtualEyeX, center, 5, { tone: "muted", fill: "muted" }),
        T(virtualEyeX, 113, "Sanal göz", "c", { tone: "muted", bold: true }),
      ] : []),
      T(wallX, 338, "Duvar", "c", { bold: true }),
      T(mirrorX, 338, "Ayna 1,2 m", "c", { bold: true }),
      T(266, 382, `Görünen aralık ${format(height)} m`, "c", { tone: "b", bold: true }),
    ],
    readout: [
      `Göz–ayna ${format(distance)} m. Duvar–ayna 5 m. Duvarda görülen aralık ${format(height)} m.`,
      step === 1 ? "Kesikli çizgiler aynanın arkasındaki sanal gözden gelir." : step === 2
        ? "Kesikli yatay çizgiler ayna uçlarındaki normallerdir. İki yanda eşit açılar kullanılır."
        : "Gözden geri izlenen sınırlar, iki ayna ucundan duvara uzanır.",
    ],
  };
}

export const mebiMirrorViewFieldFigures = {
  [mirrorViewFieldTitle]: mk({
    caption: "Aynanın iki ucundan çizilen sınırları üç yöntemle karşılaştır. Gözü yaklaştır ve mavi duvar parçasının boyuna bak.",
    alt: "Solda duvar, ortada göz ve sağda kısa ayna. Aynanın iki ucundan geçen sınırlar duvardaki mavi aralığı belirliyor.",
    steps: methods,
    param: { label: "Gözün aynaya uzaklığı", min: 0.5, max: 3, step: 0.25, init: 1.5, unit: " m" },
    h: 404,
    draw: fieldDraw,
  }),
  [mirrorViewFieldSolutionTitle]: mk({
    caption: "Sanal gözden aynanın uçlarına uzanan doğrular duvarda 5,2 m’lik bir aralığı sınırlar.",
    alt: "Kısa aynanın iki ucundan geçen doğrular, sanal gözden duvarda görülen iki sınır noktasına uzatılır.",
    h: 404,
    draw: () => fieldDraw(1.5, 1),
  }),
};
