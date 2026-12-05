import { magnetStudyStages } from "../magneticAnimals";
import { circle, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

function draw(step: number) {
  const elements: El[][] = [
    [
      poly([v(-2.01, -1.1), v(2.01, -1.1), v(2.01, 1.11), v(-2.01, 1.11)], { tone: "muted" }),
      poly([v(-1.74, -.49), v(-1.02, .2), v(-.62, -.2), v(.36, .62), v(1.74, -.57)], { open: true, tone: "a" }),
      circle(v(1.1, .54), .2, { tone: "b" }),
      txt(v(0, -1.53), "Türün görünüşü", "c", { small: true, bold: true }),
    ],
    [
      poly([v(-2.25, -.87), v(-1.17, -.26), v(-.19, -.53), v(.98, .48), v(2.25, .89)], { open: true, tone: "a", smooth: true }),
      ...[v(-2.25, -.87), v(-1.17, -.26), v(-.19, -.53), v(.98, .48), v(2.25, .89)].map(point =>
        circle(point, .09, { tone: "a", fill: "a" }),
      ),
      txt(v(-2.25, -1.21), "Başlangıç", "c", { small: true }),
      txt(v(2.25, 1.23), "Bitiş", "c", { small: true }),
      txt(v(0, -1.61), "Örnek konum kaydı", "c", { small: true, bold: true }),
    ],
    [
      circle(v(-1.59, .07), .91, { tone: "muted" }),
      circle(v(1.59, .07), .91, { tone: "muted" }),
      vec(v(-1.59, .07), v(-1.59, .79), { tone: "a", bold: true }),
      vec(v(1.59, .07), v(2.31, .07), { tone: "a", bold: true }),
      txt(v(-1.59, 1.21), "Koşul A", "c", { bold: true, small: true }),
      txt(v(1.59, 1.21), "Koşul B", "c", { bold: true, small: true }),
      seg(v(-.53, .09), v(.53, .09), { tone: "muted", dash: true }),
      txt(v(0, -1.23), "Işık ve çevre aynı", "c", { small: true }),
      txt(v(0, -1.59), "Oklar verilen alan yönleri", "c", { small: true, bold: true }),
    ],
  ];
  return { els: elements[step], readout: [magnetStudyStages[step].detail] };
}

export const magneticAnimalEvidenceFigure = {
  caption: "Üç kanıt türünü karşılaştır. Son adımda oklar hayvanın verdiği yanıtı değil, sınanan alan koşullarını gösterir.",
  alt: "Tür fotoğrafının işlevi, örnek GPS koordinatları ve biri yukarı, biri sağa yönlü iki manyetik alan koşulu sırayla gösteriliyor.",
  steps: magnetStudyStages.map(stage => stage.label),
  draw: (_unused, step) => draw(step),
} satisfies FigureDef;
