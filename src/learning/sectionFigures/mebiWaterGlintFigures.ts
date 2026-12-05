import { rippleHeight, sunlightAngle, sunlightDirection, waterGlintSamples, waterGlintSolutionTitle, waterGlintTitle, waterReflection, type LightVector } from "../mebiWaterGlint";
import { fmt, poly, seg, txt, v, vec, type El, type FigureDef, type V } from "./figureKit";

const pointAlong = (point: V, direction: LightVector, distance: number) =>
  v(point[0] + distance * direction[0], point[1] + distance * direction[1]);

function reflectedRays(amplitude: number) {
  const samples = waterGlintSamples(amplitude);
  const crest = Array.from({ length: 49 }, (_, i) => {
    const x = -4.1 + (i * 8.2) / 48;
    return v(x, rippleHeight(x, amplitude));
  });
  const angles = samples.map(({ angle }) => angle);
  const els: El[] = [
    poly([...crest, v(4.1, -0.85), v(-4.1, -0.85)], { tone: "b", fill: "b" }),
    ...samples.flatMap(({ x, height, normal, reflected }) => {
      const point = v(x, height);
      return [
        seg(pointAlong(point, normal, -0.3), pointAlong(point, normal, 1), { tone: "muted", dash: true, thin: true }),
        vec(pointAlong(point, sunlightDirection, -1.45), point, { tone: "a" }),
        vec(point, pointAlong(point, reflected, 2.2), { tone: "warn", bold: true }),
      ];
    }),
    txt(v(-3.4, 2.7), "Gelen ışın", "c", { tone: "a", small: true, bold: true }),
    txt(v(3.4, 2.7), "Yansıyan ışın", "c", { tone: "warn", small: true, bold: true }),
    txt(v(0, -1.35), "Su yüzeyi", "c", { tone: "b", small: true, bold: true }),
    txt(v(-4.4, 3), " ", "c"),
    txt(v(5.3, -1.52), " ", "c"),
  ];
  return {
    els,
    readout: [
      `Beş ışının yön aralığı ${fmt(Math.max(...angles) - Math.min(...angles), 1)}°.`,
      amplitude === 0
        ? "Normaller aynı yönde olduğu için yansıyan ışınlar paraleldir."
        : "Kesikli yerel normaller farklı eğimdedir. Geliş ve yansıma açıları her noktada kendi normaline göre eşittir.",
    ],
  };
}

function lowWaveSolution() {
  const { normal, reflected, angle } = waterReflection(Math.tan(Math.PI / 18));
  const origin = v(0, 0);
  const els: El[] = [
    seg(v(-2.8, 0), v(2.8, 0), { tone: "muted", dash: true, thin: true }),
    seg(v(-2.7, -0.48), v(2.7, 0.48), { tone: "b", bold: true }),
    seg(v(0, -0.35), v(0, 2.45), { tone: "muted", dash: true, thin: true }),
    seg(pointAlong(origin, normal, -0.35), pointAlong(origin, normal, 2.35), { tone: "b", dash: true }),
    vec(pointAlong(origin, sunlightDirection, -2.25), origin, { tone: "a" }),
    vec(origin, pointAlong(origin, reflected, 2.15), { tone: "warn", bold: true }),
    txt(v(-0.45, 2.62), "Yerel normal", "w", { tone: "b", small: true }),
    txt(v(0.08, 2.62), "Düşey", "e", { small: true }),
    txt(v(0.47, 1.45), `${fmt(angle)}° sağ`, "e", { tone: "warn", small: true, bold: true }),
    txt(v(-3.2, 2.94), " ", "c"),
    txt(v(3.2, -0.95), " ", "c"),
  ];
  return { els, readout: [`Düşeyin sağında ${fmt(angle)}°. Yeni normale göre geliş ve yansıma açıları 18°.`] };
}

export const waterGlintFigures: Record<string, FigureDef> = {
  [waterGlintTitle]: {
    caption: "Durağan sudan başla. Dalga yüksekliğini artırınca beş noktadaki yansıma yönlerini ve açı aralığını karşılaştır.",
    alt: "Beş paralel ışın dalgalı suya geliyor. Her temasın yanında kesikli normal ve o normalden hesaplanan yansıyan ışın var.",
    param: { label: "Dalganın genliği", min: 0, max: 0.3, step: 0.05, init: 0, unit: " birim" },
    draw: reflectedRays,
  },
  [waterGlintSolutionTitle]: {
    caption: `Düşeye göre ilk ${sunlightAngle}° iken, sola 10° eğilen normal yeni yönü 8° yapar.`,
    alt: "Mavi eğik su parçasında sola yatan yerel normal. Yansıyan ışın düşeyin sağında sekiz derece gider.",
    draw: lowWaveSolution,
  },
};
