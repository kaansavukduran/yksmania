import { atmosphereProtectionTitle, earthDynamoTitle, magnetosphereTitle, particleShielding, particleStages } from "../earthFieldEvidence";
import { circle, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

function dynamo(): El[] {
  return [
    circle(v(-.75, 0), 1.44, { tone: "muted" }),
    circle(v(-.75, 0), .91, { tone: "a", fill: "a" }),
    circle(v(-.75, 0), .43, { tone: "warn", fill: "warn" }),
    vec(v(-1.24, .42), v(-.77, .67), { tone: "a" }),
    vec(v(-.26, -.42), v(-.73, -.67), { tone: "a" }),
    seg(v(-.46, .3), v(.63, 1.24), { tone: "warn" }),
    seg(v(.04, -.37), v(.64, -.85), { tone: "a" }),
    txt(v(.77, 1.24), "Katı iç çekirdek", "e", { small: true, bold: true }),
    txt(v(.77, -.85), "Sıvı dış çekirdek", "e", { small: true, bold: true }),
    txt(v(0, 1.87), "Dünya’nın içi", "c", { bold: true }),
    txt(v(0, -1.86), "Şematik kesit", "c", { small: true }),
  ];
}

function magnetosphere(step: number) {
  const boundary = poly([
    v(3.28, 1.35), v(1.77, 1.46), v(.5, 1.65), v(-.73, 1.72),
    v(-1.75, 1.13), v(-2.11, 0), v(-1.75, -1.13), v(-.73, -1.72),
    v(.5, -1.65), v(1.77, -1.46), v(3.28, -1.35),
  ], { open: true, smooth: true, tone: "a" });
  const poles = [
    v(-.53, .48),
    v(-.53, -.48),
  ] as const;
  const elements: El[] = [
    boundary,
    ...[-.63, .03, .64].map(y => vec(v(-3.15, y), v(-2.33, y), { tone: "warn" })),
    circle(v(-.53, 0), .54, { tone: "b", fill: "b" }),
    circle(v(-.53, 0), .63, { tone: "muted" }),
    txt(v(-.53, 0), "Dünya", "c", { small: true, bold: true }),
    txt(v(-2.45, 1.87), "Güneş yönü", "c", { small: true }),
    txt(v(1.93, 1.91), "Manyetosfer kuyruğu", "c", { small: true }),
    txt(v(0, -2.15), "Güneş rüzgârı soldan gelir.", "c", { small: true }),
  ];
  if (step > 0) {
    for (const [i, pole] of poles.entries()) {
      const sign = i === 0 ? 1 : -1;
      elements.push(
        poly([v(2.91, .75 * sign), v(1.69, .92 * sign), v(.68, .99 * sign), v(-.1, .89 * sign), pole], { open: true, smooth: true, tone: "c", dash: true }),
        vec(v(.17, .93 * sign), v(-.17, .83 * sign), { tone: "c" }),
      );
      if (step === 2) {
        elements.push(circle(v(pole[0], .67 * sign), .12, { tone: "c", fill: "c" }));
      }
    }
    elements.push(txt(v(2.05, 0), step === 1 ? "Elektronların olası yolu" : "Işımaya enerji aktaran yol", "c", { small: true }));
  }
  return { els: elements, readout: [particleStages[step].detail] };
}

function shielding(step: number) {
  const photon = step === 1;
  const elements: El[] = [
    circle(v(1.27, -.08), 1.02, { tone: "b", fill: "b" }),
    circle(v(1.27, -.08), 1.23, { tone: "c" }),
    circle(v(1.27, -.08), 1.47, { tone: "muted", dash: true }),
    txt(v(1.27, -.08), "Dünya", "c", { bold: true }),
    txt(v(-2.58, 1.58), photon ? "Morötesi foton" : "Yüklü parçacık", "c", { small: true, bold: true }),
  ];
  if (photon) {
    elements.push(
      vec(v(-3.14, -.08), v(.028, -.08), { tone: "warn", bold: true }),
      circle(v(.04, -.08), .078, { tone: "warn", fill: "warn" }),
      txt(v(-1.4, -.61), "Ozon soğurur", "c", { small: true }),
    );
  } else {
    elements.push(
      poly([v(-3.14, -.08), v(-2.13, -.08), v(-1.2, -.04), v(-.69, .26), v(-.61, .78), v(-.99, 1.53)], { tone: "warn", open: true, smooth: true }),
      vec(v(-.76, 1.12), v(-.99, 1.53), { tone: "warn", bold: true }),
      txt(v(-1.49, -.61), "Manyetik alan yönü etkiler", "c", { small: true }),
    );
  }
  return { els: elements, readout: [particleShielding[step].route] };
}

export const earthFieldFigures = {
  [earthDynamoTitle]: {
    caption: "Çekirdeklerin konumları şematik. Oklar sıvı dış çekirdeğin hareketini simgeler.",
    alt: "Dünya’nın şematik kesitinde merkezde katı iç çekirdek ve onu çevreleyen hareketli sıvı dış çekirdek.",
    draw: () => ({ els: dynamo() }),
  },
  [magnetosphereTitle]: {
    caption: "Şekil ölçekli değildir. Kesik çizgiler belirli elektron yollarını örnekler.",
    alt: "Solda Güneş yönü, ortada Dünya, sağda manyetosfer kuyruğu. Seçili adım parçacık akışını, üst atmosfere ulaşmayı veya ışımayı gösterir.",
    steps: particleStages.map(stage => stage.label),
    draw: (_unused, step) => magnetosphere(step),
  },
  [atmosphereProtectionTitle]: {
    caption: "İki adımda manyetik sapmayı ve ozonun morötesi ışığı soğurmasını karşılaştır.",
    alt: "Dünya çevresinde alanı temsil eden kesik çizgi ve ozon seviyesini temsil eden çember. Seçili adım bir yüklü parçacık yolunu veya bir morötesi ışık yolunu gösterir.",
    steps: particleShielding.map(stage => stage.label),
    draw: (_unused, step) => shielding(step),
  },
} satisfies Record<string, FigureDef>;
