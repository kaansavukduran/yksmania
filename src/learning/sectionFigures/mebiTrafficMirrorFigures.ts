import { carOffset, eyeDistance, halfMirrorWidth, mirrorSurfacePoint, roadDistance, roadMirrorBorder, trafficMirrorSolutionTitle, trafficMirrorTitle } from "../mebiTrafficMirror";
import { circle, fmt, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

const eye = v(-eyeDistance, 0);
const onRoad = (height: number) => v(-roadDistance, height);

function trafficMirrorDiagram(radius: number | null) {
  const borders = [roadMirrorBorder(-halfMirrorWidth, radius), roadMirrorBorder(halfMirrorWidth, radius)];
  const span = borders[1].limit;
  const carVisible = carOffset <= span;
  const mirrorLabel = radius === null ? "Düz ayna" : "Tümsek ayna";
  const profile = Array.from({ length: 11 }, (_, i) => mirrorSurfacePoint(halfMirrorWidth * (i / 5 - 1), radius));
  const els: El[] = [
    seg(onRoad(-5.1), onRoad(5.1), { tone: "muted", thin: true }),
    seg(onRoad(-span), onRoad(span), { tone: "c", bold: true }),
    ...borders.flatMap(({ mirror, limit }) => [
      vec(onRoad(limit), mirror, { tone: "warn" }),
      vec(mirror, eye, { tone: "warn" }),
    ]),
    poly(profile, { tone: "b", open: true, bold: true }),
    circle(eye, 0.11, { tone: "a", fill: "a" }),
    circle(onRoad(carOffset), 0.13, { tone: carVisible ? "c" : "muted", fill: carVisible ? "c" : "muted" }),
    txt(v(-4.2, -0.35), "Göz", "s", { tone: "a", small: true, bold: true }),
    txt(v(-6.2, 3.7), "Araç", "w", { small: true, bold: true }),
    txt(v(-0.7, -2.2), mirrorLabel, "c", { tone: "b", small: true, bold: true }),
    txt(v(-5.7, -5.2), "Yol çizgisi", "s", { small: true }),
    txt(v(-6.9, 5.6), " ", "c"),
    txt(v(0.7, -5.65), " ", "c"),
  ];
  return {
    els,
    readout: [
      `${mirrorLabel} her bir yanda yaklaşık ${fmt(span, 2)} m, toplam ${fmt(2 * span, 2)} m gösterir.`,
      `Ortadan 3,5 m uzaktaki araç ${carVisible ? "görüş alanında" : "görüş alanı dışında"}.`,
    ],
  };
}

export const trafficMirrorFigures: Record<string, FigureDef> = {
  [trafficMirrorTitle]: {
    caption: "Önce düz aynayı gör. İleri ile aynı genişlikte tümsek aynaya geç. Eğriliği değiştirerek yolun görünür kısmını karşılaştır.",
    alt: "Üstten görünüm. Soldaki yol çizgisi, göz ve sağdaki ayna. İki sınır ışını aynanın kenarlarından göze gelir. Araç orta hattan 3,5 m uzaktadır.",
    steps: ["Düz ayna", "Tümsek ayna"],
    param: { label: "Tümsek aynanın eğrilik yarıçapı", min: 6, max: 14, step: 1, init: 8, unit: " m" },
    draw: (radius, step) => trafficMirrorDiagram(step === 0 ? null : radius),
  },
  [trafficMirrorSolutionTitle]: {
    caption: "Tümsek aynanın iki sınır ışını arasındaki yol parçası aracı da kapsar.",
    alt: "Yaklaşık 4,25 m tek yan sınır. Araç ortadan 3,5 m uzakta ve görünür bölgededir.",
    draw: () => trafficMirrorDiagram(8),
  },
};
